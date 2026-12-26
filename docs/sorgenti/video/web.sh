P=/home/claude/sito/public/video
enc(){ # sorgente, scala, nome, crf264, crfvp9
 ffmpeg -nostdin -v error -y -i $1 -vf "scale=$2:flags=lanczos" -c:v libx264 -preset slow -crf $4 -profile:v high -pix_fmt yuv420p -g 60 -movflags +faststart -an $P/$3.mp4
 ffmpeg -nostdin -v error -y -i $1 -vf "scale=$2:flags=lanczos" -c:v libvpx-vp9 -crf $5 -b:v 0 -row-mt 1 -cpu-used 3 -g 120 -an $P/$3.webm
}
enc master-l.mp4 1600:900 agria-system 26 38
enc master-p.mp4 864:1080 agria-system-verticale 27 39
# modello 3D: giro completo
ffmpeg -nostdin -v error -y -framerate 30 -i loop-l/%04d.jpg -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p loop-l.mp4
ffmpeg -nostdin -v error -y -framerate 30 -i loop-p/%04d.jpg -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p loop-p.mp4
enc loop-l.mp4 1280:800 villa-relax-3d 27 38
enc loop-p.mp4 720:870 villa-relax-3d-verticale 27 38
ls -la $P
