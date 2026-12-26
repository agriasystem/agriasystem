import asyncio,sys,time,subprocess,os
from playwright.async_api import async_playwright
modo=sys.argv[1]; p='p' in modo; W,H=(1080,1350) if p else (1920,1080)
stills=[float(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else None
D='/home/claude/video'
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--force-color-profile=srgb'])
        pg=await b.new_page(viewport={'width':W,'height':H})
        pg.on('pageerror',lambda e:print('ERR',e)); pg.on('console',lambda m:print(m.text) if m.type=='error' else None)
        await pg.goto('http://localhost:3301/film.html'+('?p' if p else '')); await pg.wait_for_function('window.pronto',timeout=60000)
        if stills:
            for i,t in enumerate(stills):
                await pg.evaluate(f'render({t})'); await pg.screenshot(path=f'{D}/still-{"p" if p else "l"}-{i:02d}.jpg',type='jpeg',quality=85)
        else:
            tot=await pg.evaluate('TOT'); n=int(tot*30); out=f'{D}/master-{"p" if p else "l"}.mp4'; tmp=out.replace('.mp4','.tmp.mp4')
            ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
            t0=time.time()
            for i in range(n):
                await pg.evaluate(f'render({i/30})'); ff.stdin.write(await pg.screenshot(type='jpeg',quality=94))
            ff.stdin.close(); ff.wait(); os.rename(tmp,out); print(n,'fotogrammi',round(time.time()-t0),'s')
        await b.close()
asyncio.run(main())
