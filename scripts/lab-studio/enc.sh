# enc.sh <frames prefix> <out.mp4> <crf>
ffmpeg -v error -y -framerate 30 -i "$1-%03d.png" -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2:out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf $3 -tune stillimage -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart -an "$2"
