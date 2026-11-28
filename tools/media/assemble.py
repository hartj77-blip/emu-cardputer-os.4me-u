import json,subprocess,sys
sdir,out=sys.argv[1],sys.argv[2]; order=sys.argv[3].split(',')
d=json.load(open(f'{sdir}/durations.json')); X=0.5; segs=[]
for k in order:
    if k[0]=='@': f=f'clips/{k[1:]}.mp4'
    else:
        f=f'seg/{sdir}-{k}.mp4'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-loop','1','-framerate','30','-t',str(d[k]+X),'-i',f'{sdir}/{k}.png','-vf','format=yuv420p','-c:v','libx264','-crf','18','-preset','medium','-r','30',f],check=True)
    segs.append((f,float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))))
total=sum(x for _,x in segs)-X*(len(segs)-1)
subprocess.run(['python3','lofi.py',str(total+1),'music_raw.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','music_raw.wav','-af','lowpass=f=9000,aecho=0.8:0.7:60|130:0.25|0.15,highpass=f=35,loudnorm=I=-26:TP=-3:LRA=9','-ar','44100','music.wav'],check=True)
args=['ffmpeg','-y','-loglevel','error']
for f,_ in segs: args+=['-i',f]
args+=['-i','music.wav']
fl=[];prev='[0:v]';off=0
for i in range(1,len(segs)):
    off+=segs[i-1][1]-X; fl.append(f'{prev}[{i}:v]xfade=transition=fade:duration={X}:offset={off:.3f}[v{i}]'); prev=f'[v{i}]'
fl.append(f'{prev}fade=t=in:st=0:d=0.8,fade=t=out:st={total-1.2:.2f}:d=1.2,format=yuv420p[v]')
fl.append(f'[{len(segs)}:a]atrim=0:{total:.2f},afade=t=out:st={total-5:.2f}:d=5[a]')
args+=['-filter_complex',';'.join(fl),'-map','[v]','-map','[a]','-c:v','libx264','-crf','24','-preset','slow','-tune','stillimage','-c:a','aac','-b:a','128k','-movflags','+faststart',out]
subprocess.run(args,check=True); print(out, round(total,1),'s')
