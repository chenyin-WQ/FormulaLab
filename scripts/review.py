"""Assemble the review worksheet from the actual exporter contracts, never user input."""
from pathlib import Path
import json

def review_page(root, shared_css, legacy):
    def read(path):
        return (root / path).read_text("utf-8-sig")
    def between(src, a, b):
        assert src.count(a)==1, a
        return src.split(a,1)[1].split(b,1)[0] if b in src.split(a,1)[1] else fail(b)
    def fail(marker):
        raise ValueError("Exporter contract changed: "+marker)
    def report(src, start, end):
        return between(src, start, end).replace('const report=', 'return ')
    comp = 'frontend/components/'
    sus = 'frontend/suspension/'
    rev = 'frontend/review/'
    hub = read(comp+'hub-check.js')
    brake = read(comp+'brake-study.js')
    # Each exporter supplies its own labels, assumptions, rounding and null fields.
    scripts = [
        read('frontend/layout/data.js'), legacy, read('frontend/handoff/records.js'),
        'const studyLabs={};',read('content/video-notes/brake.js').splitlines()[0],
        brake[:brake.index('function compareBrake')],
        hub[:hub.index('function hubCheck')],
        'const hubTodo='+between(hub,'const hubTodo=','function refreshHub'),
        'function rebuildHub(){'+report(hub,"if(key==='save'){","const a=document.createElement")+'}',
        'const suspensionContracts=(()=>{',read(sus+'geometry.js'),read(sus+'roll-model.js'),
        'const names='+between(read(sus+'view.js'),'const names=','function display'),
        'function hard(current,rows){'+report(read(sus+'ui.js'),"el('save').onclick=()=>{","download('双叉臂")+'}',
        'function roll(setup,picked,reference){'+report(read(sus+'roll.js'),"el('rollExport').onclick=()=>{","download('选簧")+'}',
        'return {hard,roll,atTravel,sweep,rollSolve}})();',
        'const demoDocs='+json.dumps(json.loads(read(rev+'example.json')),ensure_ascii=False,separators=(',',':'))+';',
        read('frontend/lab-shared.js'), read(rev+'contracts.js'), read(rev+'review.js')]
    return read(rev+'review.html').replace('/*THEME*/',shared_css).replace('/*LOGIC*/','\n'.join(scripts))

