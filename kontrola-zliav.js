javascript:(function(){
if(window.__dc){window.__dc();return;}
var P=String.fromCharCode(37),st=['ZĽAVNENÚ (aktuálnu) cenu','VÝŠKU ZĽAVY (v '+P+' alebo v €) - Enter = dopísať ručne','PÔVODNÚ cenu (pred zľavou)'],col=['green','blue','red'],i=0,v=[],els=[],last=null,b=document.createElement('div');
b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:2147483647;background:black;color:white;font:16px/1.4 sans-serif;padding:10px;text-align:center';
function show(){b.textContent='Krok '+(i+1)+'/3: klikni na '+st[i]+' (Esc = zrušiť)';}
function num(s){var m=String(s).replace(/\u00a0/g,' ').match(/\d[\d\s.,]*/);if(!m)return NaN;var x=m[0].replace(/\s/g,'').replace(/[.,]+$/,''),c=x.split(',').length-1,d=x.split('.').length-1;
if(c&&d){if(x.lastIndexOf(',')>x.lastIndexOf('.'))x=x.replace(/\./g,'').replace(',','.');else x=x.replace(/,/g,'');}
else if(c){x=c>1?x.replace(/,/g,''):x.replace(',','.');}
else if(d){if(d>1||/\.\d{3}$/.test(x))x=x.replace(/\./g,'');}
return parseFloat(x);}
function over(e){if(b.contains(e.target))return;if(last&&els.indexOf(last)<0)last.style.outline='';last=e.target;if(els.indexOf(last)<0)last.style.outline='2px dashed orange';}
function click(e){if(b.contains(e.target))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var t=e.target;v[i]=(t.innerText||t.textContent||'').trim();t.style.outline='3px solid '+col[i];els.push(t);i++;if(i<3){show();}else{setTimeout(done,60);}}
function key(e){if(e.key==='Escape'){stop();}else if(e.key==='Enter'&&i===1){e.preventDefault();e.stopPropagation();var a=prompt('Zadajte výšku zľavy (napr. 23 '+P+' alebo 300 €).\nAk zľava nie je uvedená, nechajte prázdne:','');if(a===null)return;a=a.trim();if(a===''){v[1]=null;}else{if(a.indexOf(P)<0&&a.indexOf('€')<0&&/eur/i.test(a)===false){var q=confirm('Zadali ste "'+a+'" bez jednotky.\nOK = je to v '+P+'\nZrušiť = je to suma v €');a=q?a+' '+P:a+' €';}v[1]=a;}i++;show();}}
function stop(){document.removeEventListener('mouseover',over,true);document.removeEventListener('click',click,true);document.removeEventListener('keydown',key,true);if(last)last.style.outline='';els.forEach(function(x){x.style.outline='';});b.remove();delete window.__dc;}
function f(x){return x.toFixed(2);}
function done(){var S=num(v[0]),O=num(v[2]),hasD=v[1]!==null&&v[1]!==undefined,D=hasD?num(v[1]):null,pct=hasD&&v[1].indexOf(P)>-1,r=[];
if(isNaN(S)||isNaN(O)||(hasD&&isNaN(D))){alert('Nepodarilo sa prečítať čísla. Načítané texty:\n'+v.join(' | '));stop();return;}
var real=(1-S/O)*100,amt=O-S;
r.push('Zľavnená cena: '+f(S),'Pôvodná cena: '+f(O));
if(hasD)r.push('Uvádzaná zľava: '+D+(pct?' '+P:' (suma)'));
r.push('Reálna zľava: '+f(amt)+' ('+f(real)+' '+P+')');
var ok=true,msg;
if(S>=O){ok=false;msg='CHYBA: zľavnená cena nie je nižšia ako pôvodná.';}
else if(hasD&&pct){var dd=Math.abs(real-D);r.push('Očakávaná zľavnená cena: '+f(O*(1-D/100)));if(dd<=0.501)msg='OK: zľava sedí (v rámci zaokrúhlenia).';else if(dd<=1)msg='POZOR: odchýlka do 1 p. b., možno zaokrúhlenie - skontrolujte.';else{ok=false;msg='NESÚHLASÍ: reálna zľava je '+f(real)+' '+P+', nie '+D+' '+P+'.';}}
else if(hasD){r.push('Očakávaná zľavnená cena: '+f(O-D));if(Math.abs(amt-D)<=0.011)msg='OK: suma zľavy sedí.';else{ok=false;msg='NESÚHLASÍ: reálna zľava je '+f(amt)+', nie '+f(D)+'.';}}
else msg='Zľava nebola zadaná - zobrazená len reálna zľava.';
alert((ok?'✔ ':'✘ ')+msg+'\n\n'+r.join('\n'));stop();}
window.__dc=stop;
document.addEventListener('mouseover',over,true);document.addEventListener('click',click,true);document.addEventListener('keydown',key,true);
document.body.appendChild(b);show();
})();
