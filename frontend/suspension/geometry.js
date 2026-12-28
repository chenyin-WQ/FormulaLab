// Transverse section, right side. Vectors [outward, up] in mm; math angles CCW.
const A=[265,155],B0=[550,145],C0=[522,345],W0=[600,225],Q=[330,455];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,k)=>[a[0]*k,a[1]*k],J=a=>[-a[1],a[0]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1], cross=(a,b)=>dot(J(a),b),len=a=>Math.hypot(...a);
const rotate=(a,t)=>add(mul(a,Math.cos(t)),mul(J(a),Math.sin(t)));
const rad=Math.PI/180,lower=sub(B0,A),upright=sub(C0,B0),offset=sub(W0,B0);
function circle(D,B,u,v){
 const axis=sub(B,D),d=len(axis);
 if(![...D,...B,u,v].every(Number.isFinite)||Math.min(d,u,v)<=1e-8||d>=u+v-1e-7||d<=Math.abs(u-v)+1e-7)
  throw Error('两圆无唯一可延续的装配支路，检查分离、内含、相切或同心。');
 const a=(u*u-v*v+d*d)/(2*d),h=Math.sqrt(u*u-a*a);
 // Static assembly has positive cross(B-D,C-D); never pick the reflected solution.
 const C=add(D,mul(add(mul(axis,a),mul(J(axis),h)),1/d));
 if(!(cross(axis,sub(C,D))>1e-5*u*v))throw Error('机构接近死点，停止计算。');
 return C;
}
function pose(H,f,theta){
 if(![H,f,theta].every(Number.isFinite)||H<290||H>410||f<.5||f>.85||Math.abs(theta)>12)throw Error('超出示例输入域。');
 const D=[305,H],u=len(sub(C0,D)),arm=rotate(lower,theta*rad),B=add(A,arm);
 const C=circle(D,B,u,len(upright)),bc=sub(C,B),dc=sub(C,D);
 const phi=Math.atan2(cross(upright,bc),dot(upright,bc)),bw=rotate(offset,phi);
 const W=add(B,bw),P=add(A,mul(arm,f)),strut=sub(Q,P);
 // Differentiate |C-D|² wrt lower arm angle in radians.
 const dB=J(arm),omega=-dot(dc,dB)/dot(dc,J(bc)),dW=add(dB,mul(J(bw),omega));
 const dStroke=dot(strut,mul(dB,f))/len(strut);
 if(!(dW[1]>1e-6&&bc[1]>0&&dc[0]>0))throw Error('轮跳不再单调或姿态翻转，停止计算。');
 const ratio=dStroke/dW[1];
 return {A,B,C,D,W,P,Q,H,f,theta,upperAngle:Math.atan2(cross(sub(C0,D),dc),dot(sub(C0,D),dc))/rad,u,camber:-1-phi/rad,travel:W[1]-W0[1],track:2*(W[0]-W0[0]),
  spring:len(strut),stroke:len(sub(Q,add(A,mul(lower,f))))-len(strut),ratio,
  bookMR:Math.abs(ratio)<1e-8?null:1/ratio,gain:-omega/(rad*dW[1])};
}
function atTravel(H,f,z){
 let lo=-12,hi=12;
 if(!Number.isFinite(z)||z<pose(H,f,lo).travel||z>pose(H,f,hi).travel)throw Error('目标轮跳超出本例连续区间，保留上次有效姿态。');
 if(z===0)return pose(H,f,0);
 for(let i=0;i<40;i++){
  const t=(lo+hi)/2;
  if(pose(H,f,t).travel<z)lo=t;else hi=t;
 }
 const p=pose(H,f,(lo+hi)/2);
 if(Math.abs(p.travel-z)>1e-6)throw Error('目标未收敛。');
 return p;
}
function sweep(H,f){
 const rows=[];
 for(let i=-48;i<=48;i++)rows.push(pose(H,f,i/4));
 if(rows.some((p,i)=>i&&p.travel<=rows[i-1].travel))throw Error('采样轮跳不单调。');
 return rows;
}
