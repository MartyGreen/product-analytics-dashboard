/* Product Analytics Dashboard — Prototype */
var DAYS_30 = Array.from({length:30},function(_,i){
  var d=new Date(); d.setDate(d.getDate()-29+i);
  return d.toLocaleDateString('ru',{day:'numeric',month:'short'});
});
function randArr(b,v,n){n=n||30;return Array.from({length:n},function(){return Math.round(b+((Math.random()-0.4)*v));});}
var DATA = {
  alpha:{dau:randArr(12400,1200),mau:89200,revenue:142500,arpu:22,retention:[100,42,38,35,31,28,25],
    funnel:{steps:['Визит','Регистрация','Активация','Покупка','Повтор'],vals:[100,35,22,8,3.2]},cac:12,churn:5,margin:68},
  beta:{dau:randArr(8100,900),mau:61400,revenue:98700,arpu:18,retention:[100,38,33,29,25,22,19],
    funnel:{steps:['Визит','Регистрация','Активация','Покупка','Повтор'],vals:[100,28,16,5,1.8]},cac:15,churn:7,margin:62},
  gamma:{dau:randArr(15800,1800),mau:112000,revenue:210300,arpu:28,retention:[100,48,44,40,37,34,31],
    funnel:{steps:['Визит','Регистрация','Активация','Покупка','Повтор'],vals:[100,40,28,12,5.1]},cac:10,churn:4,margin:72}
};
var METRICS_CATALOG = [
  {name:'DAU',desc:'Daily Active Users',cat:'Engagement',val:'12,450',chg:'+3.2%',up:true},
  {name:'WAU',desc:'Weekly Active Users',cat:'Engagement',val:'34,200',chg:'+2.1%',up:true},
  {name:'MAU',desc:'Monthly Active Users',cat:'Engagement',val:'89,200',chg:'+1.8%',up:true},
  {name:'Session Duration',desc:'Средняя длительность сессии',cat:'Engagement',val:'4m 32s',chg:'+5.4%',up:true},
  {name:'Retention D1',desc:'Возврат на следующий день',cat:'Retention',val:'42%',chg:'-1.2%',up:false},
  {name:'Retention D7',desc:'Возврат через 7 дней',cat:'Retention',val:'28%',chg:'+0.5%',up:true},
  {name:'MRR',desc:'Monthly Recurring Revenue',cat:'Revenue',val:'$142,500',chg:'+5.1%',up:true},
  {name:'ARPU',desc:'Average Revenue Per User',cat:'Revenue',val:'$22',chg:'+2.3%',up:true},
  {name:'LTV',desc:'Lifetime Value',cat:'Revenue',val:'$298',chg:'+4.1%',up:true},
  {name:'CAC',desc:'Customer Acquisition Cost',cat:'Unit Econ',val:'$12',chg:'-3.0%',up:true},
  {name:'LTV/CAC',desc:'Соотношение LTV к CAC',cat:'Unit Econ',val:'24.8x',chg:'+7.2%',up:true},
  {name:'Churn Rate',desc:'Отток за месяц',cat:'Retention',val:'5%',chg:'+0.3%',up:false},
  {name:'Conversion',desc:'Визит → Покупка',cat:'Conversion',val:'8%',chg:'+1.1%',up:true},
  {name:'Activation',desc:'Регистрация → Активация',cat:'Conversion',val:'62.8%',chg:'+2.4%',up:true}
];
var charts = {};
var currentTeam = 'alpha';
var titles = {dashboard:'📈 Дашборд',explorer:'🔍 Explorer метрик',modeling:'🧮 Юнит-экономика',
  funnel:'🎯 Симулятор воронки',compare:'⚖️ Сравнение команд',chat:'🤖 AI-ассистент'};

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
  var r={dashboard:renderDashboard,explorer:renderExplorer,modeling:renderModeling,funnel:renderFunnel,compare:renderCompare,chat:renderChat};
  (r[page]||r.dashboard)(el);
}

