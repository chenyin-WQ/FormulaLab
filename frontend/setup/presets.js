const setupSteps = ['01 离地高与 Rake 姿态','02 前后外倾角窗口','03 前后束角稳定性','04 左右对称偏差','05 定位调校签核'];
const setupPresets = {
 autoxGrip:{
  name:'高速避障高响应设定（AutoX）',
  sub:'前 −2.2° 外倾 · 前微发散 −0.2° · 前倾 1.1°',
  defaults:{wheelbaseMm:1550,rhFrontMm:42,rhRearMm:52,camFL:-2.2,camFR:-2.1,camRL:-1.6,camRR:-1.5,
   toeFL:-0.15,toeFR:-0.15,toeRL:0.15,toeRR:0.15,tireTempDeltaC:8}
 },
 enduranceStable:{
  name:'22 km 耐久稳态设定（Endurance）',
  sub:'前 −1.8° 外倾 · 后内收 +0.2° · 低磨耗',
  defaults:{wheelbaseMm:1560,rhFrontMm:46,rhRearMm:54,camFL:-1.8,camFR:-1.8,camRL:-1.4,camRR:-1.4,
   toeFL:-0.05,toeFR:-0.05,toeRL:0.2,toeRR:0.2,tireTempDeltaC:5}
 }
};
