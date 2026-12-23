#!/bin/sh
# Единая цветокоррекция фото: photos-src/*.jpg → public/img/*.jpg + WebP 800/1200/1600 в public/img/w/.
# Насыщенность приводится к одному уровню, поверх — тёплое тонирование (тени в коричневый,
# света в кремовый) и мягкий контраст. Ч/б исходники получают тот же тёплый тон.
set -e
cd "$(dirname "$0")/.."
TARGET=${TARGET:-8}
Q=${Q:-86}     # качество WebP; для кадров с мелкой фактурой (kids4) — Q=70
YT=${YT:-88}   # целевая средняя яркость 0–255
mkdir -p public/img/w
[ $# -gt 0 ] || set -- photos-src/*.jpg   # можно передать отдельные файлы
for src in "$@"; do
  b=$(basename "$src" .jpg)
  sat=$(ffmpeg -v error -i "$src" -vf "scale=400:-2,signalstats,metadata=print:key=lavfi.signalstats.SATAVG:file=-" -f null - | grep SATAVG | cut -d= -f2)
  y=$(ffmpeg -v error -i "$src" -vf "scale=400:-2,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - | grep YAVG | cut -d= -f2)
  k=$(python3 -c "s=float('$sat');print(1.0 if s<4 else max(.30,min(.8,$TARGET/s)))")
  br=$(python3 -c "print(round(max(-.12,min(.12,($YT-float('$y'))/255*.6)),3))")
  # зелень, синий и жёлтый приглушены, красный и кожа остаются — все кадры в одной гамме
  vf="huesaturation=colors=g+c+b+m:saturation=-.92:strength=2,huesaturation=colors=y:saturation=-.6,eq=saturation=$k:contrast=1.05:brightness=$br,colorbalance=rs=.08:gs=.0:bs=-.05:rm=.05:gm=-.015:bm=-.04:rh=.02:gh=-.005:bh=-.035,curves=all='0/0.02 0.25/0.22 0.75/0.74 1/0.90'"
  # цвет и уменьшение за один проход из исходника (без повторного сжатия), Lanczos — резче при уменьшении
  ffmpeg -v error -y -i "$src" -vf "$vf" -q:v 2 "public/img/$b.jpg"
  for w in 800 1200 1600; do
    ffmpeg -v error -y -i "$src" -vf "$vf,scale='min($w,iw)':-2:flags=lanczos+accurate_rnd+full_chroma_int" -c:v libwebp -preset photo -quality $Q "public/img/w/$b-$w.webp"
  done
  echo "$b sat=$sat k=$k y=$y br=$br"
done
