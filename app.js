/* Product Analytics Dashboard — Prototype */
var DAYS_30 = Array.from({length:30},function(_,i){
  var d=new Date(); d.setDate(d.getDate()-29+i);
  return d.toLocaleDateString('ru',{day:'numeric',month:'short'});
});
function randArr(b,v,n){n=n||30;return Array.from({length:n},function(){return Math.round(b+((Math.random()-0.4)*v));});}
var DATA = {
  alpha:{dau:randArr(12400,1200),mau:89200,revenue:142500,arpu:22,retention:[100,42,38,35,31,28,25],
    funnel:{steps:['Визит','Регистрация','Активация','Покупка','Повтор'],vals:[100,35,22,8,3.2]},cac:12,churn:5,margin:68,
    releases:[
      {day:5,  key:'ALPHA-342',  name:'Новый онбординг',         type:'feature'},
      {day:12, key:'ALPHA-389',  name:'Пуш-уведомления',         type:'feature'},
      {day:18, key:'ALPHA-401',  name:'Исправлен баг оплаты',    type:'bugfix'},
      {day:24, key:'ALPHA-415',  name:'Редизайн профиля',        type:'feature'}
    ]},
  beta:{dau:randArr(8100,900),mau:61400,revenue:98700,arpu:18,retention:[100,38,33,29,25,22,19],
    funnel:{steps:['Визит','Регистрация','Активация','Покупка','Повтор'],vals:[100,28,16,5,1.8]},cac:15,churn:7,margin:62,
    releases:[
      {day:3,  key:'BETA-128',   name:'Быстрая регистрация',     type:'feature'},
      {day:10, key:'BETA-145',   name:'Интеграция с Telegram',   type:'feature'},
      {day:20, key:'BETA-162',   name:'Оптимизация загрузки',    type:'improvement'},
      {day:27, key:'BETA-170',   name:'Программа лояльности',    type:'feature'}
    ]},
  gamma:{dau:randArr(15800,1800),mau:112000,revenue:210300,arpu:28,retention:[100,48,44,40,37,34,31],
    funnel:{steps:['Визит','Регистрация','Активация','Покупка','Повтор'],vals:[100,40,28,12,5.1]},cac:10,churn:4,margin:72,
    releases:[
      {day:4,  key:'GAMMA-501',  name:'AI-рекомендации',         type:'feature'},
      {day:9,  key:'GAMMA-518',  name:'Мобильное приложение v2', type:'feature'},
      {day:15, key:'GAMMA-530',  name:'Исправлен поиск',         type:'bugfix'},
      {day:22, key:'GAMMA-542',  name:'Подписки и тарифы',       type:'feature'},
      {day:28, key:'GAMMA-558',  name:'Аналитика для клиентов',  type:'feature'}
    ]}
};
var METRICS_CATALOG = [
  {name:'Активных сегодня',desc:'Сколько людей заходили сегодня',cat:'Вовлечённость',val:'12 450',chg:'+3.2%',up:true},
  {name:'Активных за неделю',desc:'Уникальные пользователи за 7 дней',cat:'Вовлечённость',val:'34 200',chg:'+2.1%',up:true},
  {name:'Активных за месяц',desc:'Уникальные пользователи за 30 дней',cat:'Вовлечённость',val:'89 200',chg:'+1.8%',up:true},
  {name:'Время в продукте',desc:'Сколько минут в среднем проводят за сессию',cat:'Вовлечённость',val:'4м 32с',chg:'+5.4%',up:true},
  {name:'Вернулись на 2-й день',desc:'Доля тех, кто пришёл снова на следующий день',cat:'Возвраты',val:'42%',chg:'-1.2%',up:false},
  {name:'Вернулись через неделю',desc:'Доля тех, кто вернулся через 7 дней',cat:'Возвраты',val:'28%',chg:'+0.5%',up:true},
  {name:'Выручка за месяц',desc:'Регулярный доход за последний месяц',cat:'Деньги',val:'$142 500',chg:'+5.1%',up:true},
  {name:'Средний чек',desc:'Сколько в среднем приносит один пользователь',cat:'Деньги',val:'$22',chg:'+2.3%',up:true},
  {name:'Ценность клиента',desc:'Сколько клиент принесёт за всё время',cat:'Деньги',val:'$298',chg:'+4.1%',up:true},
  {name:'Стоимость привлечения',desc:'Сколько стоит привлечь одного нового клиента',cat:'Экономика',val:'$12',chg:'-3.0%',up:true},
  {name:'Окупаемость привлечения',desc:'Во сколько раз клиент ценнее, чем стоит привлечь',cat:'Экономика',val:'24.8x',chg:'+7.2%',up:true},
  {name:'Уход пользователей',desc:'Доля ушедших за месяц',cat:'Возвраты',val:'5%',chg:'+0.3%',up:false},
  {name:'Конверсия в покупку',desc:'Из всех посетителей — сколько купили',cat:'Воронка',val:'8%',chg:'+1.1%',up:true},
  {name:'Активация',desc:'Из зарегистрированных — сколько начали пользоваться',cat:'Воронка',val:'62.8%',chg:'+2.4%',up:true}
];
var charts = {};
var currentTeam = 'alpha';
var titles = {dashboard:'Обзор',explorer:'Каталог метрик',modeling:'Экономика продукта',
  funnel:'Симулятор воронки',compare:'Сравнение команд',chat:'AI-помощник',feature:'Оценка фичи'};

document.getElementById('sideNav').addEventListener('click', function(e){
  var btn=e.target.closest('button'); if(!btn)return; showPage(btn.dataset.page,btn);
});
document.getElementById('teamSelector').addEventListener('change', function(e){
  currentTeam=['alpha','beta','gamma'][e.target.selectedIndex];
  var a=document.querySelector('#sideNav button.active'); if(a)showPage(a.dataset.page,a);
});

