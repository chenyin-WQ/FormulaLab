const scoringSim = (() => {
  function scenario(group) {
    const av = group === 'FSAC';
    function race(name, cap, floor, ratio, fastest, raw, low, high, step, power = 1) {
      return {name, cap, floor, ratio, fastest, raw, low, high, step, power, cones:0, penalty:2};
    }
    return {
      group, staticCap:av ? 300 : 325, staticScore:av ? 240 : 260,
      races:[
        race('直线加速', av ? 100 : 75, av ? 5 : 3.5, 1.5, 4, 4.48, 2, 12, .01),
        race('8 字绕环', av ? 150 : 50, av ? 7.5 : 2.5, av ? 1.5 : 1.25, 5, 5.4, 3, 14, .01, 2),
        race('高速避障', av ? 125 : 150, av ? 5 : 7.5, 1.45, 50, 56, 30, 120, .1),
        av ? race('高速循迹', 325, 70, 1.5, 400, 460, 120, 1200, 1)
           : race('耐久测试', 300, 50, 1.5, 1500, 1650, 900, 3600, 1)
      ],
      ...(av ? {speed:4, lapPoints:50} : {energy:{
        quickest:1500, tMin:1500, minimum:group === 'FSEC' ? 3.8 : 12,
        ...(group === 'FSEC' ? {drive:5, regen:.8} : {fuel:15, kFuel:1, eMin:.3}),
        eMax:1, measured:true
      }})
    };
  }

  function points(r, time) {
    const fraction = ((r.fastest * r.ratio / time) ** r.power - 1) / (r.ratio ** r.power - 1);
    return r.floor + (r.cap - r.floor) * Math.max(0, Math.min(1, fraction));
  }

  function efficiency(e, raw) {
    const ev = e.drive !== undefined;
    const used = ev ? e.drive - .9 * e.regen : e.fuel;
    const result = (score, note, factor = null) => ({score, note, factor, used});
    if (!e.measured) return result(0, '无法测量，效率为零');
    if (raw > e.quickest * 1.333) return result(0, '未修正用时超过 1.333 倍');
    if (!ev && used > 26) return result(0, '油耗超过 26 L/100 km');
    const base = ev ? .1 : e.eMin;
    if (used <= 0 || base === e.eMax) return result(null, '净消耗非正或分母为零，须赛方确认');
    if (base > e.eMax) return result(null, '请核对效率因子上下限');
    const factor = ev ? Math.max(.1, e.tMin / raw * (e.minimum / used) ** 2)
                      : e.tMin * e.minimum / (raw * used * e.kFuel);
    const score = 100 * (base / factor - 1) / (base / e.eMax - 1);
    return result(Math.max(0, Math.min(100, score)),
      factor < base || factor > e.eMax ? '超出参考范围，按 0–100 分限幅' : '通过效率门槛', factor);
  }

  function calculate(s) {
    const events = s.races.map(r => {
      const time = r.raw + r.penalty * r.cones;
      const stopped = r.name === '高速循迹' && s.speed < 1.5;
      return {name:r.name, cap:r.cap, time, limit:r.fastest * r.ratio, stopped,
        score:stopped ? s.lapPoints * s.speed / 1.5 : points(r, time)};
    });
    if (s.energy) events.push({name:'效率', cap:100, ...efficiency(s.energy, s.races[3].raw)});
    const dynamic = events.some(item => item.score === null) ? null :
      events.reduce((sum, item) => sum + item.score, 0);
    return {events, dynamic, total:dynamic === null ? null : s.staticScore + dynamic};
  }
  return {scenario, points, calculate};
})();
