<#
  Pubblica i testi del sito in un solo lancio (dal 25 dicembre 2026).

    powershell -NoProfile -ExecutionPolicy Bypass -File C:\dev\agriasystem\scripts\pubblica.ps1

  Passi, in ordine. Al primo che non riesce lo script si ferma e dice dove.
    1. git e node disponibili, cartella allineata a origin/main;
    2. controllo dei testi e build;
    3. verifiche sulla nuova versione avviata in locale, brochure compresa;
    4. elenco delle pagine cambiate, per IndexNow;
    5. conferma: finche' non si scrive PUBBLICA non viene pubblicato nulla;
    6. commit e push su main (Vercel pubblica da solo);
    7. attesa della nuova versione e verifiche in produzione;
    8. segnalazione delle pagine cambiate a IndexNow (Bing, Copilot).

  -SoloVerifica  salta i passi 1-6: serve se la pubblicazione e' avvenuta
                 unendo la pull request a mano, o per ripetere le verifiche.
  -Sito          altro indirizzo, solo per una prova: l'invio reale a IndexNow
                 viene saltato.
#>
param(
  [switch]$SoloVerifica,
  [string]$Sito = 'https://agriasystem.com'
)

$ErrorActionPreference = 'Continue'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$ProgressPreference = 'SilentlyContinue'
$env:NODE_NO_WARNINGS = '1'
$env:NEXT_TELEMETRY_DISABLED = '1'
# la build deve dichiarare gli indirizzi di produzione
$env:NEXT_PUBLIC_SITE_URL = 'https://agriasystem.com'

$Canonico = 'https://agriasystem.com'
$Sito = $Sito.TrimEnd('/')
$Porta = 3100
$Locale = "http://localhost:$Porta"
$Ramo = 'rifare-il-sito'
$Percorsi = 'app', 'assets', 'components', 'content', 'lib', 'public', 'scripts'
# pagina e frase presenti solo nella nuova versione
$PaginaSegnale = '/servizi/sviluppo-siti-web/restyling-sito-web'
$Segnale = 'Vecchi indirizzi, pagine nuove'
$Server = $null

Set-Location (Split-Path -Parent $PSScriptRoot)

function Passo([int]$Numero, [string]$Testo) {
  Write-Host ''
  Write-Host "[$Numero/8] $Testo" -ForegroundColor Cyan
}
function ChiudiServer {
  if ($script:Server -and -not $script:Server.HasExited) { Stop-Process -Id $script:Server.Id -Force -ErrorAction SilentlyContinue }
}
function Fermati([int]$Numero, [string]$Motivo, [string]$Stato = 'Non è stato pubblicato nulla.') {
  ChiudiServer
  Write-Host ''
  Write-Host "FERMO al passo $Numero di 8: $Motivo" -ForegroundColor Red
  Write-Host $Stato -ForegroundColor Red
  exit 1
}
function Pagina([string]$Indirizzo) {
  try { return (Invoke-WebRequest -Uri $Indirizzo -UseBasicParsing -TimeoutSec 20).Content } catch { return '' }
}

