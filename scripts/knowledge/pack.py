"""Package only the local MIT course companion and public offline site. Preserve relative links."""
import zipfile,re
from review import ROOT,OUT
bundle=ROOT/'方程式工坊-MIT桁架研读.zip'
page=OUT/'研读.html'
files=[ROOT/'方程式工坊.html',page,OUT/'sources/mit.mp4',OUT/'sources/mit.vtt',OUT/'研读说明.txt']
files.extend(OUT/f for f in re.findall(r'src="(evidence/[^"]+\.png)"',page.read_text('utf8')))
assert len(files)==19
with zipfile.ZipFile(bundle,'w') as z:
    for f in files:z.write(f,f.relative_to(ROOT),compress_type=zipfile.ZIP_STORED if f.suffix=='.mp4' else zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(bundle) as z:
    assert z.testzip() is None
    print(bundle.name,len(z.namelist()),bundle.stat().st_size)
with zipfile.ZipFile(ROOT/'方程式工坊-静态网站.zip') as z:
    assert z.testzip() is None
    for f in ('index.html','app.js','app.css'):
        name=next(n for n in z.namelist() if n.split('/')[-1]==f)
        assert z.read(name)==(ROOT/'site'/f).read_bytes()
    print('Static zip matches build')
