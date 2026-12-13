
"use strict";
// Embedded SAMPLE dataset (invented values, 0-100 index). Not real Google Trends data.
function series(base,amp,phase,growth){var a=[];for(var i=0;i<24;i++){var v=base+amp*Math.sin(i/3.4+phase)+growth*i+((i*37+base*13)%9)-4;a.push(Math.max(2,Math.min(100,Math.round(v))))}return a}
var DATA={"cricket":series(62,22,0,0.4),"football":series(48,14,1.2,0.2),"ai chatbot":series(18,8,0.5,2.6),"python":series(55,10,2,0.7),"javascript":series(58,9,1,0.3),"biryani":series(44,12,2.6,0.5),"monsoon":series(30,34,0.9,0),"exams":series(38,26,1.8,0.1),"iphone":series(52,18,0.2,0.4),"yoga":series(36,10,3,0.6)};
var MONTHS=[];(function(){var names=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];for(var i=0;i<24;i++)MONTHS.push(names[i%12]+" "+(2024+Math.floor(i/12)))})();
var COLORS=["#1a73e8","#e8710a","#188038","#9334e6"];
var KEY="tousi101",selected=load();
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(s))return s.filter(function(t){return DATA[t]}).slice(0,4)}catch(e){}return["cricket","ai chatbot"]}
function save(){try{localStorage.setItem(KEY,JSON.stringify(selected))}catch(e){}}
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function toggle(term){
 var i=selected.indexOf(term);
 if(i>-1)selected.splice(i,1);
 else{if(selected.length>=4){$("err").textContent="Maximum 4 terms can be compared.";return}selected.push(term)}
 $("err").textContent="";save();render();
}
function renderChips(){
 $("chips").innerHTML=Object.keys(DATA).map(function(t){var i=selected.indexOf(t);
  return '<span class="chip" data-t="'+esc(t)+'" style="background:'+(i>-1?COLORS[i]:"#8aa0b4")+'">'+esc(t)+(i>-1?" <svg width='12' height='11' viewBox='0 0 14 12' aria-hidden='true' style='vertical-align:-1px'><path d='M1.5 6.5L5 10 12.5 1.5' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/></svg>":"")+"</span>"}).join("");
 var chips=$("chips").querySelectorAll?$("chips").querySelectorAll(".chip"):[];
 for(var i=0;i<chips.length;i++)(function(c){c.addEventListener("click",function(){toggle(c.dataset.t)})})(chips[i]);
}
function sliceData(t){var n=parseInt($("range").value,10)||24;return DATA[t].slice(24-n)}
function render(){
 renderChips();draw();
 $("legend").innerHTML=selected.map(function(t,i){return '<span class="chip" style="background:'+COLORS[i]+'">'+esc(t)+"</span>"}).join("");
 if(!selected.length){$("insights").innerHTML='<p class="empty">Select at least one term to see insights.</p>';$("stats").innerHTML='<p class="empty">No terms selected.</p>';return}
 var rows=selected.map(function(t){var d=sliceData(t),sum=d.reduce(function(a,b){return a+b},0),avg=sum/d.length;
  var peak=Math.max.apply(null,d),peakAt=d.indexOf(peak),first=d.slice(0,Math.ceil(d.length/2)),second=d.slice(Math.ceil(d.length/2));
  var fAvg=first.reduce(function(a,b){return a+b},0)/first.length,sAvg=second.reduce(function(a,b){return a+b},0)/second.length;
  var n=parseInt($("range").value,10)||24;
  return{t:t,avg:avg,peak:peak,peakMonth:MONTHS[24-n+peakAt],latest:d[d.length-1],growth:fAvg?((sAvg-fAvg)/fAvg*100):0}});
 $("stats").innerHTML="<table><tr><th>Term</th><th>Average</th><th>Peak</th><th>Peak month</th><th>Latest</th><th>Trend (2nd half vs 1st)</th></tr>"+
  rows.map(function(r){return "<tr><td><b>"+esc(r.t)+"</b></td><td>"+r.avg.toFixed(1)+"</td><td>"+r.peak+"</td><td>"+r.peakMonth+"</td><td>"+r.latest+'</td><td>'+(r.growth>=0?"+":"")+r.growth.toFixed(1)+"%</td></tr>"}).join("")+"</table>";
 var top=rows.slice().sort(function(a,b){return b.avg-a.avg})[0];
 var fastest=rows.slice().sort(function(a,b){return b.growth-a.growth})[0];
 var ins=['<div class="insight"><b>'+esc(top.t)+'</b> has the highest average interest ('+top.avg.toFixed(1)+"/100) in this sample period.</div>",
  '<div class="insight"><b>'+esc(fastest.t)+'</b> is growing fastest: '+(fastest.growth>=0?"+":"")+fastest.growth.toFixed(1)+"% in the second half vs the first.</div>"];
 rows.forEach(function(r){ins.push('<div class="insight"><b>'+esc(r.t)+"</b> peaked at "+r.peak+" in "+r.peakMonth+"; latest sample value is "+r.latest+".</div>")});
 ins.push('<div class="insight">Reminder: these insights are computed from the embedded <b>sample</b> dataset, not live Google data.</div>');
 $("insights").innerHTML=ins.join("");
}
function draw(){
 var c=$("chart");if(!c||!c.getContext)return;var ctx=c.getContext("2d");if(!ctx)return;
 ctx.clearRect(0,0,c.width,c.height);
 ctx.strokeStyle="#d7dee5";ctx.fillStyle="#687b8a";ctx.font="12px Verdana";
 for(var g=0;g<=4;g++){var y=20+g*(c.height-50)/4;ctx.beginPath();ctx.moveTo(44,y);ctx.lineTo(c.width-16,y);ctx.stroke();ctx.fillText(String(100-g*25),10,y+4)}
 if(!selected.length){ctx.fillText("No terms selected",60,60);return}
 var n=parseInt($("range").value,10)||24;
 selected.forEach(function(t,ti){var d=sliceData(t);ctx.strokeStyle=COLORS[ti];ctx.lineWidth=2.5;ctx.beginPath();
  d.forEach(function(v,i){var x=44+i*(c.width-64)/(d.length-1),y=20+(100-v)/100*(c.height-50);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});
  ctx.stroke()});
 ctx.fillStyle="#687b8a";ctx.fillText(MONTHS[24-n],44,c.height-8);ctx.fillText(MONTHS[23],c.width-90,c.height-8);
}
$("addBtn").addEventListener("click",function(){
 var t=$("term").value.trim().toLowerCase();
 if(!t){$("err").textContent="Type a term first.";return}
 if(!DATA[t]){$("err").textContent='"'+t+'" is not in the embedded sample dataset. Available: '+Object.keys(DATA).join(", ")+".";return}
 if(selected.indexOf(t)>-1){$("err").textContent=t+" is already selected.";return}
 toggle(t);
});
$("range").addEventListener("change",render);
$("clearBtn").addEventListener("click",function(){selected=[];save();render()});
render();
