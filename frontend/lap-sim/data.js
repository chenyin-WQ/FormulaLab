const lapSim = (() => {
  const fields = [
    ['m','整车含车手质量 m','kg',200,360,1,-1,'减重'],
    ['P','有效轮端功率 P','kW',35,95,1,1,'功率'],
    ['ClA','下压力面积 −ClA','m²',0,4.5,.1,1,'下压力'],
    ['CdA','风阻面积 CdA','m²',.6,1.8,.01,-1,'减阻'],
    ['mu','轮胎等效附着 μ','',1.1,1.8,.01,1,'附着']
  ];
  const presets = {
    均衡入门:{m:280,P:62,ClA:1.8,CdA:1.1,mu:1.45},
    轻量化极客:{m:215,P:55,ClA:.6,CdA:.8,mu:1.5},
    大下压力电车:{m:310,P:85,ClA:4,CdA:1.55,mu:1.6}
  };
  const events = [
    ['75 m 直线加速','s',75,3.3],
    ['八字绕环 Skidpad','s',75,4.4],
    ['单圈竞速 Autocross','s',100,42],
    ['22 km 耐久 Endurance','min',325,15.5]
  ];

  function run({m,P,ClA,CdA,mu}) {
    const lift = .6125 * ClA / m;
    const drag = .6125 * CdA / m;
    const power = P * 1000 / m;
    const grip = v => mu * (9.81 + lift * v * v);
    const corner = r => Math.sqrt(mu * 9.81 / (1/r - mu * lift));

    // Integrate v² over 0.5 m steps. Intersect acceleration and braking envelopes.
    function straight(length,start,end) {
      const speed = [start];
      const n = length * 2;
      for (let i=0;i<n;i++) {
        const v = speed[i];
        const a = Math.min(grip(v), power / Math.max(v,.01)) - drag*v*v;
        speed.push(Math.sqrt(v*v + a));
      }
      if (end !== undefined) {
        speed[n] = Math.min(speed[n],end);
        for (let i=n-1;i>=0;i--) {
          const v = speed[i+1];
          speed[i] = Math.min(speed[i],Math.sqrt(v*v + grip(v) + drag*v*v));
        }
      }
      let t = 0;
      for (let i=1;i<=n;i++) t += 1 / (speed[i-1] + speed[i]);
      return t;
    }
    // Ten 40 m arcs and 600 m of straights per flying lap.
    const radii = [12,24,16,30,14,18,26,10,20,15];
    const speeds = radii.map(corner);
    const lap = speeds.reduce((t,v,i) => t + 40/v +
      straight(i%2 ? 80 : 40,v,speeds[(i+1)%10]),0);
    const times = [straight(75,0),2*Math.PI*9.125/corner(9.125),lap,lap*22/60];
    const scores = times.map((t,i) => {
      const [, ,cap,ref] = events[i];
      return cap * Math.min(1,Math.max(0,3*ref/t - 2));
    });
    return {times,scores,total:scores.reduce((a,b) => a+b,0)};
  }

  function compare(params,base) {
    const current = run(params);
    const baseline = run(base);
    const sensitivity = fields.map(([key,,,,,,direction,label]) => {
      const value = params[key] * (1 + direction*.1);
      const reverse = params[key] * (1 - direction*.1);
      return {key,label,value,delta:run({...params,[key]:value}).total-current.total,
        reverseDelta:run({...params,[key]:reverse}).total-current.total};
    }).sort((a,b) => b.delta-a.delta);
    return {current,baseline,delta:current.total-baseline.total,sensitivity};
  }
  return {fields,presets,events,compare};
})();
