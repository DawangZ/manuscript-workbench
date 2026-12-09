import pathlib, subprocess, sys, json, shutil
project=pathlib.Path(sys.argv[1]).resolve()
out=pathlib.Path(sys.argv[2]).resolve()
out.mkdir(parents=True,exist_ok=True)
main=sys.argv[3] if len(sys.argv)>3 else 'main_TAP_en_clean.tex'
exe=shutil.which('pdflatex')
if not exe: raise SystemExit('pdflatex unavailable')
results=[]
for number in (1,2):
    run=subprocess.run([exe,'-interaction=nonstopmode','-halt-on-error','-no-shell-escape','-output-directory='+str(out),main],cwd=project,capture_output=True,timeout=180)
    (out/f'pass-{number}.txt').write_bytes(run.stdout+run.stderr)
    results.append(run.returncode)
    if run.returncode: break
print(json.dumps({'project':str(project),'output':str(out),'exit_codes':results,'passed':results==[0,0]}))
raise SystemExit(0 if results==[0,0] else 1)