function chartOpts(){
  return {responsive:true,maintainAspectRatio:false,
    scales:{x:{grid:{display:false},ticks:{font:{size:10},maxTicksLimit:10}},y:{grid:{color:'#f3f4f6'},ticks:{font:{size:10}}}},
    plugins:{legend:{labels:{font:{size:11}}}}};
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
    if(i<f.steps.length-1)h+='<div style="align-self:center;color:#9ca3af;margin-bottom:30px">→</div>';
  }
  el.innerHTML=h;
}

function slider(id,label,val,min,max,step){
  return '<div class="param-group"><label>'+label+' <span>'+val+'</span></label><input type="range" id="'+id+'" value="'+val+'" min="'+min+'" max="'+max+'" step="'+step+'"></div>';
}


function renderDashboard(el){
  var t=DATA[currentTeam],dl=t.dau[t.dau.length-1],dp=t.dau[t.dau.length-8],dc=((dl-dp)/dp*100).toFixed(1);
  el.innerHTML='<div class="kpi-row">'+kpiCard('DAU',dl.toLocaleString('ru'),dc)+kpiCard('MAU',t.mau.toLocaleString('ru'),'+1.8')+kpiCard('Revenue','$'+t.revenue.toLocaleString('en'),'+5.1')+kpiCard('ARPU','$'+t.arpu,'+2.3')+kpiCard('Churn',t.churn+'%','+0.3',true)+'</div>'+
    '<div class="chart-grid"><div class="chart-widget"><h3>📈 DAU — 30 дней</h3><canvas id="cDAU"></canvas></div>'+
    '<div class="chart-widget"><h3>🔄 Retention когорты</h3><canvas id="cRet"></canvas></div>'+
    '<div class="chart-widget chart-full"><h3>🎯 Воронка конверсий</h3><div class="funnel-vis" id="funnelVis"></div></div>'+
    '<div class="chart-widget"><h3>💰 Revenue тренд</h3><canvas id="cRev"></canvas></div>'+
    '<div class="chart-widget"><h3>👥 Новые пользователи</h3><canvas id="cNew"></canvas></div></div>';
  charts.dau=new Chart(document.getElementById('cDAU'),{type:'line',data:{labels:DAYS_30,datasets:[{label:'DAU',data:t.dau,borderColor:'#3b82f6',backgroundColor:'rgba(59,130,246,.08)',fill:true,tension:.3,pointRadius:1}]},options:chartOpts()});
  charts.ret=new Chart(document.getElementById('cRet'),{type:'bar',data:{labels:['D0','D1','D7','D14','D21','D28','D35'],datasets:[{label:'Retention %',data:t.retention,backgroundColor:t.retention.map(function(v){return v>30?'#3b82f6':v>20?'#f59e0b':'#ef4444';}),borderRadius:4}]},options:Object.assign({},chartOpts(),{plugins:{legend:{display:false}}})});
  renderFunnelVis('funnelVis',t.funnel);
  charts.rev=new Chart(document.getElementById('cRev'),{type:'line',data:{labels:DAYS_30,datasets:[{label:'Revenue/день',data:randArr(t.revenue/30,t.revenue/30*0.1),borderColor:'#10b981',backgroundColor:'rgba(16,185,129,.08)',fill:true,tension:.3,pointRadius:1}]},options:chartOpts()});
  charts.newu=new Chart(document.getElementById('cNew'),{type:'bar',data:{labels:DAYS_30,datasets:[{label:'Новые',data:randArr(420,80),backgroundColor:'#8b5cf6',borderRadius:3}]},options:Object.assign({},chartOpts(),{plugins:{legend:{display:false}}})});
}

