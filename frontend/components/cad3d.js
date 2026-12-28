// Y 向上，+Z 朝观察者。顶点交错存放位置、法线；旋转体以 Y 为轴。
const cad3d = (() => {
  const tau = 2*Math.PI;
  const sub = (a,b)=>a.map((v,i)=>v-b[i]);
  const cross = ([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
  const unit = v=>v.map(n=>n/(Math.hypot(...v)||1));
  const grid = (m,n,point)=>{
    const vertices=[], indices=[];
    for(let i=0;i<=m;i++) for(let j=0;j<=n;j++) {
      vertices.push(...point(i,j));
      const k=i*(n+1)+j;
      if(i<m && j<n) indices.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2);
    }
    return {vertices,indices};
  };
  function quad(mesh,a,b,c,d,na,nb,nc,nd) {
    const k=mesh.vertices.length/6, normal=na || unit(cross(sub(b,a),sub(c,a)));
    mesh.vertices.push(...a,...normal,...b,...(nb||normal),...c,...(nc||normal),...d,...(nd||normal));
    mesh.indices.push(k,k+1,k+2,k,k+2,k+3);
  }
  // 凸轮廓沿 Z 拉伸，按逆时针给点。
  function prism(points,d) {
    const mesh={vertices:[],indices:[]}, front=points.map(p=>[...p,d/2]), back=points.map(p=>[...p,-d/2]);
    for(let i=0;i<points.length;i++) {
      const j=(i+1)%points.length;
      quad(mesh,back[i],back[j],front[j],front[i]);
      if(i && j) {
        quad(mesh,front[0],front[i],front[j],front[j]);
        quad(mesh,back[0],back[j],back[i],back[i]);
      }
    }
    return mesh;
  }
  function box(w,h,d) {
    return prism([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],d);
  }
  function chamferBox(w,h,d,c=Math.min(w,h)*.12) {
    const a=w/2,b=h/2,e=Math.min(c,a*.42,b*.42);
    return prism([[-a+e,-b],[a-e,-b],[a,-b+e],[a,b-e],[a-e,b],[-a+e,b],[-a,b-e],[-a,-b+e]],d);
  }
  // [半径, 高度] 从底到顶；分段独立法线，保留轴肩、端面和槽口锐边。
  function lathe(profile,segs=24,sweep=tau,start=0) {
    const mesh={vertices:[],indices:[]};
    for(let i=1;i<profile.length;i++) {
      const [r,y]=profile[i-1], [s,h]=profile[i];
      const p=(a,r,y)=>[r*Math.cos(a),y,r*Math.sin(a)];
      const n=a=>unit([(h-y)*Math.cos(a),r-s,(h-y)*Math.sin(a)]);
      for(let j=0;j<segs;j++) {
        const a=start+sweep*j/segs,b=start+sweep*(j+1)/segs;
        quad(mesh,p(a,r,y),p(a,s,h),p(b,s,h),p(b,r,y),n(a),n(a),n(b),n(b));
      }
    }
    return mesh;
  }
  function cylinder(rTop,rBot,h,segs=24) {
    return lathe([[0,-h/2],[rBot,-h/2],[rTop,h/2],[0,h/2]],segs);
  }
  function sphere(r,lat=14,lon=20) {
    return grid(lat,lon,(i,j)=>{
      const u=Math.PI*(i/lat-.5),v=tau*j/lon, c=Math.cos(u);
      const n=[c*Math.cos(v),Math.sin(u),c*Math.sin(v)];
      return [...n.map(x=>x*r),...n];
    });
  }
  function torus(R,r,segU=28,segV=12) {
    return grid(segU,segV,(i,j)=>{
      const u=tau*i/segU,v=-tau*j/segV,c=Math.cos(v),s=Math.sin(v);
      return [(R+r*c)*Math.cos(u),r*s,(R+r*c)*Math.sin(u),c*Math.cos(u),s,c*Math.sin(u)];
    });
  }
  function tube(points,r,segs=10) {
    const end=points.length-1, loop=Math.hypot(...sub(points[0],points[end]))<1e-6;
    let side;
    const frames=points.map((p,i)=>{
      const t=unit(sub(points[i===end ? (loop?1:end) : i+1],points[i===0 ? (loop?end-1:0) : i-1]));
      if(!side || Math.hypot(...cross(t,side))<.001) side=Math.abs(t[1])<.9 ? [0,1,0] : [1,0,0];
      const up=unit(cross(t,side));
      side=cross(up,t);
      return [side,up];
    });
    if(loop) frames[end]=frames[0];
    return grid(end,segs,(i,j)=>{
      const [a,b]=frames[i], u=-tau*j/segs;
      const n=a.map((x,k)=>x*Math.cos(u)+b[k]*Math.sin(u));
      return [...points[i].map((x,k)=>x+r*n[k]),...n];
    });
  }
  function helix(R,length,turns,wireR,segsPerTurn=14) {
    const count=Math.ceil(turns*segsPerTurn);
    return tube(Array.from({length:count+1},(_,i)=>{
      const a=tau*turns*i/count;
      return [R*Math.cos(a),length*(i/count-.5),R*Math.sin(a)];
    }),wireR,8);
  }
  const vertex=`#version 300 es
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    uniform mat4 modelView, projection, lightVP;
    out vec3 N, P, shadowPos, vLocal;
    void main(){
      vec4 p=modelView*vec4(position,1.);
      gl_Position=projection*p;
      N=transpose(inverse(mat3(modelView)))*normal;
      P=p.xyz;
      vLocal=position;
      shadowPos=(lightVP*p).xyz*.5+.5;
    }`;
  const fragment=`#version 300 es
    precision highp float;
    in vec3 N, P, shadowPos, vLocal;
    uniform vec3 color;
    uniform vec4 material;
    uniform float highlight, dark;
    uniform highp sampler2DShadow shadows;
    out vec4 pixel;
    vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){
      float metal=material.x, rough=material.y;
      if(metal<0.){
        float d=dot(vLocal.xz,vLocal.xz);
        float inSh=float(all(greaterThan(shadowPos.xy,vec2(.002))) && all(lessThan(shadowPos.xy,vec2(.998))));
        float fsh=0.;
        for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++)
          fsh+=texture(shadows,shadowPos+vec3(vec2(x,y)*1.6/2048.,-.0012))/9.;
        float castSh=inSh*(1.-fsh)*.25*(1.-smoothstep(.18,.96,d));
        float aoSh=.24*(1.-smoothstep(.01,.64,d));
        vec2 gcoord=vLocal.xz*7.;
        vec2 gdist=abs(fract(gcoord-.5)-.5)/max(fwidth(gcoord),vec2(1e-4));
        float gridLine=(1.-min(min(gdist.x,gdist.y),1.))*(1.-smoothstep(.08,.92,d));
        float gAlpha=gridLine*(dark>.5?.14:.09);
        float sAlpha=clamp(aoSh+castSh,0.,.42);
        vec3 gCol=dark>.5?vec3(.58,.66,.78):vec3(.22,.27,.34);
        float outA=max(sAlpha,gAlpha);
        vec3 outC=mix(vec3(.04,.045,.055),gCol,clamp(gAlpha/max(outA,1e-4),0.,1.));
        pixel=vec4(outC,outA);
        return;
      }
      float grain=fract(52.982*fract(dot(vLocal,vec3(29.831,71.753,37.719))))-.5;
      float brush=metal>.72 ? sin(63.*vLocal.y+grain*.8)*.04+sin(19.*vLocal.y)*.018+grain*.065 : 0.;
      rough=clamp(rough+brush,.12,1.);
      vec3 n=normalize(gl_FrontFacing?N:-N), v=normalize(vec3(-P.xy*.18,1.));
      if(metal>=.22 && metal<=.58 && rough>.42) n=normalize(n+vec3(grain,-grain*.5,grain*.7)*.042);
      vec3 l=normalize(vec3(-1.2,1.8,1.5)), rim=normalize(vec3(1.5,.9,-1.2));
      float diff=max(dot(n,l),0.), nv=clamp(dot(n,v),.001,1.), edge=pow(1.-nv,3.);
      float shadow=0.;
      for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++)
        shadow+=texture(shadows,shadowPos+vec3(vec2(x,y)*1.45/2048.,-.0012-.0018*(1.-diff)))/9.;
      vec3 base=pow(color,vec3(2.2)), r=reflect(-v,n);
      float ao=.84+.16*smoothstep(-.75,.65,n.y);
      vec3 sky=mix(vec3(.17,.18,.22),vec3(.65,.72,.82),.5+.5*n.y)*(1.-.18*dark)*ao;
      if(metal>=.22 && metal<=.58 && rough>.45) base*=1.+grain*.34;
      float strip=exp(-pow(abs(r.y+.18*r.x-.54+brush*.34)/(.105+.32*rough),2.))
                 +.68*exp(-pow(abs(r.x-.67)/(.065+.23*rough),2.))
                 +.45*exp(-pow(abs(r.x+.72)/(.075+.26*rough),2.));
      float room=.035+smoothstep(.035,.23+.22*rough,abs(r.y+.09))*
        (mix(.23,.53,smoothstep(-.6,.65,r.y))+strip*(metal>.85?2.15:1.85)*(1.-rough))*(1.+brush);
      vec3 warm=base.r>base.b+.22?vec3(1.06,.98,.88):vec3(1.);
      vec3 h=normalize(l+v), F0=mix(vec3(.04),base,metal);
      vec3 F=F0+(1.-F0)*pow(1.-clamp(dot(h,v),0.,1.),5.);
      float a2=pow(rough,4.), nh=max(dot(n,h),0.), k=(rough+1.)*(rough+1.)/8.;
      float den=nh*nh*(a2-1.)+1.;
      float ggx=a2*diff/(12.56637*den*den*mix(nv,1.,k)*mix(diff,1.,k));
      vec3 light=sky+vec3(1.1,1.,.87)*diff*(.19+.81*shadow)+vec3(.55,.74,1.)*max(dot(n,rim),0.);
      vec3 c=base*light*(.87-.75*metal)+F0*warm*room*(.45+.55*ao)*(.36+.64*shadow)+F*ggx*shadow;
      float edgeGlint=clamp(length(fwidth(n))*.38,0.,1.)*(.25+.75*metal);
      c+=vec3(.45,.66,.91)*edge*(.14+.33*metal)+vec3(.78,.86,.96)*edgeGlint*.16+base*material.z;
      if(material.w<.5) c+=vec3(.62,.82,.96)*edge*.55;
      c+=highlight*vec3(1.,.35,.055)*(.18+.45*edge+.15*diff);
      vec3 x=aces(c);
      pixel=vec4(mix(12.92*x,1.055*pow(x,vec3(1./2.4))-.055,step(vec3(.0031308),x)),material.w);
    }`;
  return {geo:{box,chamferBox,prism,cylinder,lathe,sphere,torus,tube,helix,quad},vertex,fragment};
})();

function createCad3DViewer(container,options) {
  const canvas=document.createElement('canvas'), labels=document.createElement('div');
  canvas.className='cad3d-canvas';
  canvas.setAttribute('aria-label',options.name+'，拖拽旋转，滚轮缩放');
  labels.className='cad3d-labels';
  container.replaceChildren(canvas,labels);
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true});
  const fallback=()=>container.innerHTML='<p>当前设备无法显示 WebGL2 模型，请切换至「2D 精密图纸」。</p>';
  if(!gl) {
    fallback();
    return {unavailable:true,destroy:()=>container.replaceChildren(),update(){}};
  }
  const controller=new AbortController(), {signal}=controller;
  const listen=(el,event,fn,params={})=>el.addEventListener(event,fn,{...params,signal});
  const {model}=options, root=document.documentElement;
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const meshes=new Map(), programs=[];
  let frame=0, resize, theme, depth, target;
  function destroy() {
    if(signal.aborted) return;
    cancelAnimationFrame(frame);
    controller.abort();
    resize?.disconnect();
    theme?.disconnect();
    for(const {vao,vbo,ibo} of meshes.values()) {
      gl.deleteVertexArray(vao);
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
    }
    meshes.clear();
    programs.forEach(p=>gl.deleteProgram(p));
    if(target) gl.deleteFramebuffer(target);
    if(depth) gl.deleteTexture(depth);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    container.replaceChildren();
  }
  listen(canvas,'webglcontextlost',()=>{destroy(); fallback(); options.onLoss?.();});
  function shaderProgram(vertex,fragment) {
    const p=gl.createProgram();
    programs.push(p);
    for(const [kind,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
      const shader=gl.createShader(kind);
      gl.shaderSource(shader,code);
      gl.compileShader(shader);
      gl.attachShader(p,shader);
      gl.deleteShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    }
    gl.linkProgram(p);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const uniforms={};
    for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++) {
      const {name}=gl.getActiveUniform(p,i);
      uniforms[name]=gl.getUniformLocation(p,name);
    }
    return {p,...uniforms};
  }
  function upload(geo) {
    if(meshes.has(geo)) return meshes.get(geo);
    const {vertices,indices}=geo;
    const mesh={vao:gl.createVertexArray(),vbo:gl.createBuffer(),ibo:gl.createBuffer(),count:indices.length};
    meshes.set(geo,mesh);
    gl.bindVertexArray(mesh.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh.vbo);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(indices),gl.STATIC_DRAW);
    for(let i=0;i<2;i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);
    }
    const ranges=[[Infinity,-Infinity],[Infinity,-Infinity],[Infinity,-Infinity]];
    for(let i=0;i<vertices.length;i+=6) for(let k=0;k<3;k++) {
      ranges[k][0]=Math.min(ranges[k][0],vertices[i+k]);
      ranges[k][1]=Math.max(ranges[k][1],vertices[i+k]);
    }
    mesh.corners=[];
    for(const x of ranges[0]) for(const y of ranges[1]) for(const z of ranges[2]) mesh.corners.push({x,y,z});
    return mesh;
  }
  let studio,shadow;
  const ground={material:{color:[0,0,0],metal:-1,opacity:.42},highlight:0};
  try {
    studio=shaderProgram(cad3d.vertex,cad3d.fragment);
    shadow=shaderProgram(`#version 300 es
      layout(location=0) in vec3 position;
      uniform mat4 mvp;
      void main(){gl_Position=mvp*vec4(position,1.);}`, '#version 300 es\nprecision highp float; void main(){}');
    depth=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,depth);
    gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,2048,2048);
    for(const [key,value] of [[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])
      gl.texParameteri(gl.TEXTURE_2D,key,value);
    target=gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER,target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw Error('阴影缓冲不可用');
    ground.mesh=upload(cad3d.geo.box(2,.001,2));
    for(const group of model.groups) for(const item of group.items) {
      item.mesh=upload(item.geo);
      item.bounds=item.mesh.corners.map(p=>item.matrix.transformPoint(p));
    }
  } catch(error) {
    destroy();
    fallback();
    console.warn(error);
    return {unavailable:true,destroy:()=>container.replaceChildren(),update(){}};
  }
  gl.enable(gl.DEPTH_TEST);
  gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const matrix=(loc,m)=>gl.uniformMatrix4fv(loc,false,m.toFloat32Array());
  function draw(item) {
    if(item.material.doubleSide) gl.disable(gl.CULL_FACE);
    else gl.enable(gl.CULL_FACE);
    gl.bindVertexArray(item.mesh.vao);
    const {count}=item.mesh, fraction=item.fraction;
    gl.drawElements(gl.TRIANGLES,fraction==null ? count :
      Math.max(0,Math.floor((count*Math.min(1,fraction))/3)*3),gl.UNSIGNED_INT,0);
  }
  const iso=model.iso||[-25,21];
  let [yaw,pitch]=iso, dist=1, explode=0, goal=0, drag, state={}, last=0, camera;
  const minDist=.35,maxDist=2.8;
  const reduced=()=>root.dataset.motion==='reduced';
  function request() {
    if(!frame && !signal.aborted) frame=requestAnimationFrame(render);
  }
  function annotate(vp,width,height) {
    const occupied=[];
    while(labels.childElementCount>model.labels.length) labels.lastChild.remove();
    model.labels.forEach(({group,point,text,warning,tip},i)=>{
      const [x,y,z]=point, p=vp.multiply(group.world).transformPoint({x,y,z});
      const el=labels.children[i] || labels.appendChild(document.createElement('span'));
      el.classList.toggle('edm-warning',!!warning);
      el.classList.toggle('cad-tip',!!tip);
      el.hidden=p.w<=0 || !group.visible;
      if(el.hidden) return;
      if(el.textContent!==text) {
        const caption=document.createElement('b');
        caption.textContent=text;
        el.replaceChildren(caption);
      }
      const ax=(1+p.x/p.w)*width/2, ay=(1-p.y/p.w)*height/2;
      const hw=el.offsetWidth/2+7, hh=el.offsetHeight/2+6;
      const mx=Math.max(width*.06,hw), my=Math.max(height*.06,hh);
      const left=clamp(ax+(ax<width/2?-1:1)*Math.min(width*.1,75),mx,width-mx);
      const above=ay<height*.6;
      let top=above ? my : height-my;
      if(occupied.some(b=>Math.abs(left-b.x)<hw+b.w && Math.abs(top-b.y)<hh+b.h))
        top=above ? height-my : my;
      occupied.push({x:left,y:top,w:hw,h:hh});
      el.style.left=100*left/width+'%';
      el.style.top=100*top/height+'%';
      el.style.setProperty('--length',Math.hypot(ax-left,ay-top)+'px');
      el.style.setProperty('--angle',Math.atan2(ay-top,ax-left)+'rad');
    });
  }
  // 正交投影下按需做三角形深度测试，透明罩后面的机构也能选中。
  let projection,down;
  let xray=false, hoverPart=null, lastHover=0;
  function hitPart(e) {
    if(!projection) return;
    const r=canvas.getBoundingClientRect(), x=2*(e.clientX-r.left)/r.width-1, y=1-2*(e.clientY-r.top)/r.height;
    let depth=Infinity,part;
    for(const g of model.groups) if(g.visible) for(const item of g.items) {
      if(item.material.opacity<.3 || !item.mv) continue;
      const m=projection.multiply(item.mv),{vertices:v,indices}=item.geo;
      const corners=item.mesh.corners.map(c=>m.transformPoint(c));
      if(['x','y'].some((k,i)=>corners.every(p=>p[k]<[x,y][i]) || corners.every(p=>p[k]>[x,y][i]))) continue;
      const points=[];
      for(let i=0;i<v.length;i+=6) points.push(m.transformPoint({x:v[i],y:v[i+1],z:v[i+2]}));
      for(let i=0;i<indices.length*(item.fraction??1)-2;i+=3) {
        const a=points[indices[i]],b=points[indices[i+1]],c=points[indices[i+2]];
        const det=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
        if(!det) continue;
        const u=((b.y-c.y)*(x-c.x)+(c.x-b.x)*(y-c.y))/det;
        const w=((c.y-a.y)*(x-c.x)+(a.x-c.x)*(y-c.y))/det;
        if(u<0 || w<0 || u+w>1) continue;
        const z=u*a.z+w*b.z+(1-u-w)*c.z;
        if(z<depth) { depth=z; part=g.part; }
      }
    }
    return part;
  }
  function pick(e) {
    if(state.process || !down || Math.hypot(e.clientX-down.clientX,e.clientY-down.clientY)>4) return;
    const part=hitPart(e);
    if(part!=null) options.onPart(part);
  }
  function setHover(part) {
    if(hoverPart===part) return;
    hoverPart=part;
    canvas.style.cursor=part!=null?'pointer':'';
    request();
  }
  function render(now) {
    frame=0;
    const width=canvas.clientWidth,height=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
    if(!width || !height) return;
    const w=Math.round(width*dpr),h=Math.round(height*dpr);
    if(canvas.width!==w || canvas.height!==h) { canvas.width=w; canvas.height=h; }
    const still=reduced();
    const dt=Math.min(80,now-last);
    explode+=(goal-explode)*(still?1:1-Math.exp(-dt/85));
    if(camera) {
      const [a,b,d]=camera, t=still?1:1-Math.exp(-dt/270);
      yaw+=((a-yaw+540)%360-180)*t;
      pitch+=(b-pitch)*t;
      dist+=(d-dist)*t;
      if(Math.abs((a-yaw+540)%360-180)+Math.abs(b-pitch)+Math.abs(d-dist)*100<.02) camera=null;
    }
    last=now;
    if(Math.abs(goal-explode)<.002) explode=goal;
    const moving=model.update(state,still?0:now/1000);
    const rotation=new DOMMatrix().rotateSelf(pitch,0,0).rotateSelf(0,yaw,0);
    const solid=[],glass=[];
    let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
    let left=Infinity,right=-Infinity,minY=Infinity,back=Infinity,front=-Infinity;
    for(const g of model.groups) {
      if(!g.visible) continue;
      g.world=new DOMMatrix().translateSelf(...g.explodeVec.map(v=>v*explode)).multiplySelf(g.matrix);
      const mv=rotation.multiply(g.world);
      const fade=xray && (state.process ? g.part===0 : g.part!==state.part);
      for(const item of g.items) {
        item.mv=mv.multiply(item.matrix);
        item.highlight=state.chosen===g.part && state.chosen!=null ? .5 : g.highlight || item.material.highlight || 0;
        if(!state.process && hoverPart!=null && hoverPart===g.part) item.highlight+=.15;
        item.alpha=fade?Math.min(item.material.opacity??1,.22):undefined;
        (fade || item.material.opacity<1?glass:solid).push(item);
        if(g.skipFit) continue;
        for(const corner of item.bounds) {
          const p=g.world.transformPoint(corner);
          left=Math.min(left,p.x); right=Math.max(right,p.x); minY=Math.min(minY,p.y);
          back=Math.min(back,p.z); front=Math.max(front,p.z);
          const {x,y,z}=mv.transformPoint(corner);
          x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y);
          z0=Math.min(z0,z); z1=Math.max(z1,z);
        }
      }
    }
    // 正交 CAD 相机。包围球约束深度，投影包围框在横屏与竖屏下分别留边。
    const radius=Math.hypot(x1-x0,y1-y0,z1-z0)*.55;
    // 在相机空间平移，保留原深度范围。手动旋转沿用当前焦点。
    if(model.target && !explode) {
      const [x,y,z]=model.target, q=rotation.transformPoint({x,y,z});
      const w=clamp((1-dist)/.42,0,1);
      const dx=(q.x-(x0+x1)/2)*w, dy=(q.y-(y0+y1)/2)*w;
      x0+=dx; x1+=dx; y0+=dy; y1+=dy;
    }
    const center=new DOMMatrix().scaleSelf(1/radius,1/radius,1/radius).translateSelf(-(x0+x1)/2,-(y0+y1)/2,-(z0+z1)/2);
    const scale=Math.min(width*.87/(x1-x0),(height-65)*.92/(y1-y0))/dist;
    const proj=new DOMMatrix().scaleSelf(2*scale*radius/width,2*scale*radius/height,-.8);
    const light=new DOMMatrix().scaleSelf(1,1,-1).rotateSelf(43,0,0).rotateSelf(0,38.66,0);
    for(const item of [...solid,...glass]) item.mv=center.multiply(item.mv);
    ground.mv=center.multiply(rotation).translateSelf((left+right)/2,minY-.15,(back+front)/2)
      .scaleSelf((right-left)*.85,1,Math.max((front-back)*.92,(right-left)*.18));
    if(pitch>0) glass.push(ground);
    gl.bindFramebuffer(gl.FRAMEBUFFER,target);
    gl.viewport(0,0,2048,2048);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(shadow.p);
    for(const item of solid) {
      matrix(shadow.mvp,light.multiply(item.mv));
      draw(item);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(studio.p);
    matrix(studio.projection,proj);
    matrix(studio.lightVP,light);
    gl.uniform1f(studio.dark,root.dataset.theme==='dark'?1:0);
    function shade(item,view=item.mv) {
      const {color,metal=.4,rough=.4,emissive=0,opacity=1}=item.material;
      matrix(studio.modelView,view);
      gl.uniform3fv(studio.color,color);
      gl.uniform4f(studio.material,metal,rough,emissive,item.alpha??opacity);
      gl.uniform1f(studio.highlight,item.highlight);
      draw(item);
    }
    solid.forEach(item=>shade(item));
    function translucent(items) {
      if(!items.length) return;
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      items.sort((a,b)=>a.mv.m43-b.mv.m43).forEach(item=>shade(item));
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    }
    translucent(glass);
    // 同一组实体和阴影从动作点局部放大，避免刀尖被标注圆点盖住。
    const detail=model.detail;
    if(detail && !explode && width>630 && dist>=.6) {
      const n=Math.round(Math.min(width*(detail.compact ? .19 : .23),height*.46)*dpr), pad=Math.round(15*dpr);
      const y=Math.round((h-n)/2);
      const focus=center.multiply(rotation).transformPoint({x:detail.point[0],y:detail.point[1],z:detail.point[2]});
      const zoom=2*radius/detail.size;
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(pad-2,y-2,n+4,n+4);
      gl.clearColor(root.dataset.theme==='dark'?.38:.18,root.dataset.theme==='dark'?.44:.31,root.dataset.theme==='dark'?.52:.48,1);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.scissor(pad,y,n,n);
      gl.viewport(pad,y,n,n);
      const bg=root.dataset.theme==='dark' ? .14 : .94;
      gl.clearColor(bg,bg,bg,1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.clearColor(0,0,0,0);
      // 局部视角随焊缝转动，光照仍使用整机的阴影贴图。
      const local=new DOMMatrix().translateSelf(-focus.x,-focus.y,detail.view?-focus.z:0);
      const inset=detail.view?new DOMMatrix().rotateSelf(detail.view[1],0,0).rotateSelf(0,detail.view[0],0)
        .multiplySelf(rotation.inverse()).multiplySelf(local):null;
      if(inset) matrix(studio.lightVP,light.multiply(inset.inverse()));
      const closeup=new DOMMatrix().scaleSelf(zoom,zoom,-.8);
      matrix(studio.projection,inset?closeup:closeup.multiply(local));
      const transparent=[];
      for(const g of model.groups) if(g.visible && !g.skipDetail && detail.parts.includes(g.part)) {
        for(const item of g.items) {
          const mv=inset?inset.multiply(item.mv):item.mv;
          if((item.alpha??item.material.opacity??1)===1) shade(item,mv);
          else if(detail.glass || item.alpha!=null) transparent.push({...item,mv});
        }
      }
      translucent(transparent);
      gl.disable(gl.SCISSOR_TEST);
      gl.viewport(0,0,w,h);
    }
    projection=proj;
    annotate(proj.multiply(center).multiply(rotation),width,height);
    if(!still && (moving || explode!==goal || camera)) request();
  }
  function setCamera(a,b,d=1) {
    camera=a==null ? null : [a%360,clamp(b,-78,78),clamp(d,minDist,maxDist)];
    request();
  }
  function setView(view) {
    const [a,b]=({iso,front:[0,0],top:[0,78]})[view]||iso;
    setCamera(a,b,1);
  }
  function zoom(factor) { camera=null; options.onOrbit?.(); dist=clamp(dist*factor,minDist,maxDist); request(); }
  listen(canvas,'pointerleave',()=>setHover(null));
  listen(canvas,'pointerdown',e=>{
    setHover(null);
    if(e.button!==0 || drag) return;
    canvas.setPointerCapture(e.pointerId);
    down=drag=e;
  });
  listen(canvas,'click',pick);
  listen(canvas,'pointermove',e=>{
    if(!drag && state.process===false && e.timeStamp-lastHover>=50) {
      lastHover=e.timeStamp;
      setHover(hitPart(e)??null);
    }
    if(drag?.pointerId!==e.pointerId) return;
    camera=null;
    yaw=(yaw+(e.clientX-drag.clientX)*.48)%360;
    pitch=clamp(pitch+(e.clientY-drag.clientY)*.48,-78,78);
    drag=e;
    options.onOrbit?.();
    request();
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture'])
    listen(canvas,event,e=>{if(drag?.pointerId===e.pointerId) drag=null;});
  listen(canvas,'wheel',e=>{
    e.preventDefault();
    zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?16:1),-160,160)*.0018));
  },{passive:false});
  resize=new ResizeObserver(request);
  resize.observe(canvas);
  theme=new MutationObserver(request);
  theme.observe(root,{attributes:true,attributeFilter:['data-theme','data-motion']});
  return {destroy,setView,setCamera,zoom,setXray(on){xray=!!on; request();},setExplode(value){goal=clamp(value,0,1); request();},update(next){if(next.process) setHover(null); state=next; request();}};
}
