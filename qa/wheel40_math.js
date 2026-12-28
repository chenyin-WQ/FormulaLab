// Offline fixtures independently prepared by Dot. No raw data shipped.
const fs=require('fs'),assert=require('node:assert/strict'),path=require('path');
const read=n=>JSON.parse(fs.readFileSync(path.join(require('os').homedir(),'Documents/FormulaLab_Coord/results',n+'.json'),'utf8').replace(/^\uFEFF/,''));
const base=read('dot-wheel-layout-009'),sat=read('v40-sweep-010');
assert.equal(sat.status,'done');assert.equal(base.status,'done');
const {q,solve,axes,slack,rad}=new Function(fs.readFileSync('frontend/wheel/model.js','utf8')+';return {q,solve,axes,slack,rad}')();
function eq(a,b){assert(a===b||(a!=null&&b!=null&&Math.abs(a-b)<1e-7),[a,b].join(' vs '))}
for(const r of base.ackermann_cases){
 const x=solve({...q,L:r.wheelbase_mm,tf:r.front_track_mm,tr:r.rear_track_mm,R:r.R_rear_mid_mm});
 eq(x.ratio,r.track_ratio);eq(x.margin,r.rule_margin_mm);
 eq(x.inner,r.ackermann_ideal_inner_deg);eq(x.outer,r.ackermann_ideal_outer_deg);
 ['inner_front','outer_front','inner_rear','outer_rear'].forEach((k,i)=>eq(x.paths[i],r[k+'_path_mm']));
}
for(const r of base.fixed_axle_roll_moment_teaching_examples){
 const x=solve({...q,tr:r.track_mm,M:r.fixed_roll_moment_Nmm/1000});
 eq(x.shift,r.shift_N);eq(x.difference,r.outer_minus_inner_N);eq(x.inside,r.inner_N);eq(x.outside,r.outer_N);
}
for(const r of base.rectangular_wheel_teaching_sweep)eq(solve({...q,a:r.steer_deg}).gap,r.net_lateral_clearance_mm);
for(const r of sat.cases){
 const p={...q,station:r.center_x,lock:45},x=solve(p);
 eq(x.left.first,r.first_contact_positive_deg);eq(x.right.first,r.first_contact_negative_deg);
 for(const t of r.angles)eq(-slack(axes(p,Math.sign(t.angle_deg)||1),rad(Math.abs(t.angle_deg))),t.sat_max_separating_gap_mm);
}
assert.equal(solve({...q,lock:solve().left.first}).left.overlap,false);
eq(solve({...q,lock:solve().left.first}).left.first,solve().left.first);
assert.equal(solve({...q,rail:500}).staticZone,'边界接触');
assert.equal(solve({...q,rail:501,station:345}).staticZone,'分离');
assert.equal(solve({...q,tf:900,tr:1200}).margin,0);
console.log('Dot fixtures PASS',base.ackermann_cases.length,base.fixed_axle_roll_moment_teaching_examples.length,base.rectangular_wheel_teaching_sweep.length,sat.cases.length,'SAT cases and boundaries');