function renderExplorer(el){
  var cats=[];METRICS_CATALOG.forEach(function(m){if(cats.indexOf(m.cat)===-1)cats.push(m.cat);});
  var btns=cats.map(function(c){return '<button class="mi-tag" style="cursor:pointer;padding:4px 10px;font-size:12px" onclick="filterMetrics(\''+c+'\')">'+c+'</button>';}).join('');
  el.innerHTML='<div style="margin-bottom:14px;display:flex;gap:8px;flex-wrap:wrap"><input type="text" placeholder="🔍 Поиск метрики..." id="metricSearch" style="padding:6px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:13px;width:260px">'+btns+'<button class="mi-tag" style="cursor:pointer;padding:4px 10px;font-size:12px;background:#374151;color:#fff" onclick="filterMetrics(\'\')">Все</button></div><div class="metric-list" id="metricList"></div>';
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
  el.innerHTML='<div class="model-layout"><div class="panel"><div class="section-title">Параметры</div>'+slider('mARPU','ARPU ($)',t.arpu,5,60,1)+slider('mCAC','CAC ($)',t.cac,3,50,1)+slider('mChurn','Churn (%)',t.churn,1,20,0.5)+slider('mMargin','Margin (%)',t.margin,30,90,1)+slider('mFixed','Fixed ($k/мес)',50,10,200,5)+'<div style="margin-top:12px;font-size:11px;color:#9ca3af">Двигай слайдеры — мгновенный пересчёт</div></div><div class="panel"><div class="section-title">Результаты</div><div id="modelVerdict"></div><div class="result-cards" id="modelCards"></div><div class="chart-widget" style="border:none;padding:0"><h3>📊 Sensitivity: LTV/CAC</h3><canvas id="cSens" style="max-height:220px"></canvas></div><div class="chart-widget" style="border:none;padding:0;margin-top:16px"><h3>📊 Payback Period</h3><canvas id="cPay" style="max-height:180px"></canvas></div></div></div>';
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
  var msg={good:'✅ Здоровая юнит-экономика! LTV/CAC > 3',warn:'⚠️ На грани — снижайте CAC',bad:'🚨 Не сходится — нужны изменения'};
  document.getElementById('modelVerdict').innerHTML='<div class="verdict '+cls+'">'+msg[cls]+' ('+ratio.toFixed(1)+'x)</div>';
  document.getElementById('modelCards').innerHTML=rc('LTV','$'+ltv.toFixed(0),cls)+rc('LTV/CAC',ratio.toFixed(1)+'x',cls)+rc('Payback',payback.toFixed(1)+' мес',payback<6?'good':payback<12?'warn':'bad')+rc('Break-even',be>0?be+' users':'∞',be>0&&be<10000?'good':'warn');
  if(charts.sens)charts.sens.destroy();
  var cr=[2,3,4,5,6,7,8,10,12,15],lc=cr.map(function(c){return arpu*margin/(c/100)/cac;});
  charts.sens=new Chart(document.getElementById('cSens'),{type:'line',data:{labels:cr.map(function(c){return c+'%';}),datasets:[{label:'LTV/CAC',data:lc,borderColor:'#3b82f6',tension:.3,pointRadius:3},{label:'Порог 3x',data:cr.map(function(){return 3;}),borderColor:'#ef4444',borderDash:[5,5],pointRadius:0}]},options:chartOpts()});
  if(charts.payb)charts.payb.destroy();
  var mo=Array.from({length:18},function(_,i){return i+1;}),cv=mo.map(function(m){return m*arpu*margin;});
  charts.payb=new Chart(document.getElementById('cPay'),{type:'bar',data:{labels:mo.map(function(m){return 'M'+m;}),datasets:[{data:cv,backgroundColor:cv.map(function(v){return v>=cac?'#10b981':'#f59e0b';}),borderRadius:3}]},options:Object.assign({},chartOpts(),{plugins:{legend:{display:false}}})});
}


