set -e
A=/home/user/trung-tlt/arcade-racing; O=/home/user/warzone-fpv/public/voltline; S=/tmp/claude-0/s/161430361563/scratchpad
rm -rf $O; mkdir -p $O/assets/{models,textures,sfx,ui/previews,tracks} $O/branding $O/fonts
cp $A/../voltline-out/index.html $O/; cp $A/../voltline-out/assets/* $O/assets/
for d in cars pickups props props_conghoa props_monaco props_pvd props_spa props_xalo weapons; do cp -r $A/public/assets/models/$d $O/assets/models/; done
cd $A/public/assets/textures; for f in *; do case $f in ap_*|mb_*|sh_*|sv_*|suzuka*|catlai2*|decal_*|sponsor_*|xalo_billboards*) ;; *) cp $f $O/assets/textures/;; esac; done
cd $A/public/assets/sfx; cp *.wav $O/assets/sfx/; cp -r car monaco spa ui $O/assets/sfx/; cp -r $A/public/assets/music $O/assets/
for t in monte_carlo ardennes cong_hoa xa_lo_ha_noi pham_van_dong; do cp $A/public/assets/ui/previews/$t.jpg $O/assets/ui/previews/; done
cp $A/public/branding/{favicon,voltline_logo_horizontal_on_dark}.svg $O/branding/
for p in inter:Inter space-grotesk:"Space Grotesk" jetbrains-mono:"JetBrains Mono"; do n=${p%%:*}; cp $S/fonts/x-*variable-$n-*/package/files/$n-latin-wght-normal.woff2 $O/fonts/$n.woff2; echo "@font-face{font-family:\"${p#*:}\";src:url($n.woff2) format(\"woff2\");font-weight:100 900;font-display:swap}" >> $O/fonts/fonts.css; done
cp /tmp/claude-0/s/161430361563/scratchpad/gp/out/*.glb $O/assets/models/cars/
