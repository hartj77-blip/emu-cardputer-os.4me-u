# rec/<name>-gif frames -> gifs/<name>.gif  (12 fps, 960 wide, own palette)
import json,subprocess,sys,os
name=sys.argv[1]; out=sys.argv[2]; W=int(sys.argv[3]) if len(sys.argv)>3 else 960
d=f'rec/{name}-gif'; t=json.load(open(f'{d}/times.json')); end=t[-1][1]+1.5
with open(f'{d}/list.txt','w') as f:
    for i,(fn,ts) in enumerate(t):
        f.write(f"file '{os.path.abspath(fn)}'\nduration {max((t[i+1][1] if i+1<len(t) else end)-ts,0.001):.4f}\n")
    f.write(f"file '{os.path.abspath(t[-1][0])}'\n")
vf=f"fps=12,scale={W}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle"
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{d}/list.txt','-vf',vf,'-loop','0',out],check=True)
print(out, os.path.getsize(out)//1024,'KB', round(end,1),'s')
