#!/bin/sh
# Слои первого экрана для анимации глубины: photos-src/hero-plate.png (зал без тренера и груши)
# и photos-src/hero-fg.png (тренер с грушей на прозрачном фоне, тот же холст). Оба из ChatGPT;
# photos-src/hero-bg.jpg — их сложение. Цветокоррекция та же, что у hero-bg в grade.sh,
# поэтому запускать после него.  Выход: public/img/hero-{back,fg} и WebP 800/1200/1600.
set -e
cd "$(dirname "$0")/.."
TARGET=${TARGET:-8}; YT=${YT:-100}
src=photos-src/hero-bg.jpg
sat=$(ffmpeg -v error -i "$src" -vf "scale=400:-2,signalstats,metadata=print:key=lavfi.signalstats.SATAVG:file=-" -f null - | grep SATAVG | cut -d= -f2)
y=$(ffmpeg -v error -i "$src" -vf "scale=400:-2,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - | grep YAVG | cut -d= -f2)
k=$(python3 -c "s=float('$sat');print(1.0 if s<4 else max(.30,min(.8,$TARGET/s)))")
br=$(python3 -c "print(round(max(-.12,min(.12,($YT-float('$y'))/255*.6)),3))")
vf="eq=saturation=$k:contrast=1.05:brightness=$br,colorbalance=rs=.10:gs=.03:bs=-.08:rm=.05:gm=.01:bm=-.05:rh=.02:bh=-.04,curves=all='0/0.02 0.25/0.22 0.75/0.74 1/0.90'"
sc="flags=lanczos+accurate_rnd+full_chroma_int"
ffmpeg -v error -y -i photos-src/hero-plate.png -vf "$vf" -q:v 2 public/img/hero-back.jpg
ffmpeg -v error -y -i photos-src/hero-fg.png -filter_complex "[0]format=rgba,split[c][a];[c]$vf,format=rgba[g];[a]alphaextract[m];[g][m]alphamerge" public/img/hero-fg.png
for w in 800 1200 1600; do
  ffmpeg -v error -y -i photos-src/hero-plate.png -vf "$vf,scale='min($w,iw)':-2:$sc" -c:v libwebp -preset photo -quality 86 "public/img/w/hero-back-$w.webp"
  ffmpeg -v error -y -i public/img/hero-fg.png -vf "scale='min($w,iw)':-2:$sc" -c:v libwebp -quality 88 -pix_fmt yuva420p "public/img/w/hero-fg-$w.webp"
done
echo "слои готовы: k=$k br=$br"