function showPage(page,btn){
  if(btn){document.querySelectorAll('#sideNav button').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');}
  else{document.querySelectorAll('#sideNav button').forEach(function(b){b.classList.toggle('active',b.dataset.page===page);});}
  document.getElementById('pageTitle').textContent=titles[page]||page;
  Object.values(charts).forEach(function(c){c.destroy();}); charts={};
  var el=document.getElementById('content');
  var r={dashboard:renderDashboard,explorer:renderExplorer,modeling:renderModeling,funnel:renderFunnel,compare:renderCompare,chat:renderChat,feature:renderFeature};
  (r[page]||r.dashboard)(el);
}

function releaseAnnotations(releases){
  if(!releases||!releases.length)return {};
  var anns={};
  releases.forEach(function(r,i){
    var col=r.type==='bugfix'?'#D84D4D':r.type==='improvement'?'#3F9180':'#835DE1';
    anns['rel'+i]={type:'line',xMin:r.day-1,xMax:r.day-1,
      borderColor:col,borderWidth:1.5,borderDash:[4,3],
      label:{display:true,content:r.name,position:'start',backgroundColor:col,color:'#fff',
        font:{size:9,weight:'600'},padding:{x:5,y:2},borderRadius:4,yAdjust:-4-((i%3)*16)}};
  });
  return anns;
}

function chartOpts(releases){
  var opts={responsive:true,maintainAspectRatio:false,
    scales:{x:{grid:{display:false},ticks:{font:{size:10},maxTicksLimit:10}},y:{grid:{color:'#EEEEEE'},ticks:{font:{size:10}}}},
    plugins:{legend:{labels:{font:{size:11}}}}};
  if(releases&&releases.length){
    opts.plugins.annotation={annotations:releaseAnnotations(releases)};
  }
  return opts;
}

function kpiCard(label,value,change,inverse){
  var up=inverse?(parseFloat(change)<0):(parseFloat(change)>=0);
  var ar=parseFloat(change)>=0?'↑':'↓';
  return '<div class="kpi-card"><div class="label">'+label+'</div><div class="value">'+value+'</div><div class="change '+(up?'up':'down')+'">'+ar+' '+Math.abs(parseFloat(change))+'%</div></div>';
}

function rc(l,v,c){return '<div class="result-card '+c+'"><div class="rlabel">'+l+'</div><div class="rvalue">'+v+'</div></div>';}

function renderFunnelVis(id,f){
  var el=document.getElementById(id),h='';
  for(var i=0;i<f.steps.length;i++){
    var hh=f.vals[i]/100*140;
    h+='<div class="funnel-step"><div class="funnel-pct">'+f.vals[i]+'%</div><div class="funnel-bar" style="height:'+hh+'px;opacity:'+(1-i*0.15)+'"></div><div class="funnel-label">'+f.steps[i]+'</div></div>';
    if(i<f.steps.length-1)h+='<div style="align-self:center;color:#949494;margin-bottom:30px">→</div>';
  }
  el.innerHTML=h;
}

function slider(id,label,val,min,max,step){
  return '<div class="param-group"><label>'+label+' <span>'+val+'</span></label><input type="range" id="'+id+'" value="'+val+'" min="'+min+'" max="'+max+'" step="'+step+'"></div>';
}


function renderDashboard(el){
  var t=DATA[currentTeam],dl=t.dau[t.dau.length-1],dp=t.dau[t.dau.length-8],dc=((dl-dp)/dp*100).toFixed(1);
  el.innerHTML='<div class="kpi-row">'+kpiCard('Активных сегодня',dl.toLocaleString('ru'),dc)+kpiCard('Активных за месяц',t.mau.toLocaleString('ru'),'+1.8')+kpiCard('Выручка','$'+t.revenue.toLocaleString('en'),'+5.1')+kpiCard('Средний чек','$'+t.arpu,'+2.3')+kpiCard('Уходят',t.churn+'%','+0.3',true)+'</div>'+
    '<div class="chart-grid"><div class="chart-widget"><h3>Активные пользователи за месяц</h3><canvas id="cDAU"></canvas><div class="release-legend" id="relLegend"></div></div>'+
    '<div class="chart-widget"><h3>Возвращаемость по дням</h3><canvas id="cRet"></canvas></div>'+
    '<div class="chart-widget chart-full"><h3>Путь пользователя: от визита до повторной покупки</h3><div class="funnel-vis" id="funnelVis"></div></div>'+
    '<div class="chart-widget"><h3>Динамика выручки</h3><canvas id="cRev"></canvas></div>'+
    '<div class="chart-widget"><h3>Новые пользователи</h3><canvas id="cNew"></canvas></div></div>';
  charts.dau=new Chart(document.getElementById('cDAU'),{type:'line',data:{labels:DAYS_30,datasets:[{label:'Активных',data:t.dau,borderColor:'#835DE1',backgroundColor:'rgba(131,93,225,.08)',fill:true,tension:.3,pointRadius:1}]},options:chartOpts(t.releases)});
  var rl=document.getElementById('relLegend');
  if(rl&&t.releases){
    var lh='<div class="release-legend-title">Релизы на графике:</div>';
    t.releases.forEach(function(r){
      var col=r.type==='bugfix'?'#D84D4D':r.type==='improvement'?'#3F9180':'#835DE1';
      var typeLabel=r.type==='bugfix'?'Баг-фикс':r.type==='improvement'?'Улучшение':'Фича';
      lh+='<div class="release-legend-item"><span class="release-dot" style="background:'+col+'"></span><span class="release-key">'+r.key+'</span>'+r.name+' <span class="release-type">('+typeLabel+')</span></div>';
    });
    rl.innerHTML=lh;
  }
  charts.ret=new Chart(document.getElementById('cRet'),{type:'bar',data:{labels:['Старт','День 1','День 7','День 14','День 21','День 28','День 35'],datasets:[{label:'Вернулись (%)',data:t.retention,backgroundColor:t.retention.map(function(v){return v>30?'#835DE1':v>20?'#A57BEC':'#D84D4D';}),borderRadius:4}]},options:Object.assign({},chartOpts(),{plugins:{legend:{display:false}}})});
  renderFunnelVis('funnelVis',t.funnel);
  charts.rev=new Chart(document.getElementById('cRev'),{type:'line',data:{labels:DAYS_30,datasets:[{label:'Выручка/день',data:randArr(t.revenue/30,t.revenue/30*0.1),borderColor:'#3F9180',backgroundColor:'rgba(63,145,128,.08)',fill:true,tension:.3,pointRadius:1}]},options:chartOpts(t.releases)});
  charts.newu=new Chart(document.getElementById('cNew'),{type:'bar',data:{labels:DAYS_30,datasets:[{label:'Новых',data:randArr(420,80),backgroundColor:'#A57BEC',borderRadius:3}]},options:Object.assign({},chartOpts(),{plugins:{legend:{display:false}}})});
}

function renderExplorer(el){
  var cats=[];METRICS_CATALOG.forEach(function(m){if(cats.indexOf(m.cat)===-1)cats.push(m.cat);});
  var btns=cats.map(function(c){return '<button class="mi-tag" style="cursor:pointer;padding:4px 10px;font-size:12px" onclick="filterMetrics(\''+c+'\')">'+c+'</button>';}).join('');
  el.innerHTML='<div style="margin-bottom:14px;display:flex;gap:8px;flex-wrap:wrap"><input type="text" placeholder="Поиск метрики..." id="metricSearch" style="padding:6px 12px;border:1px solid #E1E1E1;border-radius:8px;font-size:13px;width:260px">'+btns+'<button class="mi-tag" style="cursor:pointer;padding:4px 10px;font-size:12px;background:#191919;color:#fff" onclick="filterMetrics(\'\')">Все</button></div><div class="metric-list" id="metricList"></div>';
  renderMetricList('');
  document.getElementById('metricSearch').addEventListener('input',function(e){renderMetricList(e.target.value);});
}

function filterMetrics(cat){renderMetricList('',cat);}

function renderMetricList(q,cat){
  var list=document.getElementById('metricList');if(!list)return;cat=cat||'';var h='';
  METRICS_CATALOG.forEach(function(m){
    if((!q||m.name.toLowerCase().indexOf(q.toLowerCase())!==-1||m.desc.toLowerCase().indexOf(q.toLowerCase())!==-1)&&(!cat||m.cat===cat)){
      h+='<div class="metric-item"><div><span class="mi-tag">'+m.cat+'</span></div><div class="mi-name">'+m.name+'</div><div class="mi-desc">'+m.desc+'</div><div class="mi-val">'+m.val+' <span class="mi-change '+(m.up?'up':'down')+'">'+m.chg+'</span></div></div>';
    }
  });
  list.innerHTML=h;
}


function renderModeling(el){
  var t=DATA[currentTeam];
  el.innerHTML='<div class="model-layout"><div class="panel"><div class="section-title">Настройки</div>'+slider('mARPU','Средний чек ($)',t.arpu,5,60,1)+slider('mCAC','Стоимость привлечения ($)',t.cac,3,50,1)+slider('mChurn','Уходят за месяц (%)',t.churn,1,20,0.5)+slider('mMargin','Маржа (%)',t.margin,30,90,1)+slider('mFixed','Постоянные расходы ($K/мес)',50,10,200,5)+'<div style="margin-top:12px;font-size:11px;color:#949494">Двигай ползунки — результат пересчитывается сразу</div></div><div class="panel"><div class="section-title">Результат</div><div id="modelVerdict"></div><div class="result-cards" id="modelCards"></div><div class="chart-widget" style="border:none;padding:0"><h3>Как меняется окупаемость при разном уровне ухода</h3><canvas id="cSens" style="max-height:220px"></canvas></div><div class="chart-widget" style="border:none;padding:0;margin-top:16px"><h3>Когда окупится привлечение клиента</h3><canvas id="cPay" style="max-height:180px"></canvas></div></div></div>';
  document.querySelectorAll('.model-layout input[type=range]').forEach(function(inp){
    inp.addEventListener('input',function(){inp.closest('.param-group').querySelector('span').textContent=inp.value;recalcModel();});
  });
  recalcModel();
}

function recalcModel(){
  var gv=function(id){return parseFloat(document.getElementById(id).value);};
  var arpu=gv('mARPU'),cac=gv('mCAC'),churn=gv('mChurn')/100,margin=gv('mMargin')/100,fk=gv('mFixed')*1000;
  var ltv=arpu*margin/churn,ratio=ltv/cac,payback=cac/(arpu*margin),be=Math.ceil(fk/(arpu*margin-cac*churn));
  var cls=ratio>=3?'good':ratio>=1.5?'warn':'bad';
  var msg={good:'✅ Отлично! Привлечение клиентов окупается с запасом',warn:'⚠️ На грани — стоит снизить расходы на привлечение',bad:'🚨 Не окупается — нужно менять подход'};
  document.getElementById('modelVerdict').innerHTML='<div class="verdict '+cls+'">'+msg[cls]+' (в '+ratio.toFixed(1)+' раз)</div>';
  document.getElementById('modelCards').innerHTML=rc('Ценность клиента','$'+ltv.toFixed(0),cls)+rc('Окупаемость привлечения','в '+ratio.toFixed(1)+' раз',cls)+rc('Когда вернётся',payback.toFixed(1)+' мес',payback<6?'good':payback<12?'warn':'bad')+rc('Безубыточность',be>0?be+' клиентов':'∞',be>0&&be<10000?'good':'warn');
  if(charts.sens)charts.sens.destroy();
  var cr=[2,3,4,5,6,7,8,10,12,15],lc=cr.map(function(c){return arpu*margin/(c/100)/cac;});
  charts.sens=new Chart(document.getElementById('cSens'),{type:'line',data:{labels:cr.map(function(c){return c+'%';}),datasets:[{label:'Окупаемость',data:lc,borderColor:'#835DE1',tension:.3,pointRadius:3},{label:'Минимум для здоровья (3x)',data:cr.map(function(){return 3;}),borderColor:'#D84D4D',borderDash:[5,5],pointRadius:0}]},options:chartOpts()});
  if(charts.payb)charts.payb.destroy();
  var mo=Array.from({length:18},function(_,i){return i+1;}),cv=mo.map(function(m){return m*arpu*margin;});
  charts.payb=new Chart(document.getElementById('cPay'),{type:'bar',data:{labels:mo.map(function(m){return 'Мес '+m;}),datasets:[{data:cv,backgroundColor:cv.map(function(v){return v>=cac?'#3F9180':'#A57BEC';}),borderRadius:3}]},options:Object.assign({},chartOpts(),{plugins:{legend:{display:false}}})});
}


function renderFunnel(el){
  var t=DATA[currentTeam],steps=t.funnel.steps,bv=t.funnel.vals.slice(),sh='';
  for(var i=1;i<steps.length;i++){
    sh+='<div class="fs-step"><div class="step-name">'+steps[i-1]+' → '+steps[i]+'</div>';
    sh+='<div class="param-group"><label>Конверсия <span>'+bv[i]+'%</span></label>';
    sh+='<input type="range" class="fConv" data-idx="'+i+'" value="'+bv[i]+'" min="0.5" max="'+Math.min(bv[i]*3,100)+'" step="0.5"></div></div>';
  }
  el.innerHTML='<div class="funnel-sim-layout"><div class="panel"><div class="section-title">Настройки воронки</div><div class="param-group"><label>Посетителей в день <span>1000</span></label><input type="range" id="fTraffic" value="1000" min="100" max="10000" step="100"></div>'+sh+'<div style="font-size:11px;color:#949494;margin-top:8px">Меняй проценты — смотри, как это повлияет на деньги</div></div><div class="panel"><div class="section-title">Прогноз</div><div class="result-cards" id="funnelResults"></div><div class="chart-widget" style="border:none;padding:0"><h3>Сейчас и что будет если…</h3><canvas id="cFC" style="max-height:240px"></canvas></div><div class="chart-widget" style="border:none;padding:0;margin-top:16px"><h3>Как изменится выручка</h3><canvas id="cFR" style="max-height:180px"></canvas></div></div></div>';
  el.querySelectorAll('input[type=range]').forEach(function(inp){
    inp.addEventListener('input',function(){
      inp.closest('.param-group').querySelector('span').textContent=inp.value;
      recalcFunnel(bv);
    });
  });
  recalcFunnel(bv);
}

function recalcFunnel(bv){
  var tr=parseFloat(document.getElementById('fTraffic').value),nv=[100],t=DATA[currentTeam];
  document.querySelectorAll('.fConv').forEach(function(inp){nv.push(parseFloat(inp.value));});
  var bP=Math.round(tr*bv[3]/100),nP=Math.round(tr*(nv[3]||0)/100);
  var bR=bP*t.arpu,nR=nP*t.arpu,d=(nR-bR)*30;
  document.getElementById('funnelResults').innerHTML=rc('Покупок сейчас/день',bP,'good')+rc('Покупок по сценарию/день',nP,nP>=bP?'good':'bad')+rc('Выручка/день','$'+nR,nR>=bR?'good':'warn')+rc('Разница за месяц','$'+(d>=0?'+':'')+d,d>=0?'good':'bad');
  if(charts.fcomp)charts.fcomp.destroy();
  charts.fcomp=new Chart(document.getElementById('cFC'),{type:'bar',data:{labels:t.funnel.steps,datasets:[{label:'Сейчас',data:bv,backgroundColor:'rgba(131,93,225,.3)',borderColor:'#835DE1',borderWidth:1,borderRadius:4},{label:'Если изменить',data:nv,backgroundColor:'rgba(63,145,128,.3)',borderColor:'#3F9180',borderWidth:1,borderRadius:4}]},options:chartOpts()});
  if(charts.frev)charts.frev.destroy();
  var days=Array.from({length:30},function(_,i){return 'День '+(i+1);});
  charts.frev=new Chart(document.getElementById('cFR'),{type:'line',data:{labels:days,datasets:[{label:'Как сейчас',data:days.map(function(){return bR;}),borderColor:'#949494',borderDash:[4,4],pointRadius:0},{label:'Если изменить',data:days.map(function(){return nR;}),borderColor:'#3F9180',pointRadius:0}]},options:chartOpts()});
}


function renderCompare(el){
  el.innerHTML='<div class="compare-header"><span style="font-size:13px;font-weight:600">Сравнить:</span><select id="cmpA"><option value="alpha" selected>Alpha</option><option value="beta">Beta</option><option value="gamma">Gamma</option></select><span>vs</span><select id="cmpB"><option value="alpha">Alpha</option><option value="beta" selected>Beta</option><option value="gamma">Gamma</option></select><button onclick="recalcCompare()" style="padding:8px 16px;background:#835DE1;color:#fff;border:none;border-radius:12px;cursor:pointer;font-size:12px;font-weight:600">Сравнить</button></div><div id="cmpOut"></div>';
  recalcCompare();
}

function cmpKpi(l,va,vb,na,nb,p,inv){
  p=p||'';
  var bt=inv?(va<vb):(va>vb);
  var f=function(v){return p+(typeof v==='number'?v.toLocaleString():v);};
  return '<div class="kpi-card"><div class="label">'+l+'</div><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><div><div style="font-size:11px;color:#5E5E5E">'+na+'</div><div style="font-size:20px;font-weight:800;color:'+(bt?'#3F9180':'#D84D4D')+'">'+f(va)+'</div></div><div style="font-size:16px;color:#949494">vs</div><div><div style="font-size:11px;color:#5E5E5E">'+nb+'</div><div style="font-size:20px;font-weight:800;color:'+(!bt?'#3F9180':'#D84D4D')+'">'+f(vb)+'</div></div></div></div>';
}

function recalcCompare(){
  var a=DATA[document.getElementById('cmpA').value],b=DATA[document.getElementById('cmpB').value];
  var na=document.getElementById('cmpA').selectedOptions[0].text,nb=document.getElementById('cmpB').selectedOptions[0].text;
  var el=document.getElementById('cmpOut');
  el.innerHTML='<div class="kpi-row">'+cmpKpi('Активных сегодня',a.dau[29],b.dau[29],na,nb)+cmpKpi('За месяц',a.mau,b.mau,na,nb)+cmpKpi('Выручка',a.revenue,b.revenue,na,nb,'$')+cmpKpi('Средний чек',a.arpu,b.arpu,na,nb,'$')+cmpKpi('Уходят',a.churn,b.churn,na,nb,'',true)+'</div><div class="compare-grid"><div class="chart-widget"><h3>Активные пользователи</h3><canvas id="cCD"></canvas></div><div class="chart-widget"><h3>Возвращаемость</h3><canvas id="cCR"></canvas></div><div class="chart-widget"><h3>Воронка: '+na+'</h3><div class="funnel-vis" id="fCA"></div></div><div class="chart-widget"><h3>Воронка: '+nb+'</h3><div class="funnel-vis" id="fCB"></div></div></div>';
  if(charts.cmpD)charts.cmpD.destroy();
  if(charts.cmpR)charts.cmpR.destroy();
  var cmpReleases=(a.releases||[]).concat(b.releases||[]);
  charts.cmpD=new Chart(document.getElementById('cCD'),{type:'line',data:{labels:DAYS_30,datasets:[{label:na,data:a.dau,borderColor:'#835DE1',tension:.3,pointRadius:1},{label:nb,data:b.dau,borderColor:'#A57BEC',tension:.3,pointRadius:1}]},options:chartOpts(cmpReleases)});
  charts.cmpR=new Chart(document.getElementById('cCR'),{type:'line',data:{labels:['Старт','День 1','День 7','День 14','День 21','День 28','День 35'],datasets:[{label:na,data:a.retention,borderColor:'#835DE1',tension:.3},{label:nb,data:b.retention,borderColor:'#A57BEC',tension:.3}]},options:chartOpts()});
  renderFunnelVis('fCA',a.funnel);
  renderFunnelVis('fCB',b.funnel);
}


var CHAT_RESP={
  'dau':{t:'За последний месяц в среднем заходили ~12 450 человек в день. Рост +3.2% за неделю. Больше всего людей в среду-четверг.',ch:'line'},
  'активн':{t:'За последний месяц в среднем заходили ~12 450 человек в день. Рост +3.2% за неделю. Больше всего людей в среду-четверг.',ch:'line'},
  'сколько':{t:'За последний месяц в среднем заходили ~12 450 человек в день. Рост +3.2% за неделю. Больше всего людей в среду-четверг.',ch:'line'},
  'сравни':{t:'Alpha — 12 450 активных (+3.2%), Beta — 8 100 (+5.8%). Beta пока меньше, но растёт быстрее.',ch:'cmp'},
  'юнит':{t:'Один клиент за всё время приносит $299. Привлечение стоит $12. То есть каждый клиент окупается в 25 раз — это отлично! Деньги возвращаются за 0.8 месяца.',ch:null},
  'эконом':{t:'Один клиент за всё время приносит $299. Привлечение стоит $12. То есть каждый клиент окупается в 25 раз — это отлично! Деньги возвращаются за 0.8 месяца.',ch:null},
  'акци':{t:'Если запустить акцию −20% на 14 дней: ожидаем +18-25% к продажам и +340 новых клиентов. Выручка сначала просядет на $4.2K, но потом отобьётся и даст +$12.8K за квартал.',ch:'promo'},
  'retention':{t:'На следующий день возвращаются 42% — это хорошо. Через неделю — 28%, чуть ниже нормы (30%). Через месяц — 18%. Стоит попробовать улучшить первый опыт новых пользователей.',ch:'ret'},
  'возвращ':{t:'На следующий день возвращаются 42% — это хорошо. Через неделю — 28%, чуть ниже нормы (30%). Через месяц — 18%. Стоит попробовать улучшить первый опыт новых пользователей.',ch:'ret'},
  'возврат':{t:'На следующий день возвращаются 42% — это хорошо. Через неделю — 28%, чуть ниже нормы (30%). Через месяц — 18%. Стоит попробовать улучшить первый опыт новых пользователей.',ch:'ret'}
};

function renderChat(el){
  el.innerHTML='<div class="chat-container"><div class="chat-messages" id="chatMsgs"><div class="chat-msg bot"><div class="sender">AI-помощник</div><div class="bubble">Привет! Спроси меня о чём угодно: сколько пользователей, как дела с выручкой, стоит ли запускать акцию — разберёмся вместе.</div><div class="chat-suggestions"><button onclick="sendChat(\'Сколько активных?\')">Активные</button><button onclick="sendChat(\'Сравни команды\')">Сравнение</button><button onclick="sendChat(\'Юнит-экономика\')">Экономика</button><button onclick="sendChat(\'Акция -20%\')">Акция</button><button onclick="sendChat(\'Кто возвращается?\')">Возвраты</button></div></div></div><div class="chat-input-row"><input type="text" id="chatInput" placeholder="Спроси что угодно про продукт…"><button onclick="sendChat()">Отправить</button></div></div>';
  document.getElementById('chatInput').addEventListener('keydown',function(e){if(e.key==='Enter')sendChat();});
}

function sendChat(text){
  var inp=document.getElementById('chatInput'),msg=text||(inp&&inp.value.trim());
  if(!msg)return; if(inp)inp.value='';
  var ms=document.getElementById('chatMsgs');
  ms.innerHTML+='<div class="chat-msg user"><div class="sender">Вы</div><div class="bubble">'+msg+'</div></div>';
  var key=null,ks=Object.keys(CHAT_RESP);
  for(var i=0;i<ks.length;i++){if(msg.toLowerCase().indexOf(ks[i])!==-1){key=ks[i];break;}}
  var r=key?CHAT_RESP[key]:{t:'В полной версии загляну в базу данных. Пока попробуй спросить: сколько активных, возвраты, экономику или акцию.',ch:null};
  var tid='t_'+Date.now();
  ms.innerHTML+='<div class="chat-msg bot" id="'+tid+'"><div class="sender">AI-помощник</div><div class="bubble" style="color:#949494">● ● ● Анализирую...</div></div>';
  ms.scrollTop=ms.scrollHeight;
  setTimeout(function(){
    var te=document.getElementById(tid);if(!te)return;
    var ch='';
    if(r.ch){
      var cid='cc_'+Date.now();
      ch='<div class="chart-in-chat"><canvas id="'+cid+'"></canvas></div>';
      setTimeout(function(){chatChart(cid,r.ch);},60);
    }
    te.innerHTML='<div class="sender">AI-помощник</div><div class="bubble">'+r.t+ch+'</div><div class="chat-suggestions"><button onclick="sendChat(\'Сколько активных?\')">Активные</button><button onclick="sendChat(\'Сравни команды\')">Сравнение</button><button onclick="sendChat(\'Акция -20%\')">Акция</button><button onclick="sendChat(\'Кто возвращается?\')">Возвраты</button></div>';
    ms.scrollTop=ms.scrollHeight;
  },1200);
}


function chatChart(id,type){
  var c=document.getElementById(id);if(!c)return;
  var t=DATA[currentTeam];
  var o={responsive:true,maintainAspectRatio:false,
    scales:{x:{grid:{display:false},ticks:{font:{size:9},maxTicksLimit:8}},y:{grid:{color:'#EEEEEE'},ticks:{font:{size:9}}}},
    plugins:{legend:{labels:{font:{size:10}}}}};
  if(type==='line'){
    new Chart(c,{type:'line',data:{labels:DAYS_30,datasets:[{label:'Активных',data:t.dau,borderColor:'#835DE1',backgroundColor:'#835DE115',fill:true,tension:.3,pointRadius:1}]},options:o});
  } else if(type==='cmp'){
    new Chart(c,{type:'line',data:{labels:DAYS_30,datasets:[{label:'Alpha',data:DATA.alpha.dau,borderColor:'#835DE1',tension:.3,pointRadius:1},{label:'Beta',data:DATA.beta.dau,borderColor:'#A57BEC',tension:.3,pointRadius:1}]},options:o});
  } else if(type==='ret'){
    new Chart(c,{type:'bar',data:{labels:['Старт','День 1','День 7','День 14','День 21','День 28','День 35'],datasets:[{data:t.retention,backgroundColor:t.retention.map(function(v){return v>30?'#835DE1':v>20?'#A57BEC':'#D84D4D';}),borderRadius:4}]},options:Object.assign({},o,{plugins:{legend:{display:false}}})});
  } else if(type==='promo'){
    var b=Array.from({length:14},function(){return t.revenue/30;});
    var p=b.map(function(v,i){return v*(i<3?0.85:1.15);});
    new Chart(c,{type:'line',data:{labels:Array.from({length:14},function(_,i){return 'День '+(i+1);}),datasets:[{label:'Без акции',data:b,borderColor:'#949494',borderDash:[4,4],pointRadius:0},{label:'С акцией',data:p,borderColor:'#3F9180',pointRadius:1,tension:.3}]},options:o});
  }
}

/* ── Feature Evaluation: History Data ──────────── */
var HIST_FEATURES = [
  {name:'Автодополнение SQL',effort:3,impact:72,reach:60,confidence:80,result:'success'},
  {name:'Экспорт в PDF',effort:1.5,impact:30,reach:45,confidence:90,result:'success'},
  {name:'Дашборд аналитики',effort:8,impact:85,reach:70,confidence:65,result:'success'},
  {name:'Версионирование запросов',effort:5,impact:40,reach:25,confidence:50,result:'mixed'},
  {name:'Шаблоны запросов',effort:2,impact:55,reach:35,confidence:70,result:'mixed'},
  {name:'Коллаборативная сессия',effort:12,impact:60,reach:20,confidence:30,result:'failed'},
  {name:'Интеграция с Slack',effort:4,impact:35,reach:50,confidence:75,result:'success'},
  {name:'AI-подсказки',effort:6,impact:90,reach:80,confidence:45,result:'success'},
  {name:'Мобильное приложение',effort:14,impact:50,reach:30,confidence:40,result:'mixed'},
  {name:'Горячие клавиши',effort:0.5,impact:20,reach:15,confidence:95,result:'success'},
  {name:'Импорт из Google Sheets',effort:3,impact:45,reach:40,confidence:60,result:'mixed'},
  {name:'Ролевая модель доступа',effort:7,impact:65,reach:55,confidence:70,result:'success'}
];
var GUARDRAILS_BY_TYPE = {
  'Скорость / производительность':['P99 Latency ≤ +50мс','Время ответа API < 200мс','CPU ≤ +10%'],
  'Новая функция':['Adoption > 15% за месяц','NPS не снижается','Тикеты в поддержку ≤ текущего'],
  'Улучшение UX':['Task Success Rate +5%','Время до цели уменьшится','Кликов до цели не больше'],
  'Монетизация':['ARPU не снижается','Churn ≤ +0.5%','Conversion ≥ текущей']
};
var READINESS_CHECKS = [
  {id:'ck_design',label:'Дизайн согласован и передан'},
  {id:'ck_api',label:'API-контракт описан'},
  {id:'ck_flags',label:'Фича-флаги настроены'},
  {id:'ck_metrics',label:'Метрики заведены в аналитику'},
  {id:'ck_rollback',label:'План отката прописан'},
  {id:'ck_docs',label:'Документация обновлена'},
  {id:'ck_tests',label:'Тесты написаны (покрытие ≥80%)'}
];

function featureHTML(){
  var left=
    '<div class="panel fe-p"><div class="section-title">Контекст фичи</div>'+
    '<div class="fe-field"><label>Проблема / JTBD</label>'+
    '<textarea id="feJtbd" rows="2" placeholder="Аналитики тратят 30 мин на базовый запрос сверки выручки"></textarea>'+
    '<div class="fe-hint" id="feJtbdH"></div></div>'+
    '<div class="fe-field"><label>Решение</label>'+
    '<textarea id="feSol" rows="2" placeholder="Шаблоны запросов с автоподстановкой параметров"></textarea>'+
    '<div class="fe-hint" id="feSolH"></div></div>'+
    '<button class="fe-validate" onclick="validatePitch()">✦ Проверить формулировку</button></div>'+

    '<div class="panel fe-p"><div class="section-title">Приоритет — RICE + Trade-offs</div>'+
    slider('feReach','Охват пользователей (%)',30,1,100,1)+
    slider('feImpact','Влияние на метрику',1,0.25,3,0.25)+
    slider('feConf','Уверенность в оценке (%)',50,10,100,5)+
    '<div class="fe-hint" id="feConfH"></div>'+
    slider('feEffort','Затраты (чел-недели)',4,0.5,20,0.5)+
    '<div class="fe-divider"></div>'+
    slider('feTTM','Скорость ↔ Качество',50,0,100,5)+
    '<div class="fe-tl"><span>Быстрее в прод</span><span>Больше тестов</span></div>'+
    slider('feComp','Нагрузка на БД',30,0,100,5)+
    '<div class="fe-tl"><span>Лёгкая</span><span>Тяжёлая</span></div></div>'+

    '<div class="panel fe-p"><div class="section-title">Метрика успеха</div>'+
    '<div class="fe-field"><label>Целевая метрика</label>'+
    '<select id="feTgt"><option value="">Выбери…</option><option>WAU</option><option>Конверсия в покупку</option>'+
    '<option>Время до первой ценности</option><option>MRR</option><option>Retention D7</option><option>NPS</option></select></div>'+
    '<div class="fe-field"><label>Тип фичи</label>'+
    '<select id="feType" onchange="updateGuardrails()"><option value="">Выбери…</option>'+
    '<option>Новая функция</option><option>Улучшение UX</option>'+
    '<option>Скорость / производительность</option><option>Монетизация</option></select></div>'+
    '<div id="feGR"></div>'+
    '<div class="section-title" style="margin-top:20px">Чек-лист готовности</div>'+
    '<div id="feCL"></div><div class="fe-ready" id="feReady"></div></div>';

  var right=
    '<div class="panel fe-p"><div class="section-title">RICE Score</div>'+
    '<div class="fe-score-row"><div class="fe-score-big" id="feScore">—</div>'+
    '<div class="fe-score-formula" id="feFormula"></div></div>'+
    '<div class="fe-verdict" id="feVerd"></div></div>'+

    '<div class="panel fe-p"><div class="section-title">Баланс фичи</div>'+
    '<div class="fe-radar-wrap"><canvas id="cRadar"></canvas></div></div>'+

    '<div class="panel fe-p"><div class="section-title">AI: «Адвокат дьявола»</div>'+
    '<div class="fe-ai" id="feAI">Двигай ползунки — я буду комментировать.</div></div>'+

    '<div class="panel fe-p"><div class="section-title">Где фича среди уже сделанных?</div>'+
    '<div class="fe-scatter-wrap"><canvas id="cScatter"></canvas></div>'+
    '<div class="fe-scatter-leg">'+
    '<span><span class="fe-dot" style="background:#3F9180"></span>Успех</span>'+
    '<span><span class="fe-dot" style="background:#9A7811"></span>Частично</span>'+
    '<span><span class="fe-dot" style="background:#D84D4D"></span>Провал</span>'+
    '<span><span class="fe-dot fe-pulse" style="background:#835DE1"></span>Новая</span>'+
    '</div></div>';

  return '<div class="fe-layout"><div class="fe-left">'+left+'</div><div class="fe-right">'+right+'</div></div>';
}

function renderFeature(el){
  el.innerHTML=featureHTML();
  var clh='';
  READINESS_CHECKS.forEach(function(c){
    clh+='<label class="fe-ck"><input type="checkbox" id="'+c.id+'" onchange="updateReadiness()"><span>'+c.label+'</span></label>';
  });
  document.getElementById('feCL').innerHTML=clh;
  updateReadiness();
  el.querySelectorAll('.fe-p input[type=range]').forEach(function(inp){
    inp.addEventListener('input',function(){
      inp.closest('.param-group').querySelector('span').textContent=inp.value;
      recalcFeature();
    });
  });
  recalcFeature();
}

function recalcFeature(){
  var gv=function(id){return parseFloat(document.getElementById(id).value);};
  var reach=gv('feReach'),impact=gv('feImpact'),conf=gv('feConf'),effort=gv('feEffort');
  var ttm=gv('feTTM'),comp=gv('feComp');
  var rice=(reach*impact*(conf/100))/effort;
  var rr=Math.round(rice*10)/10;
  document.getElementById('feScore').textContent=rr;
  document.getElementById('feFormula').innerHTML=
    '<span>'+reach+'</span> × <span>'+impact+'</span> × <span>'+(conf/100).toFixed(2)+'</span> ÷ <span>'+effort+'</span>';
  var cls=rice>=10?'good':rice>=4?'warn':'bad';
  var msgs={good:'🟢 Высокий приоритет — стоит брать в работу',warn:'🟡 Средний — нужна валидация гипотезы',bad:'🔴 Низкий — пересмотри параметры или отложи'};
  var vd=document.getElementById('feVerd');
  vd.className='fe-verdict '+cls; vd.textContent=msgs[cls];

  /* Radar */
  if(charts.radar)charts.radar.destroy();
  charts.radar=new Chart(document.getElementById('cRadar'),{type:'radar',
    data:{labels:['Охват','Влияние','Уверенность','Доступность','Лёгкость'],
      datasets:[{data:[reach/20,impact/0.6,conf/20,(20-effort)/4,(100-comp)/20],
        backgroundColor:'rgba(131,93,225,.15)',borderColor:'#835DE1',borderWidth:2,
        pointBackgroundColor:'#835DE1',pointRadius:4}]},
    options:{responsive:true,maintainAspectRatio:false,
      scales:{r:{min:0,max:5,ticks:{stepSize:1,font:{size:9},backdropColor:'transparent'},
        grid:{color:'#E1E1E1'},angleLines:{color:'#E1E1E1'},
        pointLabels:{font:{size:11,weight:'600'},color:'#191919'}}},
      plugins:{legend:{display:false}}}});

  /* AI */
  var ai=[];
  if(conf>80) ai.push('⚠️ Уверенность выше 80% — есть данные CustDev или A/B? Похожие фичи показывали adoption 12-30%. Без данных лучше снизить до 50-60%.');
  if(conf<30) ai.push('📉 Низкая уверенность. Проведи 5 интервью — 2 дня работы сэкономят недели разработки.');
  if(effort>=10&&impact<=1) ai.push('🚨 Дорого и слабое влияние. За '+effort+' недель можно сделать 3-4 мелких улучшения с большим эффектом.');
  if(effort<=2&&impact>=2) ai.push('🎯 Дёшево и мощно — sweet spot! Проверь, не занижены ли затраты.');
  if(reach<20) ai.push('📊 Охват <20% — фича для узкой аудитории. Это те, кто приносит выручку?');
  if(reach>80&&conf<60) ai.push('🤔 Охват '+reach+'%, уверенность '+conf+'%. Рискованно — начни с 10-20% через фича-флаг.');
  if(comp>70) ai.push('💾 Высокая нагрузка на БД — проконсультируйся с DBA. Может понадобиться кэш или read-replica.');
  if(ttm<25) ai.push('⏩ Сдвиг к скорости — вырастет тех. долг. Заложи спринт на рефакторинг после запуска.');
  if(ttm>75) ai.push('🧪 Много тестов — хорошо для инфры, но для UI-эксперимента быстрый прототип иногда ценнее.');
  if(rice>=10&&effort<=3) ai.push('🏆 Quick win! Высокий скор при низких затратах — бери в ближайший спринт.');
  var similar=HIST_FEATURES.filter(function(f){return Math.abs(f.effort-effort)<3&&Math.abs(f.impact-impact*30)<25;});
  if(similar.length>0){
    var ac=Math.round(similar.reduce(function(s,f){return s+f.confidence;},0)/similar.length);
    var nm=similar.map(function(f){return '«'+f.name+'»';}).join(', ');
    ai.push('📋 Похожие фичи: '+nm+'. Средняя уверенность была '+ac+'%'+(ac<conf?' — ты оптимистичнее.':'.'));
  }
  if(!ai.length) ai.push('💡 Параметры сбалансированы. Покрути ползунки — появятся рекомендации.');
  document.getElementById('feAI').innerHTML=ai.map(function(m){return '<div class="fe-ai-msg">'+m+'</div>';}).join('');

  var ch=document.getElementById('feConfH');
  if(conf>80){ch.innerHTML='⚠️ Высокая уверенность требует подтверждения';ch.className='fe-hint warn';}
  else if(conf<30){ch.innerHTML='Рекомендуется исследование';ch.className='fe-hint info';}
  else{ch.innerHTML='';ch.className='fe-hint';}

  /* Scatter */
  if(charts.scatter)charts.scatter.destroy();
  var cm={success:'#3F9180',mixed:'#9A7811',failed:'#D84D4D'};
  charts.scatter=new Chart(document.getElementById('cScatter'),{type:'bubble',
    data:{datasets:[
      {label:'Исторические',data:HIST_FEATURES.map(function(f){return {x:f.effort,y:f.impact,r:6};}),
        backgroundColor:HIST_FEATURES.map(function(f){return cm[f.result]+'99';}),
        borderColor:HIST_FEATURES.map(function(f){return cm[f.result];}),borderWidth:1.5},
      {label:'Новая фича',data:[{x:effort,y:impact*30,r:12}],
        backgroundColor:'rgba(131,93,225,.3)',borderColor:'#835DE1',borderWidth:2.5}
    ]},
    options:{responsive:true,maintainAspectRatio:false,
      scales:{x:{title:{display:true,text:'Затраты (нед)',font:{size:11,weight:'600'}},grid:{color:'#EEE'},min:0,max:20},
        y:{title:{display:true,text:'Влияние',font:{size:11,weight:'600'}},grid:{color:'#EEE'},min:0,max:100}},
      plugins:{legend:{display:false},
        tooltip:{callbacks:{label:function(ctx){
          if(ctx.datasetIndex===0){var f=HIST_FEATURES[ctx.dataIndex];return f.name+' ('+f.effort+' нед, impact '+f.impact+')';}
          return 'Новая ('+effort+' нед, impact '+Math.round(impact*30)+')';}}},
        annotation:{annotations:{
          qH:{type:'line',yMin:50,yMax:50,borderColor:'#E1E1E1',borderWidth:1,borderDash:[4,4]},
          qV:{type:'line',xMin:5,xMax:5,borderColor:'#E1E1E1',borderWidth:1,borderDash:[4,4]},
          lTL:{type:'label',xValue:1.5,yValue:92,content:'💎 Quick wins',font:{size:10},color:'#3F9180'},
          lTR:{type:'label',xValue:14,yValue:92,content:'🏗 Большие ставки',font:{size:10},color:'#835DE1'},
          lBL:{type:'label',xValue:1.5,yValue:8,content:'🤷 Мелочи',font:{size:10},color:'#949494'},
          lBR:{type:'label',xValue:14,yValue:8,content:'⚠️ Дорого и мало',font:{size:10},color:'#D84D4D'}
        }}}}});
}

function validatePitch(){
  var jtbd=(document.getElementById('feJtbd').value||'').trim();
  var sol=(document.getElementById('feSol').value||'').trim();
  var hJ=document.getElementById('feJtbdH'),hS=document.getElementById('feSolH');
  if(!jtbd){hJ.innerHTML='⚠️ Опиши проблему — без неё не оценить ценность';hJ.className='fe-hint warn';}
  else if(jtbd.length<20){hJ.innerHTML='⚠️ Коротко. Кто страдает, сколько теряет?';hJ.className='fe-hint warn';}
  else if(!/тратят|теряют|не могут|сложно|долго|ошибк|жалуются|уходят|падает|сниж/i.test(jtbd)){
    hJ.innerHTML='💡 Опиши через потерю: времени, денег, пользователей';hJ.className='fe-hint info';
  } else {hJ.innerHTML='✅ Хорошая формулировка — видна боль';hJ.className='fe-hint good';}
  if(!sol){hS.innerHTML='';hS.className='fe-hint';}
  else if(sol.length<10){hS.innerHTML='⚠️ Подробнее — что изменится для пользователя?';hS.className='fe-hint warn';}
  else {hS.innerHTML='✅ Решение сформулировано';hS.className='fe-hint good';}
}

function updateGuardrails(){
  var t=document.getElementById('feType').value,c=document.getElementById('feGR');
  if(!t||!GUARDRAILS_BY_TYPE[t]){c.innerHTML='';return;}
  c.innerHTML='<div class="fe-gr-title">Ограничители (guardrails):</div>'+
    GUARDRAILS_BY_TYPE[t].map(function(g){return '<div class="fe-gr-item">🛡 '+g+'</div>';}).join('');
}

function updateReadiness(){
  var total=READINESS_CHECKS.length,done=0;
  READINESS_CHECKS.forEach(function(c){var e=document.getElementById(c.id);if(e&&e.checked)done++;});
  var pct=Math.round(done/total*100),cls=pct>=100?'good':pct>=60?'warn':'bad';
  var el=document.getElementById('feReady');
  if(el) el.innerHTML='<div class="fe-rbar"><div class="fe-rfill '+cls+'" style="width:'+pct+'%"></div></div>'+
    '<div class="fe-rtext">Готовность: '+done+'/'+total+' ('+pct+'%)'+(pct>=100?' — можно запускать!':'')+'</div>';
}

showPage('dashboard',document.querySelector('#sideNav button.active'));

