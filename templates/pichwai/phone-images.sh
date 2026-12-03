#!/bin/sh
# Makes the phone-size copies a pichwai invite needs: public/invite/{slug}/img/m/*.webp
# (2x the width each image is shown at on a phone). Run after adding or changing images:
#   sh templates/pichwai/phone-images.sh {slug}
set -e
dir="public/invite/$1/img"
mkdir -p "$dir/m"
while read -r name width; do
  have=$(sips -g pixelWidth "$dir/$name.webp" | awk '/pixelWidth/{print $2}')
  [ "$have" -lt "$width" ] && width=$have
  cwebp -quiet -q 72 -alpha_q 85 -m 6 -sharp_yuv -resize "$width" 0 "$dir/$name.webp" -o "$dir/m/$name.webp"
done <<LIST
arch 760
bells 700
bells-gold 850
couple 200
cows-a 1000
cows-b 1000
dome 757
elephant 450
emblem 300
foliage 450
lotus-buds 850
lotus-pond 1400
raas-arc 850
radha-krishna 550
LIST
