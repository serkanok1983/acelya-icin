// Küçük öğretim veri kümeleri. Her model, çizime ve tabloya aynı sayıları verir.
(() => {
  "use strict";
  const sum = a => a.reduce((s, v) => s + v, 0);
  const mean = a => sum(a) / a.length;
  function median(sorted) {
    const m = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[m] : (sorted[m - 1] + sorted[m]) / 2;
  }
  const sequence = a => a.map((v, i) => [String(i + 1), v]);
  const state = (rows, result) => ({ rows, result });
  const models = {
    spread(x) {
      const a = [-2, -1, 0, 1, 2].map(d => 12 + d * x);
      return state(sequence(a), Math.sqrt(mean(a.map(v => (v - 12) ** 2))));
    },
    ecdf(x) {
      const a = [2, 4, 4, 7, 9, 10];
      return state(a.map((v, i) => [String(i + 1), v]), 100 * a.filter(v => v <= x).length / a.length);
    },
    bins(x) {
      const a = [10, 11, 11, 12, 14, 15, 15, 17, 18, 19];
      const rows = Array.from({length: 3}, (_, i) => {
        const low = x + 5 * i;
        return [low + '–<' + (low + 5), a.filter(v => v >= low && v < low + 5).length];
      });
      return state(rows, Math.max(...rows.map(r => r[1])));
    },
    quartile(x) {
      return state([['En küçük', 3], ['Q1', 5.5], ['Ortanca', 9], ['Q3', 12.5], ['En büyük', x]], (x - 12.5) / 7);
    },
    mad(x) {
      const a = [7, 8, 9, 10, x];
      const deviations = a.map(v => Math.abs(v - 9));
      return state(sequence(deviations), median([...deviations].sort((a, b) => a - b)));
    },
    trim(x) {
      const a = [4, 5, 6, 7, 8, 9, 10, 11, 12, x];
      return state([['Tüm değerler', mean(a)], ['İki uç çıkarılmış', mean(a.slice(1, -1))]], mean(a) - mean(a.slice(1, -1)));
    },
    harmonic(x) {
      const t = [12 / 12, 12 / x];
      return state([['Gidiş', 60 * t[0]], ['Dönüş', 60 * t[1]]], 24 / sum(t));
    },
    geometric(x) {
      const end = 100 * 1.25 * (1 + x / 100);
      return state([['Başlangıç', 100], ['İlk dönem', 125], ['İkinci dönem', end]], 100 * (Math.sqrt(end / 100) - 1));
    },
    standard(x) {
      const z = (x - 60) / 10;
      return state([['Birinci grup', z], ['İkinci grup', (x - 70) / 5]], z);
    },
    simpson(x) {
      const A = (x * .9 + (100 - x) * .4);
      return state([['A · birleşik', A], ['B · birleşik', 70], ['A · kolay', 90], ['B · kolay', 80], ['A · zor', 40], ['B · zor', 30]], A - 70);
    },
    fpc(x) {
      const se = 10 / Math.sqrt(x);
      return state([['Yerine koyarak', se], ['Yerine koymadan', se * Math.sqrt((100 - x) / 99)]], se * Math.sqrt((100 - x) / 99));
    },
    cluster(x) {
      const effect = 1 + 4 * x;
      return state([['Gözlem sayısı', 100], ['Eşdeğer bağımsız sayı', 100 / effect]], effect);
    },
    nonresponse(x) {
      const raw = (40 * 10 + x * 20) / (40 + x);
      return state([['Yanıtların ortalaması', raw], ['Grup payları eşit', 15]], raw - 15);
    },
    inclusion(x) {
      const contributions = [4 / .5, 6 / .5, 8 / x];
      return state(contributions.map((v, i) => ['Kayıt ' + (i + 1), v]), sum(contributions));
    },
    pairing(x) {
      const after = [12, 17, 22, 27];
      const before = [10, 15, 20, 25];
      const diffs = before.map((v, i) => after[(i + x) % 4] - v);
      return state(sequence(diffs), Math.max(...diffs) - Math.min(...diffs));
    },
    bootstrap(x) {
      const data = [0, 3, x], freq = new Map();
      for (const a of data) for (const b of data) for (const c of data) {
        const k = a + b + c; freq.set(k, (freq.get(k) || 0) + 1);
      }
      const rows = [...freq].sort((a,b) => a[0]-b[0]).map(([k,n])=>[String(k/3), n]);
      const center = mean(data);
      return state(rows, Math.sqrt(sum([...freq].map(([k,n])=>n*(k/3-center)**2))/27));
    },
    permute(x) {
      const a = [1, 2, 3, x];
      const threshold = Math.abs((1 + 2 - 3 - x) / 2);
      const rows = [];
      for (let i = 0; i < 3; i++) for (let j = i+1; j<4; j++) {
        const delta = a[i]+a[j]-sum(a)/2;
        rows.push([[i+1,j+1].join(' ve '), delta]);
      }
      return state(rows, 100*rows.filter(([,v])=>Math.abs(v)>=threshold).length/rows.length);
    },
    jackknife(x) {
      const a = [4, 6, 8, x];
      const m = a.map(v=>(sum(a)-v)/3);
      return state(sequence(m), Math.sqrt(3/4*sum(m.map(v=>(v-mean(m))**2))));
    },
    bounds(x) {
      const knownYes = 36, total = 100;
      return state([['Alt sınır', knownYes], ['Üst sınır', knownYes+x]], 100*x/total);
    },
    agreement(x) {
      const differences = [-2, -1, 0, 1, 2].map(d=>d+x);
      return state(sequence(differences), mean(differences));
    },
    quantize(x) {
      const readings = [10.12, 10.24, 10.37, 10.48].map(v => Math.round(v/x)*x);
      return state(sequence(readings), x/Math.sqrt(12));
    },
    calibration(x) {
      const reference = [0, 25, 50, 75, 100], raw = reference.map(v=>2+1.04*v);
      const rows=reference.map((v,i)=>[v+' °C referans',raw[i]]);
      rows.push(['Örneğin göstergesi',x]);
      return state(rows, (x-2)/1.04);
    },
    stability(x) {
      return state([['Başlangıç', 1], ['Ölçüm anı', 1+x*.02], ['Bitiş', 3]], 50-(1+x*.02));
    },
    parallax(x) {
      return state([['Dik bakış', 0], ['Seçili bakış', 5*Math.tan(x*Math.PI/180)]],5*Math.tan(x*Math.PI/180));
    },
    covariance(x) {
      return state([['Toplam',Math.sqrt(2+2*x)],['Fark',Math.sqrt(2-2*x)]], Math.sqrt(2-2*x));
    },
    hysteresis(x) {
      const gap = x*(100-x)/1000;
      return state([['Artan yük',x-gap/2],['Azalan yük',x+gap/2]],gap);
    },
    timing(x) {
      return state([['Tek çevrim',.2],['Çevrim başına',.2/x]], .2/x);
    },
    balance(x) {
      return state([['Sol kolda', 100*x], ['Sağ kolda', 100/x]], Math.sqrt((100*x)*(100/x)));
    },
    gate(x) {
      const a = 12.4*x, lo=Math.floor(a), hi=Math.ceil(a);
      return state([['Alt sayım',lo/x],['Üst sayım',hi/x]],1/x);
    },
    roundoff(x) {
      const a=Array.from({length:5},()=>x);
      const round=v=>Math.round((v+1e-10)*10)/10;
      const early=sum(a.map(round)), end=round(sum(a));
      return state([['Önce yuvarla',early],['Sonda yuvarla',end]], early-end);
    },
    profile(x) {
      const elevations=[100,120,140,120,100];
      const distances=[0,100,200,300,400].map(v=>v*x);
      return state(elevations.map((z,i)=>[distances[i]+' m',z]), 100*40/(200*x));
    },
    slope(x) {
      return state([['Batı ucu',150],['Doğu ucu',150+x]], Math.atan(x/100)*180/Math.PI);
    },
    scalebar(x) {
      return state([['Basılı çubuk',4*x],['Basılı güzergâh',7*x]],7*x/(4*x)*2);
    },
    bearing(x) {
      const bearing=(Math.atan2(x,100)*180/Math.PI+360)%360;
      return state([['Doğu bileşeni',x],['Kuzey bileşeni',100]],bearing);
    },
    isoline(x) {
      return state([['Batı ucu',80],['Seçilen seviye',x],['Doğu ucu',120]],200*(x-80)/40);
    },
    raster(x) {
      const wet=Array.from({length:4},(_,i)=>Math.max(0,Math.min(1,(x-i*10)/10)));
      return state(wet.map((v,i)=>['Hücre '+(i+1),100*v]),wet.filter(v=>v>=.5).length*100);
    },
    affine(x) {
      const east=500+2*x+.5*20;
      return state([['Doğuya katkı',2*x],['Satırdan katkı',10]],east);
    },
    mercator(x) {
      const k=1/Math.cos(x*Math.PI/180);
      return state([['Doğrusal ölçek',k],['Alan ölçeği',k*k]],k*k);
    },
    traverse(x) {
      const e=3,n=x;
      return state([['Doğu kapanmazlığı',e],['Kuzey kapanmazlığı',n]],Math.hypot(e,n));
    },
    exaggeration(x) {
      return state([['Gerçek eğim',10],['Çizimdeki eğim',10*x]],Math.atan(.1*x)*180/Math.PI);
    },
  };
  window.AcelyaOlcumModelleri = models;
})();