function renderFunnel(el){
  var t=DATA[currentTeam],steps=t.funnel.steps,bv=t.funnel.vals.slice(),sh='';
  for(var i=1;i<steps.length;i++){
    sh+='<div class="fs-step"><div class="step-name">'+steps[i-1]+' → '+steps[i]+'</div>';
    sh+='<div class="param-group"><label>Конверсия <span>'+bv[i]+'%</span></label>';
    sh+='<input type="range" class="fConv" data-idx="'+i+'" value="'+bv[i]+'" min="0.5" max="'+Math.min(bv[i]*3,100)+'" step="0.5"></div></div>';
  }
  el.innerHTML='<div class="funnel-sim-layout"><div class="panel"><div class="section-title">Параметры воронки</div><div class="param-group"><label>Трафик/день <span>1000</span></label><input type="range" id="fTraffic" value="1000" min="100" max="10000" step="100"></div>'+sh+'<div style="font-size:11px;color:#9ca3af;margin-top:8px">Измени конверсию — увидишь влияние</div></div><div class="panel"><div class="section-title">Прогноз</div><div class="result-cards" id="funnelResults"></div><div class="chart-widget" style="border:none;padding:0"><h3>🎯 Текущая vs Сценарий</h3><canvas id="cFC" style="max-height:240px"></canvas></div><div class="chart-widget" style="border:none;padding:0;margin-top:16px"><h3>💰 Revenue impact</h3><canvas id="cFR" style="max-height:180px"></canvas></div></div></div>';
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
  document.getElementById('funnelResults').innerHTML=rc('Было/день',bP,'good')+rc('Сценарий/день',nP,nP>=bP?'good':'bad')+rc('Revenue/день','$'+nR,nR>=bR?'good':'warn')+rc('Δ Revenue/мес','$'+(d>=0?'+':'')+d,d>=0?'good':'bad');
  if(charts.fcomp)charts.fcomp.destroy();
  charts.fcomp=new Chart(document.getElementById('cFC'),{type:'bar',data:{labels:t.funnel.steps,datasets:[{label:'Текущая',data:bv,backgroundColor:'rgba(59,130,246,.3)',borderColor:'#3b82f6',borderWidth:1,borderRadius:4},{label:'Сценарий',data:nv,backgroundColor:'rgba(16,185,129,.3)',borderColor:'#10b981',borderWidth:1,borderRadius:4}]},options:chartOpts()});
  if(charts.frev)charts.frev.destroy();
  var days=Array.from({length:30},function(_,i){return 'Д'+(i+1);});
  charts.frev=new Chart(document.getElementById('cFR'),{type:'line',data:{labels:days,datasets:[{label:'Было',data:days.map(function(){return bR;}),borderColor:'#9ca3af',borderDash:[4,4],pointRadius:0},{label:'Сценарий',data:days.map(function(){return nR;}),borderColor:'#10b981',pointRadius:0}]},options:chartOpts()});
}


function renderCompare(el){
  el.innerHTML='<div class="compare-header"><span style="font-size:13px;font-weight:600">Сравнить:</span><select id="cmpA"><option value="alpha" selected>Alpha</option><option value="beta">Beta</option><option value="gamma">Gamma</option></select><span>vs</span><select id="cmpB"><option value="alpha">Alpha</option><option value="beta" selected>Beta</option><option value="gamma">Gamma</option></select><button onclick="recalcCompare()" style="padding:5px 14px;background:#3b82f6;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:12px">Сравнить</button></div><div id="cmpOut"></div>';
  recalcCompare();
}

function cmpKpi(l,va,vb,na,nb,p,inv){
  p=p||'';
  var bt=inv?(va<vb):(va>vb);
  var f=function(v){return p+(typeof v==='number'?v.toLocaleString():v);};
  return '<div class="kpi-card"><div class="label">'+l+'</div><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><div><div style="font-size:11px;color:#6b7280">'+na+'</div><div style="font-size:20px;font-weight:800;color:'+(bt?'#10b981':'#ef4444')+'">'+f(va)+'</div></div><div style="font-size:16px;color:#9ca3af">vs</div><div><div style="font-size:11px;color:#6b7280">'+nb+'</div><div style="font-size:20px;font-weight:800;color:'+(!bt?'#10b981':'#ef4444')+'">'+f(vb)+'</div></div></div></div>';
}