if (-not $SoloVerifica) {
  # 1. Strumenti e stato della cartella
  Passo 1 'strumenti e stato della cartella'
  foreach ($Comando in 'git', 'node') {
    if (-not (Get-Command $Comando -CommandType Application -ErrorAction SilentlyContinue)) { Fermati 1 "$Comando non è disponibile in questa finestra." }
  }
  if (-not (Test-Path -LiteralPath 'node_modules/next/dist/bin/next')) { Fermati 1 'mancano le dipendenze. Eseguire prima: npm ci' }
  git fetch origin
  if ($LASTEXITCODE -ne 0) { Fermati 1 'git fetch non è riuscito (connessione o accesso a GitHub).' }
  git merge-base --is-ancestor origin/main HEAD
  if ($LASTEXITCODE -ne 0) { Fermati 1 'su GitHub main contiene modifiche che questa cartella non ha. Non procedere: va prima unito il lavoro.' }
  if (Pagina $Locale) { Fermati 1 "la porta $Porta è già occupata da un altro programma. Chiuderlo e rilanciare." }
  Write-Host 'La cartella è allineata a main.'

  # 2. Testi e build
  Passo 2 'controllo dei testi e build (un paio di minuti)'
  node scripts/verify-copy.mjs
  if ($LASTEXITCODE -ne 0) { Fermati 2 'il controllo dei testi ha trovato errori (qui sopra).' }
  npm ci --no-audit --no-fund
  if ($LASTEXITCODE -ne 0) { Fermati 2 'i pacchetti non si sono installati (errore qui sopra).' }
  # npm run build, non next build: dopo la build scrive le impronte della policy (scripts/csp.mjs)
  npm run build
  if ($LASTEXITCODE -ne 0) { Fermati 2 'la build non è riuscita (errore qui sopra).' }

  # 3. Nuova versione in locale
  Passo 3 'verifiche sulla nuova versione, brochure compresa'
  $Node = (Get-Command node -CommandType Application | Select-Object -First 1).Source
  $Registro = Join-Path ([IO.Path]::GetTempPath()) 'agria-pubblica.log'
  $script:Server = Start-Process -FilePath $Node -ArgumentList 'node_modules/next/dist/bin/next', 'start', '-p', "$Porta" -PassThru -NoNewWindow -RedirectStandardOutput $Registro -RedirectStandardError "$Registro.err"
  $Pronto = $false
  for ($i = 0; $i -lt 30 -and -not $Pronto; $i++) { Start-Sleep -Seconds 1; $Pronto = [bool](Pagina $Locale) }
  if (-not $Pronto) { Fermati 3 'la nuova versione non si avvia in locale.' }
  node scripts/verifica-produzione.mjs $Locale
  if ($LASTEXITCODE -ne 0) { Fermati 3 'un controllo non è passato (cercare le righe NO qui sopra).' }
  node scripts/verify-security.mjs $Locale
  if ($LASTEXITCODE -ne 0) { Fermati 3 'un controllo di sicurezza non è passato (cercare le righe NO qui sopra).' }
  node scripts/verify-concierge.mjs $Locale
  if ($LASTEXITCODE -ne 0) { Fermati 3 'il concierge dà una risposta sbagliata (cercare le righe NO qui sopra).' }

  # 4. Pagine cambiate
  Passo 4 'confronto con il sito online'
  node scripts/indexnow.mjs plan --before $Sito --after $Locale
  if ($LASTEXITCODE -ne 0) { Fermati 4 'il confronto con il sito online non è riuscito (motivo qui sopra).' }
  ChiudiServer

  # 5. Conferma
  Passo 5 'conferma'
  git status --short -- $Percorsi
  Write-Host ''
  $Risposta = Read-Host 'Tutti i controlli sono passati. Scrivete PUBBLICA per mettere online i file elencati qui sopra'
  if ($Risposta -cne 'PUBBLICA') { Fermati 5 'conferma non data.' }

  # 6. Commit e push
  Passo 6 'commit e pubblicazione'
  git show-ref --verify --quiet "refs/heads/$Ramo"
  if ($LASTEXITCODE -eq 0) { git checkout $Ramo } else { git checkout -b $Ramo }
  if ($LASTEXITCODE -ne 0) { Fermati 6 "non riesco a passare al ramo $Ramo." }
  git add -A -- $Percorsi
  git diff --cached --quiet
  if ($LASTEXITCODE -ne 0) {
    git commit -m 'feat(agria): nuova home, megamenu, pagine di servizio illustrate, Su di noi e modulo'
    if ($LASTEXITCODE -ne 0) { Fermati 6 'il commit non è riuscito.' }
  }
  git push -u origin $Ramo
  if ($LASTEXITCODE -ne 0) { Fermati 6 "il push del ramo $Ramo non è riuscito." }
  git push origin "${Ramo}:main"
  if ($LASTEXITCODE -ne 0) {
    Fermati 6 'GitHub non accetta il push diretto su main.' "Il lavoro è su GitHub nel ramo $Ramo, ma non è online. Aprire e unire la pull request qui: https://github.com/agriasystem/agriasystem/compare/main...${Ramo}?expand=1  Poi rilanciare lo script aggiungendo -SoloVerifica."
  }
  git checkout main
  git merge --ff-only $Ramo
}

# 7. Produzione
Passo 7 "attesa della nuova versione su $Sito"
$Online = $false
for ($i = 0; $i -lt 60 -and -not $Online; $i++) {
  $Online = (Pagina "$Sito$PaginaSegnale").Contains($Segnale)
  if (-not $Online) { Write-Host '.' -NoNewline; Start-Sleep -Seconds 10 }
}
Write-Host ''
$Dopo = 'La pubblicazione è partita, ma le pagine NON sono state segnalate a IndexNow. Rilanciare lo script aggiungendo -SoloVerifica.'
if (-not $Online) { Fermati 7 'dopo 10 minuti il sito mostra ancora la versione vecchia. Controllare il deploy: https://vercel.com/dashboard' $Dopo }
node scripts/verifica-produzione.mjs $Sito
if ($LASTEXITCODE -ne 0) { Fermati 7 'un controllo in produzione non è passato (cercare le righe NO qui sopra).' $Dopo }
node scripts/verify-security.mjs $Sito
if ($LASTEXITCODE -ne 0) { Fermati 7 'un controllo di sicurezza in produzione non è passato (cercare le righe NO qui sopra).' $Dopo }

# 8. IndexNow
Passo 8 'segnalazione a IndexNow'
if ($Sito -ne $Canonico) {
  Write-Host 'Prova su un altro indirizzo: invio reale saltato.' -ForegroundColor Yellow
  exit 0
}
node scripts/indexnow.mjs submit --dry-run
if ($LASTEXITCODE -ne 0) { Fermati 8 'la prova di invio non è pulita (motivo qui sopra).' 'Il sito è online e verificato. Manca solo la segnalazione a IndexNow.' }
node scripts/indexnow.mjs submit
if ($LASTEXITCODE -ne 0) { Fermati 8 'invio a IndexNow non confermato (motivo qui sopra).' 'Il sito è online e verificato. Manca solo la segnalazione a IndexNow.' }

Write-Host ''
Write-Host 'FATTO: sito pubblicato, verificato e segnalato ai motori.' -ForegroundColor Green
