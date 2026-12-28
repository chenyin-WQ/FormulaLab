"""Cross-check browser results by virtual work and numerical integration; no track data."""
import json, math, zipfile, hashlib
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
out=root/'work/v38'
main=root/'方程式工坊.html'
assert main.stat().st_size<=4250000
with zipfile.ZipFile(root/'方程式工坊-静态网站.zip') as z:
    assert z.testzip() is None
    for f in ('index.html','app.css','app.js'):
        assert z.read(f)==(root/'site'/f).read_bytes()
    assert not any('frames/' in n or n.endswith('.srt') for n in z.namelist())
data=json.loads((root/'content/knowledge/editorial.json').read_text('utf8'))
assert len(data)==12
for k,r in data.items():
    src=root/f"work/v37/sources/article{int(k[-2:])}.raw"
    assert hashlib.sha256(src.read_bytes()).hexdigest()==r['sha256']
    assert len(r['scores'])==8 and all(v['basis'] for v in r['scores'].values())
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    t=b.new_page(offline=True)
    t.goto(main.as_uri()+'#study/sections/design')
    assert t.evaluate("Object.values(articleReview).filter(x=>x[0].startsWith('S')).length")==3
    solve=lambda v:t.evaluate('v=>sideResult(v)',v)
    report={}
    for D,wall in [(25,1.2),(28,1.5),(30,1.2),(32,2)]:
        case=report[f'{D}x{wall}']={}
        for H in (-3000,0,3000):
            x=solve([600,300,D,wall,H,70])
            case[H]=x
            assert math.isclose(x['N']*600/x['L'],H,abs_tol=1e-9)
            assert math.isclose(x['N']*x['delta'],H*x['u'],abs_tol=1e-9)
            assert math.isclose(math.pi*(D-wall)*wall,x['A'])
        assert case[-3000]['u']==-case[3000]['u']
        assert case[0]['fail']==case[3000]['fail']
    assert report['28x1.5'][3000]['fail']==[]
    assert 'A 不足' in report['30x1.2'][3000]['fail']
    assert '质量超目标' in report['32x2'][3000]['fail']
    (out/'design-check.json').write_text(json.dumps(report,indent=1,ensure_ascii=False),'utf8')
    for ri in [55,71.9,90]:
        x=t.evaluate('r=>solveBrake(14.7,45.78,r,.42,700)',ri)
        # Midpoint quadrature of the pressure distribution over the swept annulus.
        dr=(97.7-ri)/10000
        r=[ri+(i+.5)*dr for i in range(10000)]
        assert abs(sum(v*v for v in r)/sum(r)-x['R'])<1e-6
        assert abs(x['zf']+x['zr']-3169.31)<1e-6
        forces=[]
        for wheel,A in zip(x['wheels'],(1013,506)):
            pressure=wheel['push']*.95/285
            torque=pressure*A*.97*2*.42*x['R']/1000
            forces.append(2*torque/.2032)
        assert abs(sum(forces)-4116)<1e-6
        if ri==71.9:
            (out/'brake-check.json').write_text(json.dumps(x,indent=1),'utf8')
            assert abs(x['total']-2223.11)<.1
    b.close()
print('12 source hashes, static archive, 12 rod cases, 3 pressure integrals and inverse force checks passed')