function recalcCompare(){
  var a=DATA[document.getElementById('cmpA').value],b=DATA[document.getElementById('cmpB').value];
  var na=document.getElementById('cmpA').selectedOptions[0].text,nb=document.getElementById('cmpB').selectedOptions[0].text;
  var el=document.getElementById('cmpOut');
  el.innerHTML='<div class="kpi-row">'+cmpKpi('DAU',a.dau[29],b.dau[29],na,nb)+cmpKpi('MAU',a.mau,b.mau,na,nb)+cmpKpi('Revenue',a.revenue,b.revenue,na,nb,'$')+cmpKpi('ARPU',a.arpu,b.arpu,na,nb,'$')+cmpKpi('Churn',a.churn,b.churn,na,nb,'',true)+'</div><div class="compare-grid"><div class="chart-widget"><h3>📈 DAU</h3><canvas id="cCD"></canvas></div><div class="chart-widget"><h3>🔄 Retention</h3><canvas id="cCR"></canvas></div><div class="chart-widget"><h3>🎯 '+na+'</h3><div class="funnel-vis" id="fCA"></div></div><div class="chart-widget"><h3>🎯 '+nb+'</h3><div class="funnel-vis" id="fCB"></div></div></div>';
  if(charts.cmpD)charts.cmpD.destroy();
  if(charts.cmpR)charts.cmpR.destroy();
  charts.cmpD=new Chart(document.getElementById('cCD'),{type:'line',data:{labels:DAYS_30,datasets:[{label:na,data:a.dau,borderColor:'#3b82f6',tension:.3,pointRadius:1},{label:nb,data:b.dau,borderColor:'#f59e0b',tension:.3,pointRadius:1}]},options:chartOpts()});
  charts.cmpR=new Chart(document.getElementById('cCR'),{type:'line',data:{labels:['D0','D1','D7','D14','D21','D28','D35'],datasets:[{label:na,data:a.retention,borderColor:'#3b82f6',tension:.3},{label:nb,data:b.retention,borderColor:'#f59e0b',tension:.3}]},options:chartOpts()});
  renderFunnelVis('fCA',a.funnel);
  renderFunnelVis('fCB',b.funnel);
}


var CHAT_RESP={
  'dau':{t:'📊 DAU за 30 дней. Средний ~12,450. Рост +3.2% WoW. Пики: ср-чт.',ch:'line'},
  'сравни':{t:'⚖️ Alpha ~12,450 (+3.2%) vs Beta ~8,100 (+5.8%). Beta растёт быстрее.',ch:'cmp'},
  'юнит':{t:'💰 LTV: $299 | CAC: $12 | LTV/CAC: 24.9x ✅ | Payback: 0.8 мес. Здоровая экономика!',ch:null},
  'акци':{t:'🏷️ Акция -20% (14д): uplift +18-25%, +340 подписчиков. Revenue: -$4.2K→+$12.8K/кв. ROI 2.1x ✅',ch:'promo'},
  'retention':{t:'🔄 D1: 42% ✅ | D7: 28% ⚠️ ниже 30% | D30: 18%. Рекомендую A/B тест онбординга.',ch:'ret'}
};

function renderChat(el){
  el.innerHTML='<div class="chat-container"><div class="chat-messages" id="chatMsgs"><div class="chat-msg bot"><div class="sender">🤖 AI-ассистент</div><div class="bubble">Привет! Могу показать метрики, построить графики, рассчитать юнит-экономику или смоделировать акцию.</div><div class="chat-suggestions"><button onclick="sendChat(\'Покажи DAU\')">📈 DAU</button><button onclick="sendChat(\'Сравни с Beta\')">⚖️ Сравнение</button><button onclick="sendChat(\'Юнит-экономика\')">💰 Юнит</button><button onclick="sendChat(\'Акция -20%\')">🏷️ Акция</button><button onclick="sendChat(\'Retention\')">🔄 Retention</button></div></div></div><div class="chat-input-row"><input type="text" id="chatInput" placeholder="Спроси про метрики..."><button onclick="sendChat()">Отправить</button></div></div>';
  document.getElementById('chatInput').addEventListener('keydown',function(e){if(e.key==='Enter')sendChat();});
}

