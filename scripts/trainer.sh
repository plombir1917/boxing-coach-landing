#!/bin/sh
# Фото тренера без фона (photos-src/trainer-cut.png, ChatGPT) → тёплый тон как у остальных фото,
# чуть темнее и спокойнее по цвету, чтобы фигура легла на тёмный фон сайта. WebP с прозрачностью.
set -e
cd "$(dirname "$0")/.."
vf="eq=saturation=.72:contrast=1.06:brightness=.0,colorbalance=rs=.10:gs=.03:bs=-.08:rm=.05:gm=.01:bm=-.05:rh=.02:bh=-.04,curves=all='0/0.02 0.25/0.21 0.75/0.72 1/0.90'"
in=photos-src/trainer-cut.png
ffmpeg -v error -y -i $in -filter_complex "[0]format=rgba,split[c][a];[c]$vf,format=rgba[g];[a]alphaextract[m];[g][m]alphamerge" public/img/trainer-cut.png
for w in 800 1200; do
  ffmpeg -v error -y -i public/img/trainer-cut.png -vf "scale='min($w,iw)':-2:flags=lanczos+accurate_rnd+full_chroma_int" -c:v libwebp -quality 88 -pix_fmt yuva420p "public/img/w/trainer-cut-$w.webp"
done
echo готово
