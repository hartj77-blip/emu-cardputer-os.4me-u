import json,subprocess,sys,os
name=sys.argv[1]; t=json.load(open(f'rec/{name}/times.json'))
end=t[-1][1]+0.6
with open(f'rec/{name}/list.txt','w') as f:
    for i,(fn,ts) in enumerate(t):
        d=(t[i+1][1] if i+1<len(t) else end)-ts
        f.write(f"file '{os.path.abspath(fn)}'\nduration {max(d,0.001):.4f}\n")
    f.write(f"file '{os.path.abspath(t[-1][0])}'\n")
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'rec/{name}/list.txt','-vf','fps=30,scale=1920:1080,format=yuv420p','-c:v','libx264','-crf','18','-preset','medium',f'clips/{name}.mp4'],check=True)