function sendChat(text){
  var inp=document.getElementById('chatInput'),msg=text||(inp&&inp.value.trim());
  if(!msg)return; if(inp)inp.value='';
  var ms=document.getElementById('chatMsgs');
  ms.innerHTML+='<div class="chat-msg user"><div class="sender">Вы</div><div class="bubble">'+msg+'</div></div>';
  var key=null,ks=Object.keys(CHAT_RESP);
  for(var i=0;i<ks.length;i++){if(msg.toLowerCase().indexOf(ks[i])!==-1){key=ks[i];break;}}
  var r=key?CHAT_RESP[key]:{t:'🤔 В полной версии обращусь к DWH. Попробуй: DAU, retention, юнит-экономику, акцию.',ch:null};
  var tid='t_'+Date.now();
  ms.innerHTML+='<div class="chat-msg bot" id="'+tid+'"><div class="sender">🤖 AI-ассистент</div><div class="bubble" style="color:#9ca3af">● ● ● Анализирую...</div></div>';
  ms.scrollTop=ms.scrollHeight;
  setTimeout(function(){
    var te=document.getElementById(tid);if(!te)return;
    var ch='';
    if(r.ch){
      var cid='cc_'+Date.now();
      ch='<div class="chart-in-chat"><canvas id="'+cid+'"></canvas></div>';
      setTimeout(function(){chatChart(cid,r.ch);},60);
    }
    te.innerHTML='<div class="sender">🤖 AI-ассистент</div><div class="bubble">'+r.t+ch+'</div><div class="chat-suggestions"><button onclick="sendChat(\'Покажи DAU\')">📈 DAU</button><button onclick="sendChat(\'Сравни с Beta\')">⚖️ Сравнение</button><button onclick="sendChat(\'Акция -20%\')">🏷️ Акция</button><button onclick="sendChat(\'Retention\')">🔄 Retention</button></div>';
    ms.scrollTop=ms.scrollHeight;
  },1200);
}


function chatChart(id,type){
  var c=document.getElementById(id);if(!c)return;
  var t=DATA[currentTeam];
  var o={responsive:true,maintainAspectRatio:false,
    scales:{x:{grid:{display:false},ticks:{font:{size:9},maxTicksLimit:8}},y:{grid:{color:'#f3f4f6'},ticks:{font:{size:9}}}},
    plugins:{legend:{labels:{font:{size:10}}}}};
  if(type==='line'){
    new Chart(c,{type:'line',data:{labels:DAYS_30,datasets:[{label:'DAU',data:t.dau,borderColor:'#3b82f6',backgroundColor:'#3b82f615',fill:true,tension:.3,pointRadius:1}]},options:o});
  } else if(type==='cmp'){
    new Chart(c,{type:'line',data:{labels:DAYS_30,datasets:[{label:'Alpha',data:DATA.alpha.dau,borderColor:'#3b82f6',tension:.3,pointRadius:1},{label:'Beta',data:DATA.beta.dau,borderColor:'#f59e0b',tension:.3,pointRadius:1}]},options:o});
  } else if(type==='ret'){
    new Chart(c,{type:'bar',data:{labels:['D0','D1','D7','D14','D21','D28','D35'],datasets:[{data:t.retention,backgroundColor:t.retention.map(function(v){return v>30?'#3b82f6':v>20?'#f59e0b':'#ef4444';}),borderRadius:4}]},options:Object.assign({},o,{plugins:{legend:{display:false}}})});
  } else if(type==='promo'){
    var b=Array.from({length:14},function(){return t.revenue/30;});
    var p=b.map(function(v,i){return v*(i<3?0.85:1.15);});
    new Chart(c,{type:'line',data:{labels:Array.from({length:14},function(_,i){return 'Д'+(i+1);}),datasets:[{label:'Без акции',data:b,borderColor:'#9ca3af',borderDash:[4,4],pointRadius:0},{label:'Акция',data:p,borderColor:'#10b981',pointRadius:1,tension:.3}]},options:o});
  }
}

showPage('dashboard',document.querySelector('#sideNav button.active'));

