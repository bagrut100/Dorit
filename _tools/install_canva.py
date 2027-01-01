#!/usr/bin/env python3
"""Install a Canva export as the presentation of one Dorit topic.

usage:
  python3 _tools/install_canva.py <key> <source>     # source: folder of slide images, a .pdf, or a .pptx
  python3 _tools/install_canva.py <key> --remove      # go back to the built-in HTML slides
key: zain-energy-types zain-heat zain-conservation het-circuits het-power-plants het-magnetism
     het-forces het-friction het-weight-mass het-pressure het-lever het-motion
Writes canva/<key>/NN.png|jpg + canva/<key>/slides.json; <grade>/<slug>/slides.html then shows these images.
PDF/PPTX need pdftoppm (and soffice for PPTX).
"""
import sys,os,re,json,shutil,subprocess,tempfile,time
KEYS='zain-energy-types zain-heat zain-conservation het-circuits het-power-plants het-magnetism het-forces het-friction het-weight-mass het-pressure het-lever het-motion'.split()
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def nat(s):return [int(t) if t.isdigit() else t.lower() for t in re.split(r'(\d+)',s)]
def main():
    if len(sys.argv)!=3:print(__doc__);sys.exit(1)
    key,src=sys.argv[1],sys.argv[2]
    if key not in KEYS:sys.exit('unknown key '+key)
    dst=os.path.join(ROOT,'canva',key)
    if src=='--remove':shutil.rmtree(dst,ignore_errors=True);print('removed',dst);return
    tmp=tempfile.mkdtemp()
    if os.path.isdir(src):
        imgs=sorted([os.path.join(src,f) for f in os.listdir(src) if f.lower().endswith(('.png','.jpg','.jpeg','.webp'))],key=lambda p:nat(os.path.basename(p)))
    else:
        pdf=src
        if src.lower().endswith('.pptx'):
            subprocess.run(['soffice','--headless','--convert-to','pdf','--outdir',tmp,src],check=True,stdout=subprocess.DEVNULL)
            pdf=os.path.join(tmp,os.path.splitext(os.path.basename(src))[0]+'.pdf')
        subprocess.run(['pdftoppm','-r','110','-png',pdf,os.path.join(tmp,'p')],check=True)
        imgs=sorted([os.path.join(tmp,f) for f in os.listdir(tmp) if f.startswith('p') and f.endswith('.png')],key=lambda p:nat(os.path.basename(p)))
    if not imgs:sys.exit('no slide images found')
    shutil.rmtree(dst,ignore_errors=True);os.makedirs(dst)
    files=[]
    for i,p in enumerate(imgs,1):
        ext=os.path.splitext(p)[1].lower().replace('.jpeg','.jpg');name=f'{i:02d}{ext}';shutil.copy(p,os.path.join(dst,name));files.append(name)
    json.dump({'title':key,'v':int(time.time()),'files':files},open(os.path.join(dst,'slides.json'),'w'),indent=1)
    print(f'installed {len(files)} slides into canva/{key}/')
main()
