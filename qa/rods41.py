"""Independent recomputation from anonymized teaching points, millimetres."""
from pathlib import Path
import math,json,collections
base=Path.home()/'Documents/FormulaLab_Coord/results'
get=lambda n:json.loads((base/n).read_text('utf-8-sig'))
members=get('dot-frame-teaching-centerlines.json')['members']
data=get('dot-manufacturing-readiness-012.json')
rows=data['rows']
pts=collections.defaultdict(dict)
total=0
count=0
for m,r in zip(members,rows,strict=True):
 assert m['id']==r['id'] and r['nominal_recorded_thickness_mm']==m['actualThickness_mm']
 v=m['pts']
 length=1000*sum(math.dist(a,b) for a,b in zip(v,v[1:]))
 assert abs(length-r['sampled_centerline_length_mm'])<1e-7
 assert abs(math.dist(v[0],v[-1])*1000-r['end_to_end_chord_mm'])<1e-7
 assert all(r[k] is None for k in ('actual_cut_length_mm','joint_cut_profile','actual_measured_wall_mm','material_certificate_id','weld_test_id'))
 for a,b in [(v[0],v[1]),(v[-1],v[-2])]:
  pts[tuple(a)][m['id']]=[u-z for u,z in zip(b,a)]
 total+=length
groups=[v for v in pts.values() if len(v)>1]
assert len(groups)==len(data['exact_endpoint_clusters'])==26
for g in data['exact_endpoint_clusters']:
 ids={r['id'] for r in g['member_ends']}
 vectors=next(v for v in groups if set(v)==ids)
 for r in g['included_angles']:
  a,b=[vectors[j] for j in r['members']]
  cos=sum(u*v for u,v in zip(a,b))/(math.hypot(*a)*math.hypot(*b))
  value=math.degrees(math.acos(max(-1,min(1,cos))))
  assert abs(value-r['included_centerline_angle_deg'])<1e-5,(value,r)
  count+=1
print('PASS',len(members),'members',len(groups),'clusters',count,'angles',total,'mm. Missing manufacturing records remain null.')
