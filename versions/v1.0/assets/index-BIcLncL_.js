(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ie=e=>440*2**((e-69)/12),e=class{c=null;out;sfx;mus;echo;wet;noise;last=new Map;mood=`off`;step=0;next=0;timer=0;sound=.9;music=.55;wake(){if(!this.c){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.c=new e,n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,n.connect(t.destination),this.out=t.createGain(),this.out.connect(n),this.sfx=t.createGain(),this.mus=t.createGain(),this.sfx.connect(this.out),this.mus.connect(this.out),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=t.createBuffer(2,t.sampleRate*1.8,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}this.echo=t.createConvolver(),this.echo.buffer=i,this.wet=t.createGain(),this.wet.gain.value=.22,this.echo.connect(this.wet),this.wet.connect(this.out),this.volumes(),this.timer=window.setInterval(()=>this.play(),60)}this.c.state!==`running`&&this.c.resume().catch(()=>void 0)}volumes(){this.c&&(this.sfx.gain.value=this.sound*.8,this.mus.gain.value=this.music*.55)}pause(e){this.c&&(e?this.c.suspend():this.c.resume()).catch(()=>void 0)}stop(){clearInterval(this.timer),this.c?.close(),this.c=null}tone(e,t,n,r,i=`sine`,a=e,o=this.sfx,s=.004,c=!1){let l=this.c,u=l.createOscillator(),d=l.createGain();u.type=i,u.frequency.setValueAtTime(e,t),a!==e&&u.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+n),d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(r,t+s),d.gain.exponentialRampToValueAtTime(1e-4,t+n),u.connect(d),d.connect(o),c&&d.connect(this.echo),u.start(t),u.stop(t+n+.02)}hiss(e,t,n,r,i,a=i,o=1,s=this.sfx,c=.003){let l=this.c,u=l.createBufferSource(),d=l.createBiquadFilter(),f=l.createGain();u.buffer=this.noise,u.loop=!0,d.type=r,d.Q.value=o,d.frequency.setValueAtTime(i,e),d.frequency.exponentialRampToValueAtTime(Math.max(30,a),e+t),f.gain.setValueAtTime(1e-4,e),f.gain.linearRampToValueAtTime(n,e+c),f.gain.exponentialRampToValueAtTime(1e-4,e+t),u.connect(d),d.connect(f),f.connect(s),u.start(e,Math.random()*.8),u.stop(e+t+.02)}brass(e,t,n,r,i,a=!0){let o=this.c,s=o.createGain(),c=o.createBiquadFilter();c.type=`lowpass`,c.Q.value=1.2,c.frequency.setValueAtTime(ie(e)*1.5,t),c.frequency.linearRampToValueAtTime(ie(e)*5.5,t+.07),c.frequency.linearRampToValueAtTime(ie(e)*3,t+n),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(r,t+.05),s.gain.setValueAtTime(r*.8,t+n*.7),s.gain.linearRampToValueAtTime(1e-4,t+n);for(let r of[-6,5]){let i=o.createOscillator();i.type=`sawtooth`,i.frequency.setValueAtTime(ie(e),t),i.detune.value=r,i.connect(c),i.start(t),i.stop(t+n+.03)}c.connect(s),s.connect(i),a&&s.connect(this.echo)}clang(e,t,n,r){for(let[i,a]of[[1,1],[1.48,.7],[2.33,.55],[3.07,.35],[4.6,.22]])this.tone(n*i*(.98+Math.random()*.04),e,r*(1.1-i*.13),t*a*.3,`triangle`,n*i,this.sfx,.001,!0);this.hiss(e,.05,t*.5,`highpass`,4500)}drum(e,t,n,r){this.tone(n,e,.3,t,`sine`,n*.45,r,.002),this.hiss(e,.07,t*.35,`lowpass`,900,200,1,r)}fx(e,t=0,n=0){let r=this.c;if(!r||r.state!==`running`||this.sound<=0)return;let i=r.currentTime+.001,a={swing:.05,hit:.045,kill:.07,shoot:.05,block:.05,coin:.035,gatehit:.09,slam:.07,hoof:.05}[e]??.03;if(i-(this.last.get(e)??-9)<a)return;this.last.set(e,i);let o=Math.max(0,1-t)**1.5,s=.92+Math.random()*.16;if(!(o<.03))switch(e){case`swing`:this.hiss(i,n===3?.26:.16,.3*o,`bandpass`,700*s,2600,1.4,this.sfx,.04);break;case`hit`:this.hiss(i,.09,.55*o,`lowpass`,2400,300),this.tone(170*s,i,.12,.5*o,`triangle`,70),Math.random()<.4&&this.clang(i,.16*o,900*s,.18);break;case`heavy`:this.hiss(i,.2,.8*o,`lowpass`,1800,120),this.tone(120,i,.28,.9*o,`sine`,38),this.clang(i,.3*o,620,.35);break;case`block`:this.clang(i,.55*o,700*s,.3),this.tone(150,i,.1,.4*o,`triangle`,80);break;case`parry`:this.clang(i,.95,1250,.9),this.tone(1900,i,.5,.16,`sine`,2600,this.sfx,.002,!0);break;case`guardbreak`:this.hiss(i,.3,.6*o,`bandpass`,1200,200,.8),this.clang(i,.4*o,380,.4);break;case`hurt`:this.tone(210*s,i,.2,.5,`sawtooth`,90),this.hiss(i,.12,.5,`lowpass`,900,200);break;case`kill`:this.tone(260*s,i,.3,.24*o,`sawtooth`,75),this.hiss(i+.12,.16,.3*o,`lowpass`,600,120);break;case`shoot`:this.tone(320*s,i,.09,.22*o,`triangle`,150),this.hiss(i,.18,.18*o,`bandpass`,2600,900,2);break;case`throw`:this.hiss(i,.3,.4,`bandpass`,900,2400,2,this.sfx,.05);break;case`stick`:this.hiss(i,.05,.4*o,`lowpass`,1300),this.tone(240,i,.07,.3*o,`triangle`,120);break;case`bolt`:this.tone(90,i,.25,.8*o,`sawtooth`,45),this.hiss(i,.35,.5*o,`bandpass`,500,2200,1),this.clang(i,.2*o,300,.2);break;case`boom`:this.tone(95,i,.8,+o,`sine`,26),this.hiss(i,.8,.95*o,`lowpass`,1600,60);break;case`slam`:this.tone(85,i,.4,.9*o,`sine`,32),this.hiss(i,.3,.55*o,`lowpass`,700,80);break;case`coin`:this.tone(1245*(1+n%5*.06),i,.07,.17,`square`),this.tone(1661*(1+n%5*.06),i+.05,.16,.15,`square`);break;case`gem`:[1318,1661,1975,2637].forEach((e,t)=>this.tone(e,i+t*.055,.25,.15,`triangle`,e,this.sfx,.003,!0));break;case`bread`:[523,659,784].forEach((e,t)=>this.tone(e,i+t*.07,.22,.22,`triangle`));break;case`chest`:[523,659,784,1046,1318].forEach((e,t)=>this.tone(e,i+.12+t*.075,.4,.2,`triangle`,e,this.sfx,.004,!0)),this.hiss(i,.25,.3,`bandpass`,300,900,4);break;case`gatehit`:this.tone(n>30?75:130,i,n>30?.5:.2,(n>30?1:.4)*o,`sine`,40),this.hiss(i,.14,.5*o,`lowpass`,1100,200);break;case`gatebreak`:this.tone(80,i,1.1,1,`sine`,25),this.hiss(i,1,.9,`lowpass`,2400,90);for(let e=0;e<8;e++)this.hiss(i+.08+Math.random()*.7,.06,.6,`bandpass`,500+Math.random()*900,300,2);this.horn(i+.5);break;case`hoof`:this.tone(150*s,i,.06,.26,`triangle`,60),this.hiss(i,.05,.2,`lowpass`,900,200);break;case`whistle`:this.tone(1500,i,.16,.22,`sine`,2300,this.sfx,.02,!0),this.tone(2300,i+.18,.3,.22,`sine`,1700,this.sfx,.02,!0);break;case`mount`:case`neigh`:for(let e=0;e<7;e++)this.tone(760-e*48+e%2*130,i+e*.055,.075,.13,`sawtooth`,640-e*45);break;case`jump`:this.hiss(i,.25,.25,`bandpass`,400,1300,1,this.sfx,.06);break;case`land`:this.tone(100,i,.16,.6,`sine`,45),this.hiss(i,.12,.35,`lowpass`,700,150);break;case`roll`:this.hiss(i,.28,.24,`bandpass`,500,900,.8,this.sfx,.08);break;case`fury`:this.tone(60,i,1.2,.9,`sawtooth`,240),this.hiss(i,1.1,.7,`bandpass`,300,3200,.8,this.sfx,.3),this.brass(57,i,1,.24,this.sfx),this.brass(64,i+.12,.9,.2,this.sfx);break;case`order`:this.brass(n===1?67:62,i,.16,.2,this.sfx),this.brass(n===1?74:n===2?57:65,i+.17,.34,.22,this.sfx);break;case`horn`:this.horn(i);break;case`equip`:this.clang(i,.5,820,.4),this.tone(220,i,.1,.3,`triangle`,110);break;case`buy`:for(let e=0;e<5;e++)this.tone(1245+e*140,i+e*.05,.1,.13,`square`);this.tone(2490,i+.27,.35,.14,`square`);break;case`boon`:[659,784,988,1318,1568].forEach((e,t)=>this.tone(e,i+t*.06,.45,.16,`triangle`,e,this.sfx,.004,!0)),this.brass(64,i,.6,.16,this.sfx);break;case`record`:[72,76,79,84].forEach((e,t)=>{this.brass(e,i+t*.14,t===3?1.1:.16,.24,this.sfx)}),this.fx(`cheer`);break;case`zap`:this.hiss(i,.18,.5*o,`bandpass`,5200,1400,3),this.tone(1800,i,.16,.2*o,`sawtooth`,160);break;case`bossin`:this.brass(45,i,1.3,.34,this.sfx),this.brass(46,i+.02,1.3,.22,this.sfx),this.brass(39,i+.65,1.5,.36,this.sfx),this.drum(i,1,80,this.sfx),this.drum(i+.65,1,70,this.sfx);break;case`roar`:this.tone(130,i,.8,.45*o,`sawtooth`,58),this.tone(97,i,.8,.4*o,`square`,46),this.hiss(i,.7,.45*o,`bandpass`,700,220,1.5,this.sfx,.08);break;case`cheer`:for(let e=0;e<5;e++)this.hiss(i+e*.07,1.6,.12,`bandpass`,600+e*330,800+e*300,3,this.sfx,.3);break;case`down`:this.tone(220,i,.9,.4,`sawtooth`,50),this.drum(i+.2,.9,70,this.sfx);break;case`click`:this.tone(620,i,.05,.18,`triangle`,880),this.hiss(i,.02,.12,`highpass`,3e3);break;case`no`:this.tone(170,i,.14,.24,`square`,130),this.tone(130,i+.13,.2,.24,`square`,100);break;case`win`:[[67,0,.22],[67,.22,.16],[67,.38,.16],[72,.55,.5],[71,1.05,.2],[72,1.25,.2],[74,1.45,.24],[76,1.7,1.4]].forEach(([e,t,n])=>{this.brass(e,i+t,n,.26,this.sfx),this.brass(e-12,i+t,n,.2,this.sfx),n>.4&&this.brass(e-5,i+t,n,.16,this.sfx),this.drum(i+t,.5,90,this.sfx)}),this.fx(`cheer`);break;case`lose`:[[62,0,.5],[60,.5,.5],[57,1,.5],[50,1.5,1.6]].forEach(([e,t,n])=>this.brass(e,i+t,n,.22,this.sfx))}}horn(e){this.brass(50,e,.4,.26,this.sfx),this.brass(57,e+.36,.9,.3,this.sfx),this.brass(45,e+.36,.9,.2,this.sfx)}setMood(e){e!==this.mood&&(this.mood=e,this.step=0,this.c&&(this.next=this.c.currentTime+.12))}play(){let e=this.c;if(!e||e.state!==`running`||this.mood===`off`||this.mood===`win`||this.music<=0)return;let t=60/{camp:84,hall:66,battle:116,boss:132}[this.mood]/4;for(this.next<e.currentTime&&(this.next=e.currentTime+.05);this.next<e.currentTime+.2;)this.beat(this.step++,this.next,t),this.next+=t}pluck(e,t,n){this.tone(ie(e),t,1.1,n,`triangle`,ie(e),this.mus,.003,!0),this.tone(ie(e)*2,t,.5,n*.35,`sine`,ie(e)*2,this.mus,.002),this.tone(ie(e)*3.01,t,.2,n*.16,`sine`,ie(e)*3,this.mus,.001)}beat(e,t,n){let r=Math.floor(e/16),i=e%16,a=this.mus;if(this.mood===`hall`){let e=[[50,57,62,65],[46,53,62,65],[48,55,60,64],[45,52,61,64]][r%4],o=[`F...E.D.`,`D...F.G.`,`G...E.C.`,`A.......`][r%4],s={C:72,D:74,E:76,F:77,G:79,A:73};if(i===0){for(let r of e)this.brass(r,t,n*15.5,.05,a);this.drum(t,.3,62,a)}if(i%2==0){let n=s[o[i/2]];n&&r%8>1&&this.pluck(n,t,.17),this.pluck(e[i/2%4],t,.1)}return}if(this.mood===`camp`){let e=[50,50,48,45,50,53,48,50],o=[`5.4.2.0.2.4.5.7.`,`9.7.5.4.5...0...`,`4.2.0.2.4.7.4.2.`,`0...-.2.4.5.4...`,`5.7.9.C.9.7.5.4.`,`9.C.E.C.9.7.9...`,`7.5.4.2.4.5.4.2.`,`0.......5.......`],s={0:0,2:2,4:3,5:5,7:7,9:9,C:12,E:14},c=e[r%8],l=o[r%8][i];l in s&&this.pluck(62+s[l],t,.21),i%4==0&&this.pluck(c+[0,7,12,7][i/4],t,.17),i===0&&(this.brass(c-12,t,n*15,.045,a),this.drum(t,.3,75,a)),i===10&&this.drum(t,.16,95,a),i%4==2&&this.hiss(t,.05,.05,`highpass`,6500,6500,1,a);return}let o=this.mood===`boss`,s=(o?[38,38,39,38,41,39,38,37]:[38,38,36,38,41,41,43,36])[r%8],c=o?`x..xx.x.x..xx.xx`:`x...x.x.x...x.xx`,l=o?`..x..x...x.x..x.`:`..x....x..x..x..`;if(c[i]===`x`&&this.drum(t,.62,78,a),l[i]===`x`&&this.drum(t,.32,140,a),(i===4||i===12)&&this.hiss(t,.16,.26,`bandpass`,1700,900,.7,a),i%2==0&&this.hiss(t,.03,.06,`highpass`,7e3,7e3,1,a),i%2==0&&this.tone(ie(s+(i%8==6?12:0)),t,n*1.8,.2,`sawtooth`,ie(s),this.low()),o?i%8==0:i===0)for(let e of o?[12,13,19]:[12,19,24])this.brass(s+e,t,n*(o?3:5),.055,a);let u=o?[`A.A.AB..A.8.7...`,`A.A.AB..D.B.A...`,`D...B.A.8.A.B...`,`A.......7.8.7...`]:[`5...7.8.A...8.7.`,`5...3.5.0.......`,`5...7.8.A.C.D...`,`C.A.8.7.5.......`];if(r%8>=(o?2:4)||r>8){let e=u[r%4][i],o=`0123456789ABCDEF`.indexOf(e);o>=0&&this.brass(57+o,t,n*(i%4==0?3:1.8),.1,a)}}lowF=null;low(){return this.lowF||(this.lowF=this.c.createBiquadFilter(),this.lowF.type=`lowpass`,this.lowF.frequency.value=420,this.lowF.connect(this.mus)),this.lowF}},re=[`weapon`,`helmet`,`armor`,`shield`,`cape`,`horse`,`barding`,`color`],t=(e,t,n,r,i={})=>({id:t,slot:e,name:n,price:r,...i}),i=[t(`weapon`,`gladius`,`Gladius`,0,{dmg:16}),t(`weapon`,`spatha`,`Long sword`,250,{dmg:19}),t(`weapon`,`axe`,`Gaul axe`,450,{dmg:22,need:`gauls`}),t(`weapon`,`scimitar`,`Scimitar`,700,{dmg:25,need:`carthage`}),t(`weapon`,`khopesh`,`Khopesh`,950,{dmg:27,need:`egypt`}),t(`weapon`,`trident`,`Trident`,1200,{dmg:29}),t(`weapon`,`hammer`,`War hammer`,1500,{dmg:32}),t(`weapon`,`bigaxe`,`Viking axe`,1900,{dmg:35,need:`vikings`}),t(`weapon`,`ice`,`Ice sword`,2500,{dmg:36,power:`ice`,need:`vikings`}),t(`weapon`,`flame`,`Fire sword`,3e3,{dmg:38,power:`fire`,need:`persia`}),t(`weapon`,`lightning`,`Sword of Jupiter`,4500,{dmg:44,power:`lightning`,need:`dark`}),t(`helmet`,`legion`,`Legion helmet`,0),t(`helmet`,`centurion`,`Centurion helmet`,150,{hp:10}),t(`helmet`,`gladiator`,`Gladiator helmet`,300,{hp:18}),t(`helmet`,`wolf`,`Wolf head`,350,{hp:21,need:`bandits`}),t(`helmet`,`horned`,`Horned helmet`,450,{hp:24,need:`gauls`}),t(`helmet`,`winged`,`Winged helmet`,650,{hp:30}),t(`helmet`,`nemes`,`Pharaoh cloth`,750,{hp:33,need:`egypt`}),t(`helmet`,`corinth`,`Spartan helmet`,900,{hp:38,need:`sparta`}),t(`helmet`,`laurel`,`Golden laurel`,1e3,{hp:36,fury:.1}),t(`helmet`,`turban`,`Shah turban`,1100,{hp:42,need:`persia`}),t(`helmet`,`lion`,`Lion head`,1400,{hp:46}),t(`helmet`,`skull`,`Skull helmet`,1800,{hp:52,need:`dark`}),t(`helmet`,`dragon`,`Dragon helmet`,2500,{hp:60}),t(`helmet`,`sun`,`Sun helmet`,3200,{hp:70,need:`dark`}),t(`helmet`,`crown`,`Crown of the king`,0,{hp:80,need:`king`}),t(`armor`,`bands`,`Legion armor`,0),t(`armor`,`chain`,`Chain mail`,300,{hp:20}),t(`armor`,`scales`,`Scale armor`,600,{hp:34}),t(`armor`,`fur`,`Bear fur`,750,{hp:40,need:`gauls`}),t(`armor`,`bronze`,`Bronze armor`,1e3,{hp:50}),t(`armor`,`spartan`,`Spartan armor`,1500,{hp:62,need:`sparta`}),t(`armor`,`plate`,`Knight armor`,2200,{hp:78}),t(`armor`,`black`,`Night armor`,2900,{hp:90,need:`dark`}),t(`armor`,`gold`,`Golden armor`,4e3,{hp:105}),t(`shield`,`scutum`,`Legion shield`,0,{guard:60}),t(`shield`,`round`,`Round shield`,200,{guard:72}),t(`shield`,`wood`,`Gaul shield`,350,{guard:82,need:`gauls`}),t(`shield`,`hoplon`,`Spartan shield`,900,{guard:100,need:`sparta`}),t(`shield`,`tower`,`Tower shield`,1100,{guard:110}),t(`shield`,`lionshield`,`Lion shield`,1600,{guard:125}),t(`shield`,`spiked`,`Spiked shield`,2100,{guard:138,need:`dark`}),t(`shield`,`sunshield`,`Sun shield`,3e3,{guard:155}),t(`cape`,`red`,`Red cape`,0),t(`cape`,`blue`,`Blue cape`,100,{fury:.05}),t(`cape`,`purple`,`Purple cape`,200,{fury:.1}),t(`cape`,`white`,`White cape`,200,{fury:.1}),t(`cape`,`furcape`,`Winter cape`,600,{fury:.22,need:`vikings`}),t(`cape`,`eagle`,`Eagle cape`,1200,{fury:.35}),t(`cape`,`shadow`,`Shadow cape`,1700,{fury:.5,need:`dark`}),t(`cape`,`wings`,`Wings of Victory`,3e3,{fury:.75}),t(`horse`,`brown`,`Brown horse`,0,{speed:13}),t(`horse`,`midnight`,`Black horse`,250,{speed:13.6}),t(`horse`,`snow`,`White horse`,500,{speed:14.1}),t(`horse`,`sand`,`Desert horse`,750,{speed:14.6,need:`egypt`}),t(`horse`,`zebra`,`Zebra`,1e3,{speed:14.8}),t(`horse`,`unicorn`,`Unicorn`,1700,{speed:15.4}),t(`horse`,`pegasus`,`Pegasus`,2800,{speed:16.1}),t(`horse`,`inferno`,`Fire horse`,4200,{speed:17,need:`dark`}),t(`barding`,`saddle`,`Saddle`,0),t(`barding`,`mail`,`Steel horse armor`,400,{trample:12}),t(`barding`,`golden`,`Golden horse armor`,1500,{trample:24}),t(`barding`,`dark`,`Night horse armor`,2500,{trample:36,need:`dark`}),t(`color`,`c-red`,`Roman red`,0),t(`color`,`c-blue`,`Sea blue`,60),t(`color`,`c-green`,`Forest green`,60),t(`color`,`c-orange`,`Sunset orange`,60),t(`color`,`c-white`,`Snow white`,120),t(`color`,`c-black`,`Night black`,120),t(`color`,`c-purple`,`Royal purple`,200),t(`color`,`c-gold`,`Pure gold`,400)],a=new Map(i.map(e=>[e.id,e])),o=e=>e===void 0?void 0:a.get(e),s=e=>i.find(t=>t.slot===e);function c(e,t,n){let r=o(t[e]);return r&&r.slot===e&&(n.includes(r.id)||r.price===0&&!r.need)?r:s(e)}function l(e){let t={maxHp:100,dmg:16,guard:60,horseSpeed:13,furyGain:1,pilumDmg:38,pilums:4,trample:0,power:null};for(let n of e)t.maxHp+=n.hp??0,t.furyGain+=n.fury??0,t.trample+=n.trample??0,n.dmg&&(t.dmg=n.dmg),n.guard&&(t.guard=n.guard),n.speed&&(t.horseSpeed=n.speed),n.power&&(t.power=n.power);return t.pilumDmg=22+t.dmg,t}var u=(e,t)=>l(re.map(n=>c(n,e,t))),d=()=>l([]),f={legion:{name:`Legionaries`,text:`Two more soldiers with swords`,add:2,from:8,prices:[120,220,360,560]},archers:{name:`Archers`,text:`Two more soldiers with bows`,add:2,from:2,prices:[150,300,500]},riders:{name:`Riders`,text:`Two more soldiers on horses`,add:2,from:0,prices:[300,600,900]},level:{name:`Training`,text:`All your soldiers get stronger`,add:1,from:1,prices:[250,500,900,1400,2e3]}},p=(e,t)=>Math.max(0,Math.round((e[t]-f[t].from)/f[t].add)),m=(e,t)=>f[t].prices[p(e,t)]??null,h=()=>({v:1,gold:0,stars:{},owned:[],worn:{},army:{legion:8,archers:2,riders:0,level:1},best:{normal:0,hard:0},hard:!1,sound:.9,music:.55,sens:1,shake:!0,seen:[],king:!1,kills:0,castles:0}),g=`roman-raider`,_=(e,t,n=0,r=1e9)=>typeof e==`number`&&Number.isFinite(e)?Math.min(r,Math.max(n,e)):t,v=e=>Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))]:[],y=(e,t)=>e&&typeof e==`object`?Object.fromEntries(Object.entries(e).filter(e=>t(e[1]))):{};function b(e){let t=h(),n;try{let r=JSON.parse(e??``);if(!r||typeof r!=`object`||Array.isArray(r))return t;n=r}catch{return t}let r=n.army??{},i=n.best??{};return{...n,v:1,gold:Math.floor(_(n.gold,0)),stars:y(n.stars,e=>typeof e==`number`),owned:v(n.owned),worn:y(n.worn,e=>typeof e==`string`),army:{legion:_(r.legion,t.army.legion,0,24),archers:_(r.archers,t.army.archers,0,10),riders:_(r.riders,t.army.riders,0,8),level:_(r.level,1,1,6)},best:{normal:_(i.normal,0),hard:_(i.hard,0)},hard:n.hard===!0,sound:_(n.sound,t.sound,0,1),music:_(n.music,t.music,0,1),sens:_(n.sens,1,.3,2.5),shake:n.shake!==!1,seen:v(n.seen),king:n.king===!0,kills:_(n.kills,0),castles:_(n.castles,0)}}var x=(e,t,n)=>e<t?t:e>n?n:e,S=(e,t,n)=>e+(t-e)*n,C=Math.PI*2,w=(e,t)=>{let n=(t-e)%C;return n>Math.PI?n-=C:n<-Math.PI&&(n+=C),n},T=(e,t,n)=>e+x(w(e,t),-n,n),E=(e,t,n,r)=>Math.hypot(e-n,t-r),D=class{s;constructor(e){this.s=e>>>0}next(){this.s=this.s+0x6d2b79f5|0;let e=Math.imul(this.s^this.s>>>15,1|this.s);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}pick(e){return e[this.int(e.length)]}chance(e){return this.next()<e}},O=[`rome`,`night`,`coast`,`snow`],k=(e=0)=>({id:`forever`,type:`endless`,king:2,name:`Your Kingdom`,empire:`Dark`,theme:O[e%O.length],level:5,gold:0,boss:null,words:`All the empires want your crown. Protect the golden eagle of Rome! After each wave, Rome sends you a gift. How long will your kingdom stand?`,rings:[{hw:28,z0:0,z1:52,gateHp:1800}],groups:[],wallBows:0,barricades:[{x:-16,z:-28,hw:5},{x:16,z:-28,hw:5}],chests:[],pots:[{x:-8,z:-26},{x:9,z:-24},{x:-22,z:-40},{x:24,z:-38}],ram:!1,waves:[]}),A=[{empire:`Gauls`,boss:`vercan`,kinds:[`sword`,`spear`,`bow`]},{empire:`Carthage`,boss:`hanno`,kinds:[`spear`,`horseman`,`elephant`]},{empire:`Egypt`,boss:`khefru`,kinds:[`sword`,`bow`,`horseman`]},{empire:`Sparta`,boss:`leonax`,kinds:[`shield`,`spear`,`brute`]},{empire:`Vikings`,boss:`ragnar`,kinds:[`sword`,`brute`,`bow`]},{empire:`Persia`,boss:`daraxes`,kinds:[`horseman`,`bow`,`elephant`]},{empire:`Dark`,boss:`malachar`,kinds:[`shield`,`brute`,`siege`]}],j={sword:1,spear:1.2,bow:1.3,shield:1.8,horseman:2.2,brute:4,siege:5,elephant:8},ee=26,M={siege:2,elephant:2,brute:4,horseman:7,bow:7},te=(e,t=!1)=>Math.round((e*35+Math.floor(e/5)*100)*(t?1.5:1)),ne=[{id:`legion`,name:`Fresh legion`,text:`4 more legionaries`,most:4},{id:`archers`,name:`Sharp eyes`,text:`3 more archers`,most:3},{id:`riders`,name:`Thunder of hooves`,text:`2 more riders`,most:3},{id:`drill`,name:`Hard training`,text:`Your soldiers are 25 % stronger`,most:5},{id:`blade`,name:`Blade of Mars`,text:`Your sword is 18 % stronger`,most:8},{id:`heart`,name:`Heart of a lion`,text:`20 % more life, and you are healed`,most:8},{id:`shield`,name:`Iron arm`,text:`Your shield holds 30 % more`,most:4},{id:`gate`,name:`Stone and oak`,text:`The gate is new and 25 % stronger`,most:6},{id:`spears`,name:`Rain of spears`,text:`2 more spears, and each hits 25 % harder`,most:4},{id:`fury`,name:`Anger of Jupiter`,text:`Fury is full and fills 25 % faster`,most:4},{id:`hooves`,name:`Heavy horseshoes`,text:`Your horse hits much harder`,most:4},{id:`life`,name:`Second chance`,text:`1 more life`,most:2},{id:`eagle`,name:`Wings of gold`,text:`The eagle is healed and 25 % stronger`,most:4}],n=[{x:-9,z:-34,hw:4},{x:10,z:-32,hw:4}],r=[{x:-15,z:-34,hw:4},{x:10,z:-32,hw:4}],ae=[{id:`bandits`,type:`raid`,king:0,name:`The Bandit Fort`,empire:`Bandits`,theme:`forest`,level:1,gold:120,boss:`grix`,words:`Bandits stole our gold and hide behind a wooden wall. Take your horse and your men, break the gate, and bring my gold home!`,rings:[{hw:24,z0:0,z1:52,gateHp:480}],groups:[{x:0,z:-46,kinds:{sword:4}},{x:-14,z:-24,kinds:{sword:3,bow:1}},{x:13,z:-16,kinds:{sword:2,spear:2}},{x:-9,z:14,kinds:{sword:4}},{x:11,z:20,kinds:{spear:2,bow:2,sword:1}},{x:0,z:27,kinds:{brute:1,sword:3}},{x:-14,z:34,kinds:{sword:3,spear:2}}],wallBows:2,barricades:n,chests:[{x:34,z:-28},{x:-36,z:8},{x:19,z:44}],pots:[{x:5,z:-17},{x:-12,z:-21},{x:-13,z:16},{x:14,z:24}],ram:!1,waves:[]},{id:`gauls`,type:`raid`,king:0,name:`The Gaul Castle`,empire:`Gauls`,theme:`forest`,level:2,gold:180,boss:`vercan`,words:`You did well! Now the Gauls burn our villages. Their castle has walls of stone. This time you get a battering ram. Guard it well!`,rings:[{hw:26,z0:0,z1:56,gateHp:700}],groups:[{x:-8,z:-50,kinds:{sword:4,spear:1}},{x:14,z:-34,kinds:{sword:3,bow:2}},{x:-16,z:-20,kinds:{shield:1,sword:3}},{x:10,z:-12,kinds:{spear:3,bow:1}},{x:-10,z:16,kinds:{shield:2,bow:2}},{x:13,z:18,kinds:{sword:4,spear:1}},{x:2,z:30,kinds:{brute:1,sword:3}},{x:-16,z:38,kinds:{spear:3,bow:1}}],wallBows:4,barricades:[{x:-13,z:-40,hw:4},{x:14,z:-22,hw:4}],chests:[{x:-38,z:-34},{x:40,z:22},{x:-21,z:48}],pots:[{x:-13,z:-17},{x:7,z:-10},{x:10,z:21},{x:-7,z:19}],ram:!0,waves:[]},{id:`night`,type:`defend`,king:0,name:`The Night Attack`,empire:`Bandits`,theme:`night`,level:3,gold:260,boss:`grix2`,words:`Wake up! Grix is back, and he brings all his friends. They climb the hill to my castle. Stay close to the gate and protect me!`,rings:[{hw:26,z0:0,z1:50,gateHp:900}],groups:[],wallBows:0,barricades:[{x:-15,z:-26,hw:5},{x:15,z:-26,hw:5}],chests:[],pots:[{x:-6,z:-22},{x:7,z:-24},{x:-20,z:-34},{x:21,z:-36}],ram:!1,waves:[{kinds:{sword:8}},{kinds:{sword:6,spear:3,bow:3}},{kinds:{horseman:3,shield:2,sword:5}},{kinds:{brute:1,sword:5,bow:2},boss:`grix2`}]},{id:`carthage`,type:`raid`,king:0,name:`The Elephants of Carthage`,empire:`Carthage`,theme:`coast`,level:4,gold:320,boss:`hanno`,words:`Over the sea lies Carthage. Its soldiers ride on elephants! Run away from their big feet, and hit them from the side.`,rings:[{hw:28,z0:0,z1:60,gateHp:1e3}],groups:[{x:0,z:-48,kinds:{sword:4,spear:2}},{x:-18,z:-34,kinds:{horseman:2,sword:2}},{x:14,z:-26,kinds:{elephant:1,spear:2}},{x:-12,z:-14,kinds:{shield:2,bow:3}},{x:-12,z:16,kinds:{sword:4,bow:2}},{x:14,z:18,kinds:{shield:2,spear:3}},{x:4,z:32,kinds:{brute:1,sword:4}},{x:-16,z:38,kinds:{spear:3,bow:2}}],wallBows:4,barricades:r,chests:[{x:42,z:-40},{x:-42,z:30},{x:23,z:50}],pots:[{x:9,z:-28},{x:-9,z:-11},{x:-9,z:19},{x:11,z:22},{x:7,z:30}],ram:!0,waves:[]},{id:`egypt`,type:`raid`,king:1,name:`The Golden Pyramid`,empire:`Egypt`,theme:`desert`,level:5,gold:400,boss:`khefru`,words:`My hair turns gray, but my legion is young! The pharaoh has two walls and a pyramid full of gold. Break both gates.`,rings:[{hw:36,z0:0,z1:88,gateHp:1e3},{hw:23,z0:34,z1:80,gateHp:1100}],groups:[{x:6,z:-46,kinds:{sword:5,bow:1}},{x:-15,z:-30,kinds:{spear:3,shield:2}},{x:16,z:-18,kinds:{horseman:3}},{x:-16,z:14,kinds:{sword:4,bow:2}},{x:17,z:16,kinds:{spear:3,shield:2}},{x:-10,z:48,kinds:{brute:1,sword:3}},{x:11,z:50,kinds:{shield:2,spear:2,bow:2}}],wallBows:4,barricades:[{x:-10,z:-38,hw:4},{x:11,z:-30,hw:4}],chests:[{x:30,z:70},{x:-30,z:70},{x:-44,z:-20}],pots:[{x:-12,z:-27},{x:12,z:-14},{x:-13,z:17},{x:14,z:13},{x:8,z:52}],ram:!1,waves:[]},{id:`siege`,type:`defend`,king:1,name:`The Great Siege`,empire:`Carthage`,theme:`rome`,level:6,gold:480,boss:`rider`,words:`Carthage wants revenge! They bring elephants and machines that throw rocks. A strange black rider leads them. Use the big bows before the gate!`,rings:[{hw:28,z0:0,z1:52,gateHp:1700}],groups:[],wallBows:0,barricades:[{x:-16,z:-28,hw:5},{x:16,z:-28,hw:5}],chests:[],pots:[{x:-8,z:-26},{x:9,z:-24},{x:-22,z:-40},{x:24,z:-38}],ram:!1,waves:[{kinds:{sword:8,spear:3}},{kinds:{siege:1,shield:3,sword:5,bow:3}},{kinds:{elephant:1,horseman:4,spear:4}},{kinds:{siege:2,brute:2,sword:6,bow:3}},{kinds:{shield:3,sword:5},boss:`rider`}]},{id:`sparta`,type:`raid`,king:1,name:`The Shields of Sparta`,empire:`Sparta`,theme:`marble`,level:7,gold:560,boss:`leonax`,words:`The black rider hides in Sparta. Nobody fights better than the Spartans. Break their shields with your third blow!`,rings:[{hw:28,z0:0,z1:60,gateHp:1500}],groups:[{x:0,z:-48,kinds:{shield:3,spear:3}},{x:-17,z:-30,kinds:{sword:4,bow:2}},{x:16,z:-22,kinds:{shield:3,spear:2}},{x:-10,z:-10,kinds:{horseman:2,spear:2}},{x:-13,z:16,kinds:{shield:3,bow:3}},{x:14,z:18,kinds:{spear:4,sword:2}},{x:0,z:30,kinds:{brute:2,shield:2}},{x:17,z:38,kinds:{sword:4,bow:2}}],wallBows:6,barricades:r,chests:[{x:-40,z:-42},{x:44,z:10},{x:-23,z:50}],pots:[{x:-14,z:-27},{x:13,z:-19},{x:-10,z:19},{x:11,z:15},{x:4,z:33}],ram:!0,waves:[]},{id:`vikings`,type:`raid`,king:1,name:`The Ice Giant`,empire:`Vikings`,theme:`snow`,level:8,gold:640,boss:`ragnar`,words:`In the cold north live the Vikings, and a giant is their chief. His sword is made of ice. Bring it home, and put on something warm!`,rings:[{hw:28,z0:0,z1:60,gateHp:1700}],groups:[{x:0,z:-48,kinds:{sword:5,brute:1}},{x:-16,z:-32,kinds:{sword:4,bow:2}},{x:17,z:-24,kinds:{shield:3,spear:2}},{x:-10,z:-12,kinds:{brute:1,sword:3}},{x:-14,z:16,kinds:{sword:5,bow:2}},{x:13,z:18,kinds:{shield:3,spear:3}},{x:0,z:30,kinds:{brute:2,sword:3}},{x:-17,z:40,kinds:{spear:3,bow:3}}],wallBows:4,barricades:r,chests:[{x:38,z:-46},{x:-44,z:16},{x:23,z:50}],pots:[{x:4,z:-45},{x:-13,z:-29},{x:14,z:-21},{x:-11,z:19},{x:10,z:21}],ram:!0,waves:[]},{id:`persia`,type:`raid`,king:2,name:`The Riders of Persia`,empire:`Persia`,theme:`steppe`,level:9,gold:720,boss:`daraxes`,words:`I am old now, and my sword is heavy. You must lead the army alone. The shah has the fastest riders of the world. Stay on your horse!`,rings:[{hw:30,z0:0,z1:62,gateHp:1900}],groups:[{x:0,z:-48,kinds:{horseman:4,sword:2}},{x:-18,z:-32,kinds:{sword:4,bow:3}},{x:17,z:-26,kinds:{elephant:1,spear:3}},{x:-10,z:-12,kinds:{shield:3,spear:2}},{x:-14,z:16,kinds:{sword:5,bow:3}},{x:15,z:18,kinds:{shield:3,spear:3}},{x:0,z:30,kinds:{brute:2,sword:4}},{x:17,z:40,kinds:{horseman:3}}],wallBows:6,barricades:[{x:-15,z:-40,hw:4},{x:12,z:-14,hw:4}],chests:[{x:-44,z:-44},{x:46,z:30},{x:-25,z:52}],pots:[{x:-14,z:-29},{x:13,z:-23},{x:-11,z:19},{x:12,z:21},{x:4,z:33}],ram:!0,waves:[]},{id:`dark`,type:`raid`,king:2,name:`The Dark Emperor`,empire:`Dark`,theme:`dark`,level:10,gold:1e3,boss:`malachar`,words:`Malachar sent them all: the bandits, the elephants, and the black rider. End this war, my friend. Then come back to me. I have something for you.`,rings:[{hw:38,z0:0,z1:92,gateHp:1800},{hw:24,z0:36,z1:84,gateHp:2e3}],groups:[{x:0,z:-48,kinds:{shield:3,sword:4}},{x:-18,z:-30,kinds:{horseman:3,spear:2}},{x:17,z:-20,kinds:{brute:2,bow:2}},{x:-17,z:14,kinds:{sword:4,bow:3}},{x:18,z:16,kinds:{shield:3,spear:3}},{x:-28,z:50,kinds:{brute:1,spear:2}},{x:-11,z:50,kinds:{brute:1,sword:4}},{x:11,z:52,kinds:{shield:3,bow:3}}],wallBows:6,barricades:n,chests:[{x:31,z:78},{x:-31,z:74},{x:46,z:-36}],pots:[{x:-14,z:-27},{x:13,z:-17},{x:-13,z:17},{x:14,z:13},{x:-8,z:53},{x:8,z:49}],ram:!1,waves:[]}],oe=e=>{let t=ae.find(t=>t.id===e);if(!t)throw Error(`No mission ${e}`);return t},se=(e,t)=>{let n=ae.findIndex(t=>t.id===e);return n===0||n>0&&(t[ae[n-1].id]??0)>0},ce=e=>ae.find(t=>!(e[t.id]??0))??null,N=(e,t,n=!1)=>Math.round(e.gold*(t?.4:1)*(n?1.5:1)),le=()=>({mx:0,my:0,camYaw:0,camPitch:0,attack:!1,shield:!1,dodge:!1,pilum:!1,fury:!1,use:!1,order:null}),ue=class{hold=0;stuck=0;side=1;lx=0;lz=0;think(e,t){let n=le(),r=e.hero;if(e.phase!==`play`||!e.alive(r))return n;this.hold-=t,e.t<.05&&(n.order=`charge`),e.furyMeter>=100&&(n.fury=!0);let i=(i,a,o=!1)=>{let s=o?{x:i,z:a}:e.way(r.x,r.z,i,a,0),c=Math.atan2(s.x-r.x,s.z-r.z);E(this.lx,this.lz,r.x,r.z)<1.2*t?this.stuck+=t:this.stuck=Math.max(0,this.stuck-t*.5),this.stuck>.5&&(c+=this.side*1.5,this.stuck>1.3&&(this.stuck=0,this.side=-this.side)),n.camYaw=Math.PI/2,n.my=Math.sin(c),n.mx=Math.cos(c)};n.camYaw=Math.PI/2;let a=e.dangers.find(t=>t.side===1&&e.inDanger(t,r.x,r.z,.6));if(a){let e=Math.sin(a.yaw),t=Math.cos(a.yaw),o=r.x-a.x,s=r.z-a.z;if(a.shape===`line`){let n=o*t-s*e>=0?1:-1;o=t*n,s=-e*n}return i(r.x+o*4+.01,r.z+s*4,!0),a.dur-a.t<.4&&(n.dodge=!0),this.lx=r.x,this.lz=r.z,n}let o=null,s=1e9;for(let t of e.units){if(t.side===0||t.post||!e.alive(t)||e.way(r.x,r.z,t.x,t.z,0).gate)continue;let n=E(t.x,t.z,r.x,r.z)-t.r;n<s&&(s=n,o=t)}let c=e.goal();if(o&&s<(e.m.type===`raid`?13:60))s>2?i(o.x,o.z):(n.camYaw=Math.atan2(o.x-r.x,o.z-r.z),n.my=.3),s<2.6?n.attack=this.pulse():s>6&&e.pilums>0&&!e.mounted&&(n.camYaw=Math.atan2(o.x-r.x,o.z-r.z),n.my=1,n.mx=0,n.pilum=!0),o.act===`windup`&&o.at>o.dur-.2&&s<o.reach+.6&&(n.shield=!0,n.attack=!1);else if(c.show){E(c.x,c.z,r.x,r.z)>1.4&&i(c.x,c.z);let t=e.gates[e.broken];t&&t.side===1&&Math.abs(r.z-t.z)<3.2&&Math.abs(r.x)<4&&(n.camYaw=0,n.mx=0,n.my=.3,n.attack=this.pulse())}return this.lx=r.x,this.lz=r.z,n}pulse(){return this.hold>0?!1:(this.hold=.12,!0)}},de=6.4,P=5.5,fe=7.2,pe={hero:{hp:100,dmg:16,speed:de,reach:2.7,r:.5,wind:.12,cool:0,gold:0},king:{hp:420,dmg:14,speed:3,reach:2.3,r:.55,wind:.4,cool:1.6,gold:0},eagle:{hp:500,dmg:0,speed:0,reach:0,r:.9,wind:1,cool:9,gold:0},legion:{hp:70,dmg:9,speed:5.6,reach:2,r:.45,wind:.32,cool:1.1,gold:0},archer:{hp:45,dmg:9,speed:5.4,reach:24,r:.45,wind:.7,cool:1.9,gold:0},rider:{hp:95,dmg:14,speed:9.5,reach:2.8,r:.85,wind:.25,cool:1.2,gold:0},sword:{hp:56,dmg:9,speed:4.6,reach:2,r:.45,wind:.5,cool:1.5,gold:4},spear:{hp:60,dmg:11,speed:4.2,reach:3,r:.45,wind:.6,cool:1.8,gold:5},bow:{hp:38,dmg:9,speed:4,reach:25,r:.45,wind:.9,cool:2.6,gold:5},shield:{hp:84,dmg:10,speed:3.9,reach:2.1,r:.5,wind:.5,cool:1.8,gold:7},brute:{hp:250,dmg:26,speed:3.4,reach:3,r:.75,wind:.95,cool:2.4,gold:16},horseman:{hp:110,dmg:15,speed:9,reach:2.8,r:.85,wind:.3,cool:2.2,gold:10},elephant:{hp:700,dmg:28,speed:3.6,reach:4.2,r:2.1,wind:1,cool:2.8,gold:45},siege:{hp:260,dmg:40,speed:1.7,reach:60,r:1.7,wind:1.1,cool:6,gold:30},boss:{hp:700,dmg:22,speed:4,reach:3.2,r:.9,wind:.6,cool:1.8,gold:160}},me={grix:{id:`grix`,name:`Grix the Bandit Chief`,hp:1100,dmg:17,speed:4,scale:1.45,body:`man`,moves:[`slam`,`spin`],guards:[`sword`]},vercan:{id:`vercan`,name:`Vercan the Gaul`,hp:1500,dmg:19,speed:4.4,scale:1.45,body:`man`,moves:[`leap`,`slam`,`spin`],guards:[`sword`]},grix2:{id:`grix2`,name:`Grix the Angry`,hp:1500,dmg:20,speed:4.5,scale:1.55,body:`man`,moves:[`slam`,`spin`,`charge`],guards:[`sword`,`bow`]},hanno:{id:`hanno`,name:`Hanno and his war elephant`,hp:2500,dmg:23,speed:3.9,scale:1.25,body:`elephant`,moves:[`slam`,`charge`,`spin`],guards:[`spear`]},khefru:{id:`khefru`,name:`Pharaoh Khefru`,hp:2400,dmg:22,speed:3.6,scale:1.45,body:`man`,moves:[`volley`,`fire`,`summon`,`slam`],guards:[`spear`,`sword`]},rider:{id:`rider`,name:`The Black Rider`,hp:2600,dmg:25,speed:7,scale:1.25,body:`rider`,moves:[`charge`,`slam`,`charge`],guards:[`horseman`]},leonax:{id:`leonax`,name:`Leonax of Sparta`,hp:3100,dmg:26,speed:4.8,scale:1.45,body:`man`,moves:[`leap`,`charge`,`spin`],guards:[`shield`]},ragnar:{id:`ragnar`,name:`Ragnar the Ice Giant`,hp:3700,dmg:28,speed:4.2,scale:1.8,body:`man`,moves:[`slam`,`leap`,`spin`,`volley`],guards:[`brute`]},daraxes:{id:`daraxes`,name:`Shah Daraxes`,hp:3700,dmg:28,speed:7.5,scale:1.3,body:`rider`,moves:[`charge`,`volley`,`slam`,`summon`],guards:[`horseman`]},malachar:{id:`malachar`,name:`Malachar the Dark Emperor`,hp:5600,dmg:31,speed:4.6,scale:1.75,body:`man`,moves:[`slam`,`fire`,`leap`,`spin`,`volley`,`summon`],guards:[`shield`,`sword`]}},he=1.2,ge=new Set([`rider`,`horseman`]),_e=new Set([`archer`,`bow`]),ve=new Set([`brute`,`elephant`,`siege`,`boss`,`king`,`eagle`]),ye=class{m;hard;rng;stats;army;t=0;phase=`play`;phaseT=0;units=[];byId=new Map;shots=[];dangers=[];loot=[];chests=[];pots=[];gates=[];boxes=[];ballistas=[];events=[];ram=null;hero;horse;king=null;boss=null;bound;flag=null;order=`follow`;hold={x:0,z:0,yaw:0};combo=0;comboT=0;buffer=0;struck=!1;blockT=9;guard;guardBroken=0;furyMeter=0;furyT=0;invuln=0;pilums;pilumT=0;mounted=!1;at=null;lives;respawnT=0;sinceHurt=99;check={x:0,z:0};gold=0;kills=0;dodgeCool=0;lastInput={x:0,z:0};broken=0;bossIn=!1;flagStage=!1;wave=-1;waveT=3.5;waveOn=!1;offer=null;taken={};empire;nextId=1;hpScale=1;dmgScale=1;seed;attackers=0;constructor(e,t){this.m=e,this.hard=!!t.hard,this.rng=new D(t.seed??7),this.stats={...t.hero},this.army={...t.army},this.empire=e.empire,this.seed=t.seed??7,this.grow(e.level),this.lives=this.hard?2:3,this.guard=t.hero.guard,this.pilums=t.hero.pilums;let n=e.rings[e.rings.length-1],r=e.rings[0];this.bound={x:58,z0:r.z0-92,z1:r.z1+8};let i=+(e.type===`raid`);e.rings.forEach((e,t)=>{let n=he;this.boxes.push({x0:-e.hw-n,x1:-4,z0:e.z0-n,z1:e.z0+n,h:P},{x0:4,x1:e.hw+n,z0:e.z0-n,z1:e.z0+n,h:P},{x0:-e.hw-n,x1:-e.hw+n,z0:e.z0-n,z1:e.z1+n,h:P},{x0:e.hw-n,x1:e.hw+n,z0:e.z0-n,z1:e.z1+n,h:P},{x0:-e.hw-n,x1:e.hw+n,z0:e.z1-n,z1:e.z1+n,h:P});let r=e.gateHp;this.gates.push({ring:t,z:e.z0,hp:r,maxHp:r,side:i,shake:0,box:{x0:-4,x1:4,z0:e.z0-.6,z1:e.z0+.6,h:P}})}),this.boxes.push({x0:-10,x1:10,z0:n.z1-12,z1:n.z1,h:12});for(let t of e.barricades)this.boxes.push({x0:t.x-t.hw,x1:t.x+t.hw,z0:t.z-.5,z1:t.z+.5,h:1.3,low:!0});this.chests=e.chests.map(t=>({...t,open:!1,gold:30+e.level*10})),this.pots=e.pots.map(e=>({...e,alive:!0}));let a=e.type===`raid`?{x:0,z:r.z0-76}:{x:0,z:r.z0-10},o=e.type===`raid`?0:Math.PI;if(this.check={...a},this.hero=this.spawn(`hero`,0,a.x,a.z),this.hero.hp=this.hero.maxHp=t.hero.maxHp,this.hero.dmg=t.hero.dmg,this.hero.yaw=o,this.horse={x:a.x,z:a.z+(e.type===`raid`?5:-5),yaw:o,speed:0,y:0,vy:0,state:`free`,stuck:0},this.muster(t.army.legion,`legion`),this.muster(t.army.archers,`archer`),this.muster(t.army.riders,`rider`),e.type===`raid`){for(let t of e.groups)this.group(t.kinds,t.x,t.z,!0);e.rings.forEach(t=>{for(let n=0;n<e.wallBows;n++){let e=(n%2?1:-1)*(7+Math.floor(n/2)*6);if(Math.abs(e)>t.hw-2)continue;let r=this.spawn(`bow`,1,e,t.z0);r.post=!0,r.y=P,r.asleep=!1}}),e.ram&&(this.ram={x:-7,z:r.z0-62,ring:0,t:0,moving:!1,hit:0})}else this.king=this.spawn(e.type===`endless`?`eagle`:`king`,0,0,n.z1-17),this.king.yaw=Math.PI,this.ballistas=[-1,1].map(e=>({x:e*12,z:r.z0-5,yaw:Math.PI,pitch:.05,cool:0}))}grow(e){this.hpScale=(1+.15*(e-1))*(this.hard?1.25:1),this.dmgScale=(1+.09*(e-1))*(this.hard?1.25:1)}ev(e,t=this.hero.x,n=this.hero.z,r=1,i=0,a=``){this.events.push({k:e,x:t,y:r,z:n,n:i,s:a})}spawn(e,t,n,r){let i=pe[e],a=t===1,o=(1+.12*(this.army.level-1))*this.drill,s=e===`legion`||e===`archer`||e===`rider`,c=i.hp*(a?this.hpScale:s?o:e===`king`?1+.12*(this.m.level-1):1),l={id:this.nextId++,kind:e,side:t,x:n,z:r,y:0,vx:0,vz:0,vy:0,kx:0,kz:0,yaw:a?Math.PI:0,r:i.r,hp:c,maxHp:c,speed:i.speed*(a||s?this.rng.range(.93,1.07):1),dmg:i.dmg*(a?this.dmgScale:s?o:1),reach:i.reach,act:`idle`,at:0,dur:0,cool:this.rng.range(0,i.cool),think:this.rng.next()*.25,target:-1,asleep:!1,post:!1,flash:0,blocking:!1,slide:0,slideDir:1,trampled:0,gallop:0,burn:0,cold:0,slot:0,gone:!1,empire:this.empire,move:null,boss:null,phase2:!1,summons:0,tx:0,tz:0};return this.units.push(l),this.byId.set(l.id,l),l}group(e,t,n,r){let i=0;for(let[a,o]of Object.entries(e))for(let e=0;e<o;e++,i++){let e=i*2.4,o=1.1*Math.sqrt(i+.3),s=this.spawn(a,1,t+Math.cos(e)*o*1.3,n+Math.sin(e)*o*1.3);s.asleep=r,s.yaw=Math.PI+this.rng.range(-.8,.8)}}muster(e,t){for(let n=0;n<e;n++){let e=this.freeSlot(),n=this.slotPos(e),r=this.spawn(t,0,n.x,n.z);r.slot=e,r.yaw=this.hero.yaw,this.unstick(r)}}freeSlot(){let e=new Set(this.units.filter(e=>e.side===0&&!e.gone&&e.act!==`dead`&&e.slot>0).map(e=>e.slot)),t=1;for(;e.has(t);)t++;return t}slotPos(e){let t=e-1,n=this.order===`wall`,r=n?this.hold:{x:this.hero.x,z:this.hero.z,yaw:this.formYaw},i=t%2?1:-1,a=Math.floor(t/2),o=n?(t%6-2.5)*1.05:i*(2.9+a%3*1.7),s=n?-2.2+Math.floor(t/6)*1.15:.6+Math.floor(a/3)*1.9,c=Math.sin(r.yaw),l=Math.cos(r.yaw);return{x:r.x-l*o-c*s,z:r.z+c*o-l*s}}formYaw=0;zone(e,t){let n=0;for(let r of this.m.rings)Math.abs(e)<r.hw&&t>r.z0&&t<r.z1&&n++;return n}open(e,t){return e.hp<=0||e.side===t}linked(e,t,n){for(let r=Math.min(e,t);r<Math.max(e,t);r++)if(!this.open(this.gates[r],n))return!1;return!0}alive(e){return!!e&&!e.gone&&e.act!==`dead`&&e.hp>0}foes(e){return this.units.filter(t=>t.side!==e&&this.alive(t))}allies(){return this.units.filter(e=>e.side===0&&e!==this.hero&&e!==this.king&&this.alive(e))}set(e,t,n=0){e.act=t,e.at=0,e.dur=n}goal(){let e=(e,t=0,n=0,r=!0)=>({text:e,x:t,z:n,show:r});if(this.phase!==`play`)return e(``,0,0,!1);if(this.m.type===`raid`){if(this.flagStage)return e(`Raise your flag!`,this.flag.x,this.flag.z);if(this.boss&&this.alive(this.boss))return e(`Defeat ${this.boss.boss.name}!`,this.boss.x,this.boss.z);let t=this.gates[this.broken];if(t)return e(this.ram?`Guard the ram and break the gate!`:`Break the gate!`,0,t.z-2);let n=this.units.filter(e=>e.side===1&&this.alive(e)&&!e.post&&this.zone(e.x,e.z)===this.m.rings.length),r=n[0];return e(`Beat the guards! ${n.length} left`,r?.x??0,r?.z??0,!!r)}let t=this.units.filter(e=>e.side===1&&this.alive(e));if(!this.waveOn)return e(this.wave<0?`Get ready! They are coming!`:`Get ready for the next wave!`,0,this.gates[0].z-20,!1);let n,r=1e9;for(let e of t){let t=E(e.x,e.z,0,this.gates[0].z);t<r&&(r=t,n=e)}return e(this.m.type===`endless`?`Wave ${this.wave+1}: ${t.length} enemies left`:`Protect the king! ${t.length} enemies left`,n?.x??0,n?.z??0,!!n)}useHint(){return this.at?`leave`:this.mounted?`dismount`:this.ballistas.some(e=>E(e.x,e.z,this.hero.x,this.hero.z)<3.2)?`ballista`:E(this.horse.x,this.horse.z,this.hero.x,this.hero.z)<3.4&&!this.walled(this.horse,this.hero)?`mount`:`whistle`}step(e,t){if(!this.offer){this.t+=e,this.phase!==`play`&&(this.phaseT+=e),this.stepHero(e,t),this.stepHorse(e),this.attackers=0;for(let e of this.units)e.side!==1||e.target!==this.hero.id||e.act!==`windup`&&e.act!==`strike`||_e.has(e.kind)||this.attackers++;for(let t of this.units)t.flash=Math.max(0,t.flash-e),t.trampled=Math.max(0,t.trampled-e),t.cold=Math.max(0,t.cold-e),t.burn>0&&this.alive(t)&&(t.burn=Math.max(0,t.burn-e),t.hp-=this.stats.dmg*.35*e,t.hp<=0&&this.die(t,this.hero,0,0,0)),t!==this.hero&&(t.at+=e,t.act===`dead`?(t.at>2.4&&(t.gone=!0),!t.post&&t.y>0&&(t.y=Math.max(0,t.y-12*e))):this.stepUnit(t,e),this.slideKnock(t,e));this.separate();for(let e of this.units)!e.post&&e.act!==`dead`&&this.collide(e);this.stepShots(e),this.stepDangers(e),this.stepLoot(e),this.stepRam(e);for(let t of this.gates)t.shake=Math.max(0,t.shake-e);if(this.phase===`play`&&this.stepMission(e),this.units.some(e=>e.gone)){for(let e of this.units)e.gone&&this.byId.delete(e.id);this.units=this.units.filter(e=>!e.gone)}}}slideKnock(e,t){if(e.post)return;e.x+=e.kx*t,e.z+=e.kz*t;let n=Math.exp(-7*t);e.kx*=n,e.kz*=n}stepHero(e,t){let n=this.hero;n.at+=e,this.invuln=Math.max(0,this.invuln-e),this.dodgeCool=Math.max(0,this.dodgeCool-e),this.buffer=t.attack?.28:Math.max(0,this.buffer-e),this.comboT=Math.max(0,this.comboT-e),this.sinceHurt+=e,this.furyT>0&&(this.furyT-=e,this.furyT<=0&&(this.furyT=0,this.ev(`furyend`))),this.pilums<this.stats.pilums?(this.pilumT+=e,this.pilumT>3.6&&(this.pilumT=0,this.pilums++)):this.pilumT=0,this.guardBroken=Math.max(0,this.guardBroken-e),n.blocking||(this.guard=Math.min(this.stats.guard,this.guard+e*22));for(let t of this.ballistas)t.cool=Math.max(0,t.cool-e);if(n.act===`dead`){this.respawnT-=e,this.respawnT<=0&&this.phase===`play`&&(this.lives>0?this.respawn():this.finish(`lost`));return}if(this.sinceHurt>7&&n.hp<n.maxHp*.5&&(n.hp=Math.min(n.maxHp*.5,n.hp+6*e)),this.phase!==`play`){n.vx=n.vz=0,n.blocking=!1,n.act!==`cheer`&&this.set(n,`cheer`),this.slideKnock(n,e);return}t.order&&this.command(t.order);let r=Math.sin(t.camYaw),i=Math.cos(t.camYaw),a=t.mx,o=t.my,s=Math.hypot(a,o);s>1&&(a/=s,o/=s);let c=r*o-i*a,l=i*o+r*a,u=Math.min(1,s);if(this.lastInput={x:c,z:l},this.at){this.onBallista(t);return}t.fury&&this.furyMeter>=100&&this.furyT<=0&&this.startFury();let d=(n.act===`down`||n.act===`stagger`)&&n.at<n.dur;if(!d&&t.use&&(this.use(),this.at))return;let f=n.blocking,p=!d&&n.act!==`roll`;if(n.blocking=t.shield&&p&&this.guardBroken<=0&&n.act!==`windup`&&n.act!==`throw`,this.blockT=n.blocking?f?this.blockT+e:0:9,t.dodge&&p&&this.dodgeCool<=0){if(this.mounted)n.y<=.01&&(n.vy=fe,n.y=.02,this.dodgeCool=.3,this.ev(`jump`));else{let e=u>.2?Math.atan2(c,l):n.yaw;n.yaw=e,this.set(n,`roll`,.46),n.kx=Math.sin(e)*16,n.kz=Math.cos(e)*16,this.invuln=Math.max(this.invuln,.42),this.dodgeCool=.75,this.buffer=0,this.ev(`roll`)}}this.mounted&&(n.vy-=18*e,n.y+=n.vy*e,n.y<=0&&(n.vy<-4&&this.ev(`land`),n.y=0,n.vy=0));let m=n.act===`windup`||n.act===`throw`;if(t.pilum&&p&&!m&&this.pilums>0&&this.throwPilum(t.camYaw),this.buffer>0&&p&&(!m||n.at>n.dur*.72)&&this.startSwing(c,l,u),n.act===`windup`){let e=this.combo===3,t=e?.2:.12;!this.struck&&n.at>=t&&(this.struck=!0,this.heroStrike(e)),n.at>=n.dur&&(this.set(n,`idle`),this.comboT=.45)}else n.act===`throw`?(!this.struck&&n.at>=.16&&(this.struck=!0,this.releasePilum()),n.at>=n.dur&&this.set(n,`idle`)):(n.act===`roll`||n.act===`stagger`||n.act===`down`)&&n.at>=n.dur&&this.set(n,`idle`);if(this.mounted)this.ride(e,c,l,u);else{let r=n.act===`windup`||n.act===`throw`,i=n.act===`roll`||d?0:r?.3:n.blocking?.45:1,a=de*(this.furyT>0?1.2:1)*i;if(n.vx=S(n.vx,c*a,1-Math.exp(-14*e)),n.vz=S(n.vz,l*a,1-Math.exp(-14*e)),n.x+=n.vx*e,n.z+=n.vz*e,!d&&!r&&n.act!==`roll`){n.blocking?n.yaw=T(n.yaw,this.blockYaw(t.camYaw),14*e):u>.1&&(n.yaw=T(n.yaw,Math.atan2(c,l),12*e));let r=Math.hypot(n.vx,n.vz)>.6;r&&n.act!==`move`?this.set(n,`move`):!r&&n.act!==`idle`&&this.set(n,`idle`)}this.slideKnock(n,e)}Math.hypot(n.vx,n.vz)>1&&(this.formYaw=T(this.formYaw,Math.atan2(n.vx,n.vz),2*e))}blockYaw(e){let t=this.nearest(this.hero,7,e=>!e.post);return t?Math.atan2(t.x-this.hero.x,t.z-this.hero.z):e}nearest(e,t,n=()=>!0){let r=null,i=t;for(let t of this.units){if(t.side===e.side||!this.alive(t)||!n(t))continue;let a=E(t.x,t.z,e.x,e.z)-t.r;a<i&&(i=a,r=t)}return r}startSwing(e,t,n){let r=this.hero;if(this.buffer=0,this.struck=!1,this.combo=(r.act===`windup`||this.comboT>0)&&this.combo<3?this.combo+1:1,this.set(r,`windup`,this.combo===3?.56:.37),r.blocking=!1,this.ev(`swing`,r.x,r.z,1.2,this.combo),this.mounted)return;let i=n>.25?Math.atan2(e,t):r.yaw,a=null,o=5.2;for(let e of this.units){if(e.side===0||e.post||!this.alive(e))continue;let t=E(e.x,e.z,r.x,r.z)-e.r;if(t>4.2)continue;let n=t+Math.abs(w(i,Math.atan2(e.x-r.x,e.z-r.z)))*1.1;n<o&&(o=n,a=e)}if(a){r.yaw=Math.atan2(a.x-r.x,a.z-r.z);let e=x(E(a.x,a.z,r.x,r.z)-a.r-1.5,0,2.2)*7;r.kx=Math.sin(r.yaw)*e,r.kz=Math.cos(r.yaw)*e}else r.yaw=i,r.kx=Math.sin(r.yaw)*4,r.kz=Math.cos(r.yaw)*4}heroStrike(e){let t=this.hero,n=this.furyT>0,r=(this.mounted?3.5:e?3.1:2.7)*(n?1.35:1),i=this.mounted?this.horse.speed:0,a=this.stats.dmg*(e?1.8:this.combo===2?1.1:1)*(this.mounted?1.15+i*.05:1)*(n?2:1),o=this.mounted?-.5:e?-.2:.1,s=!1,c=[];for(let l of this.units){if(l.side===0||l.post||!this.alive(l))continue;let u=l.x-t.x,d=l.z-t.z,f=Math.hypot(u,d);f-l.r>r||this.walled(t,l)||f>.8+l.r&&(u*Math.sin(t.yaw)+d*Math.cos(t.yaw))/f<o||(s=!0,this.hurt(l,a,t.x,t.z,{heavy:e||n||i>9,knock:e?9:3.5,by:t})&&c.push(l))}this.stats.power&&this.magic(c,a);for(let e of this.gates)e.side===0||e.hp<=0||Math.abs(t.x)>5.5||Math.abs(t.z-e.z)<r+1&&xe(t,0,e.z)&&(s=!0,this.hitGate(e,a*.6));for(let e of this.pots)e.alive&&E(e.x,e.z,t.x,t.z)<r+.4&&this.burst(e);s&&this.ev(e?`heavy`:`hit`,t.x+Math.sin(t.yaw)*1.6,t.z+Math.cos(t.yaw)*1.6,1.3,this.combo)}magic(e,t){let n=this.stats.power;for(let t of e)n===`fire`?t.burn=3:n===`ice`&&(t.cold=t.kind===`boss`?1.2:2.6);let r=e[0];if(n!==`lightning`||!r)return;let i=this.zone(r.x,r.z),a=r,o=3;for(let n of this.units){if(o===0)break;n.side===0||e.includes(n)||!this.alive(n)||E(n.x,n.z,r.x,r.z)>8||!n.post&&!this.linked(i,this.zone(n.x,n.z),0)||(this.events.push({k:`zap`,x:a.x,y:a.y+be(a),z:a.z,n:n.id,s:`${n.x},${n.y+be(n)},${n.z}`}),this.hurt(n,t*.5,a.x,a.z,{heavy:!1,knock:2,by:this.hero,shot:!0}),a=n,o--)}}gateFell=!1;hitGate(e,t){if(!(e.hp<=0)&&(e.hp-=t,e.shake=.25,this.ev(`gatehit`,0,e.z,2,t),!(e.hp>0)&&(e.hp=0,e.side===0&&(this.gateFell=!0),this.ev(`gatebreak`,0,e.z,2.5,e.ring),this.m.type===`raid`))){this.broken=Math.max(this.broken,e.ring+1),this.check={x:0,z:e.z-5};for(let t of this.units)t.side===1&&this.zone(t.x,t.z)===e.ring+1&&(t.asleep=t.asleep&&E(t.x,t.z,0,e.z)>24);this.reinforce(.5,0,e.z-26)}}recruit(e,t,n){let r=this.freeSlot();this.spawn(e,0,t,n).slot=r}reinforce(e,t,n){let r=0;for(let[i,a]of[[`legion`,this.army.legion],[`archer`,this.army.archers],[`rider`,this.army.riders]]){let o=this.units.filter(e=>e.side===0&&e.kind===i&&this.alive(e)).length,s=Math.ceil((a-o)*e);for(let e=0;e<s;e++,r++)this.recruit(i,t+(r%6-2.5)*1.7,n-Math.floor(r/6)*1.8)}for(let e of this.allies())e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.5);r&&this.ev(`reinforce`,t,n,1,r)}throwPilum(e){let t=this.hero;this.pilums--,this.struck=!1,this.set(t,`throw`,.4),t.blocking=!1,this.aimYaw=e,this.aim=null;let n=.55;for(let r of this.units){if(r.side===0||!this.alive(r))continue;let i=E(r.x,r.z,t.x,t.z);if(i>38||!r.post&&!this.linked(this.zone(t.x,t.z),this.zone(r.x,r.z),0))continue;let a=Math.abs(w(e,Math.atan2(r.x-t.x,r.z-t.z)))+i*.006-(r.post?.06:0);a<n&&(n=a,this.aim=r)}this.mounted||(t.yaw=this.aim?Math.atan2(this.aim.x-t.x,this.aim.z-t.z):e)}aimYaw=0;aim=null;releasePilum(){let e=this.hero,t=1.7+e.y+ +!!this.mounted,n=this.stats.pilumDmg*(this.furyT>0?2:1),r=e.x+Math.sin(this.aimYaw)*26,i=e.z+Math.cos(this.aimYaw)*26,a=.5;if(this.aim&&this.alive(this.aim)){let t=this.aim,n=E(t.x,t.z,e.x,e.z)/36;r=t.x+t.vx*n,i=t.z+t.vz*n,a=t.y+be(t)}this.shoot(`pilum`,0,e.x,t,e.z,r,a,i,36,n,2),this.ev(`throw`,e.x,e.z,t)}shoot(e,t,n,r,i,a,o,s,c,l,u=1){let d=Math.max(1,E(n,i,a,s))/c;this.shots.push({id:this.nextId++,side:t,kind:e,x:n,y:r,z:i,vx:(a-n)/d,vz:(s-i)/d,vy:(o-r)/d+4.9*d,dmg:l,life:5,age:0,stuck:!1,hits:[],pierce:u})}startFury(){let e=this.hero;this.furyMeter=0,this.furyT=8,e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.25),this.ev(`fury`);for(let t of this.units)t.side===1&&!t.post&&this.alive(t)&&E(t.x,t.z,e.x,e.z)<7+t.r&&this.hurt(t,this.stats.dmg*1.6,e.x,e.z,{heavy:!0,knock:13,by:e})}use(){let e=this.hero,t=this.useHint();t===`ballista`?(this.at=this.ballistas.find(t=>E(t.x,t.z,e.x,e.z)<3.2),e.x=this.at.x,e.z=this.at.z+1.6,e.vx=e.vz=0,e.blocking=!1,this.set(e,`idle`)):t===`dismount`?this.dismount():t===`mount`?(this.mounted=!0,e.x=this.horse.x,e.z=this.horse.z,e.yaw=this.horse.yaw,e.r=.8,e.vy=0,this.horse.state=`ridden`,this.horse.speed=0,this.set(e,`idle`),this.ev(`mount`)):this.horse.state===`free`&&(this.horse.state=`coming`,this.horse.stuck=0,this.ev(`whistle`))}dismount(){if(!this.mounted)return;let e=this.hero;this.mounted=!1,Object.assign(this.horse,{x:e.x,z:e.z,yaw:e.yaw,speed:0,state:`free`,y:0,vy:0}),e.y=0,e.vy=0,e.r=pe.hero.r,e.vx=e.vz=0,Object.assign(e,this.beside(e.r,1.5,[Math.PI/2,-Math.PI/2,Math.PI,0])),this.ev(`dismount`)}beside(e,t,n){let r=this.hero;for(let i of n){let n={x:r.x+Math.sin(r.yaw+i)*t,z:r.z+Math.cos(r.yaw+i)*t,r:e,y:0};if(!this.walled(r,n)&&(this.pushOut(n,0),!this.walled(r,n)))return{x:n.x,z:n.z}}return{x:r.x,z:r.z}}onBallista(e){let t=this.at,n=this.hero;if(t.yaw+=x(w(t.yaw,e.camYaw),-.12,.12),t.pitch=x(e.camPitch,-.12,.45),n.yaw=t.yaw,n.x=t.x-Math.sin(t.yaw)*1.7,n.z=t.z-Math.cos(t.yaw)*1.7,n.vx=n.vz=0,(e.attack||this.buffer>0)&&t.cool<=0){t.cool=.75,this.buffer=0;let e=Math.cos(t.pitch);this.shots.push({id:this.nextId++,side:0,kind:`bolt`,x:t.x,y:1.7,z:t.z,vx:Math.sin(t.yaw)*58*e,vz:Math.cos(t.yaw)*58*e,vy:Math.sin(t.pitch)*58+2,dmg:70+this.stats.dmg*1.5,life:4,age:0,stuck:!1,hits:[],pierce:5}),this.ev(`bolt`,t.x,t.z,1.6)}(e.use||e.dodge)&&(this.at=null)}ride(e,t,n,r){let i=this.hero,a=this.horse,o=r>.12?Math.atan2(t,n):i.yaw,s=Math.abs(w(i.yaw,o)),c=this.stats.horseSpeed*(this.furyT>0?1.15:1)*r*(s>1.9?.25:s>1?.6:1)*(i.blocking?.6:1);a.speed=c>a.speed?Math.min(c,a.speed+13*e):Math.max(c,a.speed-20*e),r>.12&&(i.yaw=T(i.yaw,o,(a.speed>8?2.9:4.6)*e)),i.vx=Math.sin(i.yaw)*a.speed,i.vz=Math.cos(i.yaw)*a.speed;let l=i.x,u=i.z;i.x+=i.vx*e,i.z+=i.vz*e,this.slideKnock(i,e),this.collide(i);let d=E(l,u,i.x,i.z)/Math.max(e,1e-4);if(d<a.speed*.5&&(a.speed=Math.max(d,0)),i.act!==`windup`&&i.act!==`throw`){let e=a.speed>.5?`move`:`idle`;i.act!==e&&this.set(i,e)}if(Object.assign(a,{x:i.x,z:i.z,yaw:i.yaw,y:i.y}),!(a.speed<8||i.y>1.6))for(let e of this.units){if(e.side===0||e.post||e.trampled>0||!this.alive(e))continue;let t=e.x-i.x,n=e.z-i.z;Math.hypot(t,n)>e.r+1.4||(e.trampled=.9,e.kind===`spear`&&e.act!==`down`&&Math.cos(w(e.yaw,Math.atan2(-t,-n)))>.4&&this.furyT<=0&&(this.hurt(i,e.dmg*.8,e.x,e.z,{heavy:!1,knock:0,by:e}),a.speed*=.45),this.hurt(e,14+a.speed*1.3+this.stats.dmg*.4+this.stats.trample,i.x,i.z,{heavy:!0,knock:11,by:i,trample:!0}),this.ev(`trample`,e.x,e.z,.8),ve.has(e.kind)&&(a.speed*=.4))}}stepHorse(e){let t=this.horse,n=this.hero;if(t.state!==`coming`)return;let r=E(t.x,t.z,n.x,n.z);if(r<2.6&&!this.walled(t,n)){t.state=`free`,t.speed=0;return}let i=this.way(t.x,t.z,n.x,n.z,0);t.speed=Math.min(r<7?8:17,t.speed+24*e),t.yaw=T(t.yaw,Math.atan2(i.x-t.x,i.z-t.z),7*e);let a={x:t.x+Math.sin(t.yaw)*t.speed*e,z:t.z+Math.cos(t.yaw)*t.speed*e,r:.8,y:1.4};this.pushOut(a,0),t.stuck=E(a.x,a.z,t.x,t.z)<t.speed*e*.4?t.stuck+e:Math.max(0,t.stuck-e),t.x=a.x,t.z=a.z,t.stuck>1.2&&Object.assign(t,this.beside(.8,2.2,[Math.PI,Math.PI/2,-Math.PI/2,0]),{state:`free`,speed:0,stuck:0})}command(e){this.order=e,this.hold={x:this.hero.x,z:this.hero.z,yaw:this.formYaw},this.ev(`order`,this.hero.x,this.hero.z,2,0,e)}respawn(){let e=this.hero;e.x=this.check.x,e.z=this.check.z,e.kx=e.kz=e.vx=e.vz=0,e.y=0,e.hp=e.maxHp,this.set(e,`idle`),this.invuln=3,this.guard=this.stats.guard,this.pilums=this.stats.pilums,Object.assign(this.horse,{x:e.x+2.5,z:e.z,state:`free`,speed:0});for(let t of this.units)if(t.side===1&&!t.post&&E(t.x,t.z,e.x,e.z)<8){let n=Math.atan2(t.x-e.x,t.z-e.z);t.kx=Math.sin(n)*22,t.kz=Math.cos(n)*22}this.reinforce(.5,e.x,e.z-6),this.ev(`respawn`)}hurt(e,t,n,r,i){if(!this.alive(e))return!1;let a=this.hero,o=i.by,s=n-e.x,c=r-e.z,l=Math.hypot(s,c)||1,u=(s*Math.sin(e.yaw)+c*Math.cos(e.yaw))/l;if(e.asleep=!1,e===a){if(this.phase!==`play`||this.invuln>0||this.furyT>0)return!1;if(a.blocking&&(u>.1||this.mounted)){if(this.blockT<.24&&o&&!i.shot)return this.ev(`parry`,a.x+Math.sin(a.yaw),a.z+Math.cos(a.yaw),1.4),this.furyMeter=Math.min(100,this.furyMeter+14*this.stats.furyGain),o.kind!==`elephant`&&o.kind!==`siege`&&(this.set(o,`stagger`,o.kind===`boss`?1.1:1.5),o.move=null,o.cool=Math.max(o.cool,1)),!1;if(this.guard-=t*(i.heavy?1.6:1),this.ev(`block`,a.x+Math.sin(a.yaw)*.7,a.z+Math.cos(a.yaw)*.7,1.3),this.guard>0)return a.kx-=s/l*3,a.kz-=c/l*3,!1;this.guard=0,this.guardBroken=2.5,a.blocking=!1,this.ev(`guardbreak`),t*=.5}return a.hp-=t,a.flash=.18,this.sinceHurt=0,this.invuln=.35,a.kx-=s/l*i.knock*.6,a.kz-=c/l*i.knock*.6,this.ev(`hurt`,a.x,a.z,1.2,t),i.heavy&&a.hp>0&&(this.dismount(),this.set(a,`down`,.75),this.invuln=1.2),a.hp<=0&&(a.hp=0,this.at=null,this.dismount(),this.set(a,`dead`),a.blocking=!1,this.lives--,this.respawnT=2.4,this.ev(`down`,a.x,a.z,1,this.lives)),!0}if(e.side===0&&(e.kind===`king`||e.kind===`eagle`?t*=.8:this.order===`wall`?t*=i.shot?.15:.45:this.order===`follow`&&(t*=.75)),e.kind===`shield`&&e.act!==`windup`&&e.act!==`recover`&&e.act!==`stagger`&&e.act!==`down`&&u>.25&&!i.trample){if(i.heavy)this.set(e,`stagger`,1.3),this.ev(`guardbreak`,e.x,e.z,1.2),t*=.6;else return e.kx-=s/l*2,e.kz-=c/l*2,this.ev(`block`,e.x+Math.sin(e.yaw)*.6,e.z+Math.cos(e.yaw)*.6,1.2),!1}if(e.kind===`boss`&&(e.act===`recover`||e.act===`stagger`)&&(t*=1.5),e.hp-=t,e.flash=.14,o===a&&(this.ev(`hit`,e.x,e.z,be(e)+e.y,t,`n`),this.furyT<=0&&(this.furyMeter=Math.min(100,this.furyMeter+(i.trample?1.3:2)*this.stats.furyGain))),e.side===1)for(let t of this.units)t.asleep&&E(t.x,t.z,e.x,e.z)<9&&(t.asleep=!1);return e.hp<=0?this.die(e,o,s/l,c/l,i.knock):e.kind===`eagle`||e.post||(ve.has(e.kind)?e.kind===`brute`&&i.heavy&&e.act!==`windup`&&this.set(e,`stagger`,.5):(e.kx-=s/l*i.knock,e.kz-=c/l*i.knock,i.heavy&&!ge.has(e.kind)?this.set(e,`down`,1.25):(o===a||i.heavy)&&this.set(e,`stagger`,.38))),!0}die(e,t,n,r,i){if(e.hp=0,this.set(e,`dead`),e.kx=-n*(i+3),e.kz=-r*(i+3),this.ev(e.kind===`boss`?`bossdown`:`kill`,e.x,e.z,1+e.y,e.side,e.kind),e.side===0){e===this.king&&this.finish(`lost`);return}this.kills++,t===this.hero&&this.furyT<=0&&(this.furyMeter=Math.min(100,this.furyMeter+5*this.stats.furyGain));let a=Math.round(pe[e.kind].gold*(1+.18*(this.m.level-1)));for(;a>0;){let t=a>=40?20:a>=10?5:Math.min(a,2);this.drop(t>=20?`gem`:`coin`,t,e.x,e.y+1,e.z),a-=t}this.rng.chance(e.kind===`brute`||e.kind===`elephant`?1:.13)&&this.drop(`bread`,25,e.x,e.y+1,e.z)}drop(e,t,n,r,i){let a=this.rng.range(0,6.28),o=this.rng.range(1.5,4.5);this.loot.push({id:this.nextId++,kind:e,value:t,x:n,y:r,z:i,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:this.rng.range(4,7),age:0})}burst(e){if(e.alive){e.alive=!1,this.ev(`boom`,e.x,e.z,.8,5);for(let t of[...this.units])t.post||!this.alive(t)||E(t.x,t.z,e.x,e.z)>5+t.r||this.hurt(t,t.side===1?75:10,e.x,e.z,{heavy:t.side===1,knock:12,by:t.side===1?this.hero:null});for(let t of this.pots)t.alive&&E(t.x,t.z,e.x,e.z)<5&&this.burst(t)}}way(e,t,n,r,i){let a=this.zone(e,t),o=this.zone(n,r);if(a===o){let i=this.m.rings[a];if(i&&this.cuts(e,t,n,r,i)){let a=(e+n>=0?1:-1)*(i.hw+4);return{...Math.abs(e)<i.hw+2.5?{x:a,z:t<i.z0?i.z0-4:t>i.z1?i.z1+4:t}:{x:a,z:r},gate:null}}return{x:n,z:r,gate:null}}let s=this.gates[a<o?a:a-1],c=a<o?1:-1;return this.open(s,i)?Math.abs(e)<2.9&&Math.abs(t-s.z)<5.5?{x:x(e,-2.4,2.4),z:s.z+c*5,gate:null}:{x:x(e,-2.4,2.4),z:s.z-c*4.6,gate:null}:{x:x(e,-2.8,2.8),z:s.z-c*1.9,gate:s}}cuts(e,t,n,r,i){for(let a=1;a<8;a++){let o=S(e,n,a/8),s=S(t,r,a/8);if(Math.abs(o)<i.hw+1&&s>i.z0-1&&s<i.z1+1)return!0}return!1}stepUnit(e,t){if(e.cool-=e.cold>0?t*.5:t,e.kind===`eagle`)return;if(this.phase!==`play`){e.vx=e.vz=0,this.phase===`won`==(e.side===0)&&e.act!==`cheer`&&this.set(e,`cheer`);return}if(e.act===`stagger`||e.act===`down`){if(e.vx=e.vz=0,e.at<e.dur)return;this.set(e,`idle`)}if(e.asleep){this.watch(e,t);return}if(e.kind===`boss`){this.stepBoss(e,t);return}e.think-=t,e.think<=0&&(e.think=this.rng.range(.2,.4),e.target=this.choose(e));let n=pe[e.kind],r=this.byId.get(e.target),i=this.alive(r)?r:null;if(e.act===`windup`){e.vx=e.vz=0,i&&(e.yaw=T(e.yaw,Math.atan2(i.x-e.x,i.z-e.z),4*t)),e.at>=e.dur&&(this.set(e,`recover`,_e.has(e.kind)?.3:.45),e.cool=n.cool*this.rng.range(.8,1.25),this.release(e,i));return}if(e.act===`recover`){if(e.vx=e.vz=0,e.at<e.dur)return;this.set(e,`idle`)}if(e.kind===`siege`){this.stepSiege(e,t);return}if(ge.has(e.kind)){this.stepRider(e,i,t);return}let a=e.x,o=e.z,s=null,c=.4,l=!0;if(i){let r=E(e.x,e.z,i.x,i.z),s=r-i.r-e.r;if(_e.has(e.kind)){if(r<e.reach&&this.sees(e,i)){if(this.face(e,i.x,i.z,t),e.cool<=0){this.set(e,`windup`,n.wind),e.vx=e.vz=0;return}if(e.post)return;s<6&&e.side===1?(a=e.x*2-i.x,o=e.z*2-i.z):l=!1}else a=i.x,o=i.z}else if(s<e.reach&&!this.walled(e,i)){this.face(e,i.x,i.z,t);let r=i!==this.hero||this.attackers<(this.hard?4:3);if(e.cool<=0&&r){if(this.set(e,`windup`,n.wind*(e.side===1&&this.hard?.85:1)),e.kind===`brute`||e.kind===`elephant`){let t=e.kind===`elephant`?0:1.9,r=e.kind===`elephant`?5:2.5;this.danger(`slam`,`circle`,e.x+Math.sin(e.yaw)*t,e.z+Math.cos(e.yaw)*t,r,n.wind,e.dmg,e)}i===this.hero&&this.attackers++,e.vx=e.vz=0;return}if(i===this.hero&&e.side===1&&s<e.reach*.9){let n=Math.atan2(e.x-i.x,e.z-i.z)+(e.id%2?.5:-.5),r=i.r+e.r+e.reach*.95;this.walk(e,i.x+Math.sin(n)*r,i.z+Math.cos(n)*r,e.speed*.35,t,!1),this.face(e,i.x,i.z,t*2);return}l=!1}else a=i.x,o=i.z}else{let t=this.errand(e);t?(a=t.x,o=t.z,c=t.stop):l=!1}if(e.post)return;if(!l){this.halt(e,t);return}let u=this.way(e.x,e.z,a,o,e.side);if((s=u.gate)&&Math.abs(e.z-s.z)<2.4+e.r&&Math.abs(e.x)<5){if(s.side===e.side){this.halt(e,t);return}this.face(e,e.x,s.z,t),e.vx=e.vz=0,e.cool<=0&&!_e.has(e.kind)?(this.set(e,`windup`,n.wind),e.target=-1):e.act!==`idle`&&this.set(e,`idle`);return}if(E(e.x,e.z,u.x,u.z)<c){this.halt(e,t);return}let d=e.side===0&&!i&&E(e.x,e.z,a,o)>7?this.mounted?1.9:1.35:1;this.walk(e,u.x,u.z,e.speed*d,t)}halt(e,t){e.vx=S(e.vx,0,1-Math.exp(-12*t)),e.vz=S(e.vz,0,1-Math.exp(-12*t)),e.act!==`idle`&&this.set(e,`idle`),e.side===0&&e.target<0&&e!==this.king&&(e.yaw=T(e.yaw,this.order===`wall`?this.hold.yaw:this.formYaw,4*t))}face(e,t,n,r){e.yaw=T(e.yaw,Math.atan2(t-e.x,n-e.z),9*r)}walk(e,t,n,r,i,a=!0){let o=Math.atan2(t-e.x,n-e.z);e.slide>0&&(e.slide-=i,o+=e.slideDir*1.35),e.cold>0&&(r*=.4);let s=1-Math.exp(-9*i);e.vx=S(e.vx,Math.sin(o)*r,s),e.vz=S(e.vz,Math.cos(o)*r,s),e.x+=e.vx*i,e.z+=e.vz*i,a&&(e.yaw=T(e.yaw,o,9*i)),e.act!==`move`&&this.set(e,`move`)}watch(e,t){if(e.think-=t,e.think>0)return;e.think=.3;let n=this.zone(e.x,e.z);for(let t of this.units)if(t.side!==e.side&&this.alive(t)&&E(e.x,e.z,t.x,t.z)<(t===this.hero?19:14)&&this.linked(n,this.zone(t.x,t.z),0)){for(let t of this.units)t.asleep&&E(t.x,t.z,e.x,e.z)<9&&(t.asleep=!1);e.asleep=!1;return}}sees(e,t){return e.post||t.post||this.linked(this.zone(e.x,e.z),this.zone(t.x,t.z),1)&&this.linked(this.zone(e.x,e.z),this.zone(t.x,t.z),0)}choose(e){let t=_e.has(e.kind),n=ge.has(e.kind),r=e.side===1?this.m.type===`raid`?34:n?45:11:this.order===`charge`?60:this.order===`wall`?3.4:10;t&&(r=e.side===0&&this.order===`charge`?45:e.reach+1),e.kind===`king`&&(r=this.m.king===2?0:9);let i=-1,a=r,o=this.zone(e.x,e.z);for(let s of this.units){if(s.side===e.side||!this.alive(s)||s.post&&!t||s===this.hero&&this.phase!==`play`||s.asleep&&this.order!==`charge`)continue;let c=E(e.x,e.z,s.x,s.z);c>r||(e.post||s.post||this.linked(o,this.zone(s.x,s.z),e.side))&&(e.side===0&&this.order===`follow`&&e.kind!==`king`&&!t&&E(s.x,s.z,this.hero.x,this.hero.z)>15||e.post&&c<4||((s.kind===`eagle`||s.kind===`king`)&&(c+=3),s===this.hero&&(c*=n?.4:.8),c<a&&(a=c,i=s.id)))}return i}errand(e){if(e.side===1)return this.m.type===`raid`?null:{x:this.king.x,z:this.king.z,stop:1.8};if(e.kind===`king`){let t=this.m.rings[this.m.rings.length-1].z1-17;return E(e.x,e.z,0,t)>1?{x:0,z:t,stop:.6}:null}if(this.order===`charge`&&this.m.type===`raid`){let t=this.gates[this.broken];if(t&&!_e.has(e.kind)&&E(this.hero.x,this.hero.z,0,t.z)<45)return{x:0,z:t.z+4,stop:.5}}return{...this.slotPos(e.slot),stop:.5}}release(e,t){if(_e.has(e.kind)){if(!t)return;let n=E(e.x,e.z,t.x,t.z),r=n/27,i=(e.side===1?.045:.03)*n,a=e.y+1.5,o=e.x+Math.sin(e.yaw)*(e.post?1.6:.6),s=e.z+Math.cos(e.yaw)*(e.post?1.6:.6);this.shoot(`arrow`,e.side,o,a,s,t.x+t.vx*r*.7+this.rng.range(-i,i),t.y+be(t),t.z+t.vz*r*.7+this.rng.range(-i,i),27,e.dmg),this.ev(`shoot`,e.x,e.z,a)}else if(t){if(e.kind===`brute`||e.kind===`elephant`)return;E(e.x,e.z,t.x,t.z)-t.r-e.r<e.reach+.5&&!this.walled(e,t)&&Math.cos(w(e.yaw,Math.atan2(t.x-e.x,t.z-e.z)))>.3&&this.hurt(t,e.dmg,e.x,e.z,{heavy:!1,knock:e.side===0?2:3,by:e})}else for(let t of this.gates)if(t.side!==e.side&&t.hp>0&&Math.abs(e.z-t.z)<3+e.r+(e.kind===`elephant`?3:0)){this.hitGate(t,e.dmg*(e.side===0?.45:.55));return}}stepRider(e,t,n){if(e.gallop>0){e.gallop-=n,this.walk(e,e.tx,e.tz,e.speed,n),E(e.x,e.z,e.tx,e.tz)<2&&(e.gallop=0);return}if(t){let r=this.way(e.x,e.z,t.x,t.z,e.side);if(this.walk(e,r.x,r.z,e.speed,n),E(e.x,e.z,t.x,t.z)-t.r-e.r<e.reach-.8&&e.cool<=0&&!this.walled(e,t)){this.hurt(t,e.dmg,e.x,e.z,{heavy:!1,knock:5,by:e}),this.ev(`swing`,e.x,e.z,2,0),e.cool=pe[e.kind].cool;let n=Math.atan2(t.x-e.x,t.z-e.z)+this.rng.range(-.5,.5);e.tx=t.x+Math.sin(n)*11,e.tz=t.z+Math.cos(n)*11,e.gallop=1.5}return}let r=this.errand(e);if(!r){this.halt(e,n);return}let i=this.way(e.x,e.z,r.x,r.z,e.side);i.gate&&Math.abs(e.z-i.gate.z)<3.6?(e.vx=e.vz=0,e.act!==`idle`&&this.set(e,`idle`),e.cool<=0&&i.gate.side!==e.side&&(this.hitGate(i.gate,e.dmg*.4),e.cool=1.6)):E(e.x,e.z,i.x,i.z)<r.stop+1?this.halt(e,n):this.walk(e,i.x,i.z,Math.min(e.speed,3+E(e.x,e.z,i.x,i.z)*1.2),n)}stepSiege(e,t){let n=this.gates[0],r=n.z-42;if(e.z<r){this.walk(e,e.x,r+1,e.speed,t);return}if(this.halt(e,t),this.face(e,0,n.z,t),e.cool>0)return;e.cool=pe.siege.cool,this.set(e,`recover`,.8);let i=this.rng.range(-3,3),a=n.hp>0?n.z-1.5:this.king.z-3;this.shoot(`boulder`,1,e.x,3,e.z,i,.4,a,22,0);let o=this.danger(`boulder`,`circle`,i,a,3.6,E(e.x,e.z,i,a)/22,e.dmg*.6,e);o.by=e.id,this.ev(`bolt`,e.x,e.z,3)}spawnBoss(e,t,n){let r=me[e],i=this.spawn(`boss`,1,t,n);i.boss=r;let a=this.hard?1.25:1,o=this.m.type===`endless`;return i.hp=i.maxHp=o?1200*this.hpScale:r.hp*a,i.dmg=o?14*this.dmgScale:r.dmg*a,i.speed=r.speed,i.r=r.body===`elephant`?2.4:r.body===`rider`?1.1:.6*r.scale,i.reach=r.body===`elephant`?4.6:2+r.scale*.7,i.cool=2.4,this.boss=i,this.bossIn=!0,this.ev(`bossin`,t,n,2,0,r.name),i}stepBoss(e,t){e.boss;let n=this.hero;!e.phase2&&e.hp<e.maxHp*.5&&(e.phase2=!0,e.speed*=1.15,e.cool=Math.min(e.cool,.6),this.ev(`roar`,e.x,e.z,2));let r=(e.phase2?.72:1)*(this.hard?.85:1);if(e.act===`special`){if(e.move===`charge`)e.at<e.dur-.55?e.vx=e.vz=0:(e.vx=Math.sin(e.yaw)*27,e.vz=Math.cos(e.yaw)*27,e.x+=e.vx*t,e.z+=e.vz*t);else if(e.move===`leap`){let n=x((e.at-.35)/(e.dur-.35),0,1);if(n>0){let r=Math.max(t,e.dur-e.at+t);e.x+=(e.tx-e.x)*t/r,e.z+=(e.tz-e.z)*t/r,e.y=Math.sin(n*Math.PI)*5}}e.at>=e.dur&&(e.y=0,e.vx=e.vz=0,this.set(e,`recover`,e.move===`volley`||e.move===`summon`?.4:1.25*r),e.cool=this.rng.range(1.6,2.6)*r,e.move=null);return}if(e.act===`recover`){if(e.vx=e.vz=0,e.at<e.dur)return;this.set(e,`idle`)}if(e.think-=t,e.think<=0){e.think=.5;let t=this.nearest(e,40,t=>this.linked(this.zone(e.x,e.z),this.zone(t.x,t.z),1));e.target=this.alive(n)&&this.linked(this.zone(e.x,e.z),this.zone(n.x,n.z),1)&&E(e.x,e.z,n.x,n.z)<34&&this.rng.chance(.75)?n.id:t?.id??-1}let i=this.byId.get(e.target);if(e.act===`windup`){if(e.vx=e.vz=0,e.at>=e.dur){this.set(e,`recover`,.5*r),e.cool=Math.max(e.cool,.5);for(let t of[...this.units])t.side!==1&&this.alive(t)&&E(e.x,e.z,t.x,t.z)-t.r-e.r<e.reach&&!this.walled(e,t)&&Math.cos(w(e.yaw,Math.atan2(t.x-e.x,t.z-e.z)))>.2&&this.hurt(t,e.dmg,e.x,e.z,{heavy:!1,knock:7,by:e});if(!this.alive(i))for(let t of this.gates)t.side===0&&t.hp>0&&Math.abs(e.z-t.z)<4+e.r&&this.hitGate(t,e.dmg*1.4);this.ev(`swing`,e.x,e.z,1.6,3)}return}if(!this.alive(i)){if(this.m.type===`raid`){this.halt(e,t);return}let n=this.way(e.x,e.z,this.king.x,this.king.z,1);if(n.gate&&Math.abs(e.z-n.gate.z)<3+e.r){this.halt(e,t),this.face(e,e.x,n.gate.z,t),e.cool<=0&&(e.cool=1.4,this.set(e,`windup`,.6));return}this.walk(e,n.x,n.z,e.speed,t);return}let a=E(e.x,e.z,i.x,i.z)-i.r-e.r;if(e.cool<=0){this.startMove(e,i,a,r);return}if(a<e.reach*.75&&!this.walled(e,i)){this.face(e,i.x,i.z,t),this.rng.chance(t*1.6)?this.set(e,`windup`,.55*(this.hard?.85:1)):this.halt(e,t);return}let o=this.way(e.x,e.z,i.x,i.z,1);this.walk(e,o.x,o.z,e.speed,t)}startMove(e,t,n,r){let i=e.boss,a=i.moves.filter(t=>t===`spin`?n<5:t===`slam`?n<7:t!==`summon`||e.summons<2&&e.hp<e.maxHp*(.8-e.summons*.4)),o=a.includes(`summon`)?`summon`:a.length?this.rng.pick(a):void 0;if(!o){e.cool=.4;return}e.move=o,e.vx=e.vz=0,e.yaw=Math.atan2(t.x-e.x,t.z-e.z);let s=i.body===`elephant`?1.4:1,c=e.dmg*1.35;if(o===`slam`){let t=.95*r;this.set(e,`special`,t);let i=Math.min(n+e.r,3.4);this.danger(`slam`,`circle`,e.x+Math.sin(e.yaw)*i,e.z+Math.cos(e.yaw)*i,3.9*s,t,c,e)}else if(o===`spin`){let t=.9*r;this.set(e,`special`,t),this.danger(`slam`,`circle`,e.x,e.z,5*s,t,c,e)}else if(o===`charge`){let t=.95*r+.55;this.set(e,`special`,t),this.danger(`charge`,`line`,e.x,e.z,1.7*s,t-.42,c,e,e.yaw,16)}else if(o===`leap`){let n=1.25*r+.1;this.set(e,`special`,n),e.tx=t.x+t.vx*.3,e.tz=t.z+t.vz*.3,this.danger(`slam`,`circle`,e.tx,e.tz,4.4*s,n,c,e)}else if(o===`volley`){this.set(e,`special`,1);let n=e.phase2?9:6;for(let r=0;r<n;r++){let n=this.rng.range(0,6.28),i=r===0?0:this.rng.range(2,9);this.danger(`arrows`,`circle`,t.x+t.vx*.4+Math.cos(n)*i,t.z+t.vz*.4+Math.sin(n)*i,2.5,1.25+r*.12,e.dmg,e)}}else if(o===`fire`){let t=1.1*r;this.set(e,`special`,t);let n=e.phase2?8:5;for(let r=0;r<n;r++)this.danger(`fire`,`line`,e.x,e.z,1.1,t+(e.phase2?r%2*.5:0),c,e,e.yaw+r/n*Math.PI*2,17)}else o===`summon`&&(e.summons++,this.set(e,`special`,1),i.guards.forEach((t,n)=>{for(let r=0;r<2;r++){let i=(n*2+r)*1.7,a={x:e.x+Math.cos(i)*5,z:e.z+Math.sin(i)*5,r:pe[t].r,y:0};this.walled(e,a)||this.pushOut(a,1);let o=this.walled(e,a)?this.spawn(t,1,e.x+Math.cos(i)*.5,e.z+Math.sin(i)*.5):this.spawn(t,1,a.x,a.z);this.unstick(o)}}));this.ev(`roar`,e.x,e.z,2,1,o)}danger(e,t,n,r,i,a,o,s,c=0,l=0){let u={id:this.nextId++,shape:t,kind:e,x:n,z:r,r:i,yaw:c,len:l,t:0,dur:a,dmg:o,side:s.side,by:s.id};return this.dangers.push(u),u}inDanger(e,t,n,r=0){if(e.shape===`circle`)return E(t,n,e.x,e.z)<e.r+r;let i=t-e.x,a=n-e.z,o=Math.sin(e.yaw),s=Math.cos(e.yaw),c=i*o+a*s,l=Math.abs(i*s-a*o);return c>-r&&c<e.len+r&&l<e.r+r}stepDangers(e){for(let t of this.dangers){t.t+=e;let n=this.byId.get(t.by);if(t.kind!==`boulder`&&t.kind!==`arrows`&&(!this.alive(n)||n.act===`stagger`||n.act===`down`))t.t=1e9;else if(!(t.t<t.dur)){if(t.t=1e9,this.ev(t.kind===`boulder`||t.kind===`fire`?`boom`:`slam`,t.x,t.z,.3,t.shape===`line`?-1:t.r,t.kind),t.shape===`line`&&t.kind===`fire`)for(let e=1;e<6;e++)this.ev(`boom`,t.x+Math.sin(t.yaw)*e*3,t.z+Math.cos(t.yaw)*e*3,.3,1.5,`fire`);for(let e of[...this.units]){if(e.side===t.side||e.post||!this.alive(e)||e===this.hero&&this.hero.y>1.2||!this.inDanger(t,e.x,e.z,e.r*.5))continue;let r=e.side===0&&e!==this.hero?.7:1;this.hurt(e,t.dmg*r,t.x,t.z,{heavy:t.kind!==`arrows`,knock:9,by:t.kind===`arrows`||t.kind===`boulder`?null:n??null,shot:t.kind===`arrows`})}for(let e of this.pots)e.alive&&this.inDanger(t,e.x,e.z)&&this.burst(e);if(t.side===1)for(let e of this.gates)e.side===0&&e.hp>0&&Math.abs(t.x)<4+t.r&&Math.abs(t.z-e.z)<t.r+1.2&&this.hitGate(e,t.dmg*(t.kind===`boulder`?1.6:1))}}this.dangers.some(e=>e.t>1e8)&&(this.dangers=this.dangers.filter(e=>e.t<1e8))}stepShots(e){for(let t of this.shots){if(t.age+=e,t.stuck){t.life-=e;continue}let n=t.kind===`arrow`||t.kind===`boulder`?1:2,r=e/n;for(let e=0;e<n&&!t.stuck;e++)if(t.x+=t.vx*r,t.y+=t.vy*r,t.z+=t.vz*r,t.vy-=9.8*r,t.kind===`boulder`)t.y<=.3&&(t.life=0);else{for(let e of this.units){if(e.side===t.side||!this.alive(e)||t.hits.includes(e.id))continue;let n=e.kind===`elephant`||e.boss?.body===`elephant`?4.2:ge.has(e.kind)||e.boss?.body===`rider`||e===this.hero&&this.mounted?2.9:2*(e.boss?.scale??1),r=t.kind===`arrow`?.2:.5;if(t.y<e.y-.1||t.y>e.y+n+.2||E(t.x,t.z,e.x,e.z)>e.r+r)continue;t.hits.push(e.id);let i=t.kind===`pilum`||t.kind===`bolt`;if(this.hurt(e,t.dmg,t.x-t.vx,t.z-t.vz,{heavy:t.kind===`bolt`,knock:t.kind===`arrow`?1.5:7,by:i?this.hero:null,shot:!0}),i&&this.ev(`stick`,e.x,e.z,t.y,1),--t.pierce<=0){t.life=0,t.stuck=!0;break}}if(t.side===0&&t.kind!==`arrow`)for(let e of this.pots)e.alive&&t.y<1.6&&E(t.x,t.z,e.x,e.z)<1&&this.burst(e);if(!t.stuck&&t.y<=.05&&(t.stuck=!0,t.y=.05,t.life=Math.min(t.life,2.5),this.ev(`stick`,t.x,t.z,.1)),!t.stuck&&t.age>.12){for(let e of this.boxes)if(t.y<e.h&&t.x>e.x0&&t.x<e.x1&&t.z>e.z0&&t.z<e.z1){t.stuck=!0,t.life=Math.min(t.life,2.5);break}for(let e of this.gates)e.hp>0&&e.side!==t.side&&t.y<e.box.h&&Math.abs(t.x)<4&&Math.abs(t.z-e.z)<.7&&(t.stuck=!0,t.life=0,this.hitGate(e,t.kind===`arrow`?1:t.dmg*.4))}}t.life-=e}this.shots.some(e=>e.life<=0)&&(this.shots=this.shots.filter(e=>e.life>0))}stepLoot(e){let t=this.hero,n=t.act!==`dead`;for(let r of this.loot){r.age+=e;let i=E(r.x,r.z,t.x,t.z);if(n&&r.age>.5&&i<(this.mounted?7:5)&&!(r.kind===`bread`&&t.hp>=t.maxHp)){let n=9+r.age*3,a=(t.x-r.x)/(i||1),o=(t.z-r.z)/(i||1);r.x+=a*Math.min(n*e,i),r.z+=o*Math.min(n*e,i),r.y=S(r.y,1+t.y,1-Math.exp(-6*e)),i<1.1&&(r.age=1e9,r.kind===`bread`?(t.hp=Math.min(t.maxHp,t.hp+r.value),this.ev(`bread`,r.x,r.z,r.y,r.value)):(this.gold+=r.value,this.ev(r.kind,r.x,r.z,r.y,r.value)));continue}r.vy-=18*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.y<.35&&(r.y=.35,r.vy=Math.abs(r.vy)>2?-r.vy*.4:0,r.vx*=.6,r.vz*=.6);let a={x:r.x,z:r.z,r:.3,y:0};this.pushOut(a,0),r.x=a.x,r.z=a.z}if(this.loot=this.loot.filter(e=>e.age<60),n){for(let e of this.chests)if(!e.open&&E(e.x,e.z,t.x,t.z)<2.6){e.open=!0,this.ev(`chest`,e.x,e.z,1);for(let t=e.gold;t>0;t-=10)this.drop(`coin`,Math.min(10,t),e.x,1,e.z);this.drop(`gem`,20,e.x,1,e.z)}}}stepRam(e){let t=this.ram;if(!t||this.phase!==`play`)return;t.moving=!1,t.hit=Math.max(0,t.hit-e);let n=this.gates[t.ring];if(!n)return;if(n.hp<=0){t.ring++,t.t=0;return}let r=n.z-5.4;if(t.z<r-.05){let n=!1,i=!1;for(let e of this.units){if(!this.alive(e)||e.post||e.asleep)continue;let r=E(e.x,e.z,t.x,t.z);e.side===0&&r<12&&(n=!0),e.side===1&&r<7&&(i=!0)}n&&!i&&(t.z=Math.min(r,t.z+3.4*e),t.x=-7*x((r-t.z)/24,0,1),t.moving=!0)}else t.t+=e,t.t>1.7&&(t.t=0,t.hit=.35,this.hitGate(n,62))}separate(){let e=this.units.filter(e=>!e.post&&e.act!==`dead`&&e.act!==`roll`);for(let t=0;t<e.length;t++){let n=e[t];for(let r=t+1;r<e.length;r++){let t=e[r],i=t.x-n.x,a=t.z-n.z,o=n.r+t.r+.12;if(i>o||i<-o||a>o||a<-o)continue;let s=Math.hypot(i,a);if(s>=o)continue;let c=s>.001?i/s:1,l=s>.001?a/s:0,u=o-s,d=this.mass(n),f=this.mass(t),p=f/(d+f);n.x-=c*u*p,n.z-=l*u*p,t.x+=c*u*(1-p),t.z+=l*u*(1-p)}}}mass(e){return e===this.hero?this.mounted?12:5:e.kind===`eagle`?1e6:e.kind===`boss`||e.kind===`elephant`||e.kind===`siege`?40:e.kind===`king`?30:e.kind===`brute`?5:e.side===0?1:1.6}pushOut(e,t){let n=!1,r=t=>{if(t.low&&e.y>.55)return;let r=x(e.x,t.x0,t.x1),i=x(e.z,t.z0,t.z1),a=e.x-r,o=e.z-i,s=a*a+o*o;if(s>=e.r*e.r)return;if(n=!0,s>1e-8){let t=Math.sqrt(s),n=(e.r-t)/t;e.x+=a*n,e.z+=o*n;return}let c=e.x-t.x0,l=t.x1-e.x,u=e.z-t.z0,d=t.z1-e.z,f=Math.min(c,l,u,d);f===c?e.x=t.x0-e.r:f===l?e.x=t.x1+e.r:e.z=f===u?t.z0-e.r:t.z1+e.r};for(let e of this.boxes)r(e);for(let e of this.gates)this.open(e,t)||r(e.box);let i=this.bound;return(e.x<-i.x||e.x>i.x||e.z<i.z0||e.z>i.z1)&&(e.x=x(e.x,-i.x,i.x),e.z=x(e.z,i.z0,i.z1),n=!0),n}walled(e,t){let n=(e,t)=>e.x>t.x0&&e.x<t.x1&&e.z>t.z0&&e.z<t.z1,r=n=>{let r=0,i=1;for(let[a,o,s,c]of[[e.x,t.x-e.x,n.x0,n.x1],[e.z,t.z-e.z,n.z0,n.z1]]){if(Math.abs(o)<1e-9){if(a<=s||a>=c)return!1;continue}let e=(s-a)/o,t=(c-a)/o;r=Math.max(r,Math.min(e,t)),i=Math.min(i,Math.max(e,t))}return r<i};return this.boxes.some(e=>!e.low&&r(e))||this.gates.some(i=>i.hp>0&&!n(e,i.box)&&!n(t,i.box)&&r(i.box))}collide(e){let t=e.x,n=e.z;if(!this.pushOut(e,e.side)||e===this.hero||e.slide>0||e.act!==`move`)return;let r=e.x-t,i=e.z-n,a=Math.hypot(r,i),o=Math.hypot(e.vx,e.vz);a<1e-4||o<.5||(e.vx*r+e.vz*i)/(a*o)>-.75||(e.slide=.7,e.slideDir=e.id%2?1:-1)}unstick(e){for(let t=0;t<4&&this.pushOut(e,e.side);t++);}finish(e){this.phase===`play`&&(this.phase=e,this.phaseT=0,this.dangers=[],this.at=null,this.ev(e))}stepMission(e){if(this.m.type!==`raid`){this.stepWaves(e);return}let t=this.m.rings[this.m.rings.length-1],n=this.m.rings.length;if(this.broken<n)return;if(!this.bossIn&&this.m.boss){this.units.filter(e=>e.side===1&&this.alive(e)&&!e.post&&this.zone(e.x,e.z)===n).length<=1&&this.spawnBoss(this.m.boss,0,t.z1-15);return}if(this.boss&&this.alive(this.boss))return;if(!this.flagStage){this.flagStage=!0,this.flag={x:0,z:t.z1-17,up:0};for(let e of this.units)e.side===1&&this.alive(e)&&(e.act=`dead`,e.at=1.6,this.ev(`kill`,e.x,e.z,1+e.y,1,`flee`));this.dangers=[];return}let r=this.flag;this.alive(this.hero)&&E(this.hero.x,this.hero.z,r.x,r.z)<4.5&&(r.up===0&&this.ev(`flag`,r.x,r.z,3),r.up+=e/1.8),r.up>=1&&this.finish(`won`)}waveAt(e){return this.m.type===`endless`?function(e,t){let n=e%5==4,r=A[(n?Math.floor(e/5):e)%A.length],i=(8+e*1.7)*(n?.55:1),a=0,o={},s=e=>{o[e]=(o[e]??0)+1,i-=j[e],a++};for(;i>=1&&a<ee;){let e=t.next()<.4?`sword`:r.kinds[Math.floor(t.next()*r.kinds.length)];s(j[e]>i||(o[e]??0)>=(M[e]??99)?`sword`:e)}return n?{kinds:o,empire:r.empire,boss:r.boss}:{kinds:o,empire:r.empire}}(e,new D(this.seed+e*7919)):this.m.waves[e]??null}take(e){if(!this.offer?.some(t=>t.id===e))return;this.offer=null,this.taken[e]=(this.taken[e]??0)+1;let t=this.hero,n=this.stats,r=this.army,i=this.gates[0],a=i.z+8,o=(e,t)=>{for(let n=0;n<t;n++)this.recruit(e,(n-(t-1)/2)*1.8,a)};switch(e){case`legion`:r.legion+=4,o(`legion`,4);break;case`archers`:r.archers+=3,o(`archer`,3);break;case`riders`:r.riders+=2,o(`rider`,2);break;case`drill`:this.drill*=1.25;for(let e of this.allies())e.hp*=1.25,e.maxHp*=1.25,e.dmg*=1.25;break;case`blade`:n.dmg*=1.18;break;case`heart`:n.maxHp*=1.2,t.maxHp=n.maxHp,t.hp=t.maxHp;break;case`shield`:n.guard*=1.3,this.guard=n.guard;break;case`gate`:i.maxHp*=1.25,i.hp=i.maxHp;break;case`spears`:n.pilums+=2,n.pilumDmg*=1.25,this.pilums=n.pilums;break;case`fury`:n.furyGain*=1.25,this.furyMeter=100;break;case`hooves`:n.trample+=35;break;case`life`:this.lives++;break;case`eagle`:this.king&&(this.king.maxHp*=1.25,this.king.hp=this.king.maxHp)}this.ev(`boon`,t.x,t.z,1)}drill=1;stepWaves(e){if(!this.waveOn){if(this.waveT-=e,this.waveT>0)return;let t=this.waveAt(this.wave+1);if(!t){this.finish(`won`);return}this.wave++,this.waveOn=!0,this.m.type===`endless`&&this.grow((e=>4+e*.9+e*e*.07)(this.wave)),this.empire=t.empire??this.m.empire,this.ev(`wave`,this.hero.x,this.hero.z,1,this.wave+1);let n=this.bound.z0+6,r=0;for(let[e,i]of Object.entries(t.kinds)){let t=e===`siege`?26:this.rng.range(-22,22);for(let a=0;a<i;a++,r++){let i=this.spawn(e,1,e===`siege`?t*(a%2?-1:1):x(t+(a%5-2)*2.2,-46,46),n+Math.floor(a/5)*2.2+r%3);i.yaw=0}}t.boss&&this.spawnBoss(t.boss,0,n+4);return}if(this.units.some(e=>e.side===1&&this.alive(e)))return;this.waveOn=!1,this.boss=null;let t=!!this.waveAt(this.wave+1),n=this.m.type===`endless`;if(this.waveT=n?5:t?7:1.6,n&&(this.alive(this.hero)||this.lives>0)){let e=function(e,t){let n=ne.filter(t=>(e[t.id]??0)<t.most),r=[];for(;r.length<3&&n.length;)r.push(n.splice(Math.floor(t.next()*n.length),1)[0]);return r}(this.taken,this.rng);this.offer=e.length?e:null}for(let e of this.gates)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.4);this.king&&(this.king.hp=Math.min(this.king.maxHp,this.king.hp+this.king.maxHp*.25)),this.reinforce(.6,0,this.gates[0].z+8),this.ev(`waveclear`,this.hero.x,this.hero.z,1,this.wave+1)}stars(){if(this.phase!==`won`)return 0;let e=this.lives>=(this.hard?2:3),t=this.m.type===`raid`?this.chests.every(e=>e.open):!this.gateFell;return 1+ +!!e+ +!!t}},be=e=>e.kind===`elephant`||e.boss?.body===`elephant`?2.4:ge.has(e.kind)||e.boss?.body===`rider`?1.9:1.15*(e.boss?.scale??1),xe=(e,t,n)=>Math.cos(w(e.yaw,Math.atan2(t-e.x,n-e.z)))>-.1,Se={skin:0xe0a878,tunic:0xa8231c,trim:0xd9a441,armor:`bands`,armorColor:0xb9c0c8,helmet:`legion`,helmetColor:0xc9ced4,crest:0xc4261d,hair:3810326,beard:-1,cape:0xa8231c,capeKind:`none`,weapon:`gladius`,weaponColor:0xdfe6ec,shield:`scutum`,shieldColor:0xb0241b,wide:1},Ce=e=>({...Se,...e}),F=e=>Object.values(e).join(`|`),we={gladius:{man:{weapon:`gladius`}},spatha:{man:{weapon:`spatha`}},axe:{man:{weapon:`axe`}},scimitar:{man:{weapon:`scimitar`,weaponColor:0xf0dca0}},khopesh:{man:{weapon:`khopesh`,weaponColor:0xe0b050}},trident:{man:{weapon:`trident`,weaponColor:0x9fd8d0}},hammer:{man:{weapon:`hammer`,weaponColor:0x9aa4ae}},bigaxe:{man:{weapon:`bigaxe`}},ice:{man:{weapon:`ice`}},flame:{man:{weapon:`flame`}},lightning:{man:{weapon:`lightning`,weaponColor:0xffe680}},legion:{man:{helmet:`legion`}},centurion:{man:{helmet:`centurion`}},gladiator:{man:{helmet:`gladiator`,helmetColor:0xc98a3a}},wolf:{man:{helmet:`wolf`,helmetColor:6971994}},horned:{man:{helmet:`horned`,helmetColor:0xb8903a}},winged:{man:{helmet:`winged`,helmetColor:0xd8dee6}},nemes:{man:{helmet:`nemes`,helmetColor:2381480}},corinth:{man:{helmet:`corinth`,helmetColor:0xc98a3a}},laurel:{man:{helmet:`laurel`,helmetColor:0xf2c14a}},turban:{man:{helmet:`turban`,helmetColor:0xf0e4c8}},lion:{man:{helmet:`lion`,helmetColor:0xc98a3a,crest:9062938}},skull:{man:{helmet:`skull`,helmetColor:0xd8d0c0}},dragon:{man:{helmet:`dragon`,helmetColor:3115594,crest:0xffb030}},sun:{man:{helmet:`sun`,helmetColor:0xf2c14a}},crown:{man:{helmet:`crown`,helmetColor:0xf2c14a}},bands:{man:{armor:`bands`,armorColor:0xb9c0c8}},chain:{man:{armor:`chain`,armorColor:0x9aa4ae}},scales:{man:{armor:`scales`,armorColor:0xc9a050}},fur:{man:{armor:`fur`,armorColor:7162928}},bronze:{man:{armor:`muscle`,armorColor:0xc07a3a}},spartan:{man:{armor:`muscle`,armorColor:0xe0ac3c}},plate:{man:{armor:`plate`,armorColor:0xc4ccd6}},black:{man:{armor:`plate`,armorColor:3025462}},gold:{man:{armor:`plate`,armorColor:0xf0bc3c}},scutum:{man:{shield:`scutum`}},round:{man:{shield:`round`}},wood:{man:{shield:`wood`}},hoplon:{man:{shield:`hoplon`}},tower:{man:{shield:`tower`}},lionshield:{man:{shield:`lion`}},spiked:{man:{shield:`spiked`}},sunshield:{man:{shield:`sun`}},red:{man:{capeKind:`plain`,cape:0xa8231c}},blue:{man:{capeKind:`plain`,cape:2381480}},purple:{man:{capeKind:`plain`,cape:6957706}},white:{man:{capeKind:`plain`,cape:0xf0ece4}},furcape:{man:{capeKind:`fur`,cape:4872810}},eagle:{man:{capeKind:`eagle`,cape:9048096}},shadow:{man:{capeKind:`rags`,cape:1709086}},wings:{man:{capeKind:`wings`,cape:0xffffff}},brown:{horse:{coat:8014378,mane:1970698,extra:`none`}},midnight:{horse:{coat:2235424,mane:920076,extra:`none`}},snow:{horse:{coat:0xf0ece4,mane:0xd8d0c0,extra:`none`}},sand:{horse:{coat:0xd8a860,mane:0xf4ead0,extra:`none`}},zebra:{horse:{coat:0xf0ece4,mane:1774866,extra:`stripes`}},unicorn:{horse:{coat:0xfaf4fc,mane:0xe89ac8,extra:`horn`}},pegasus:{horse:{coat:0xf4f6fc,mane:0xffe9a8,extra:`wings`}},inferno:{horse:{coat:2757648,mane:0xff5a12,extra:`flame`}},saddle:{horse:{armor:`saddle`}},mail:{horse:{armor:`mail`}},golden:{horse:{armor:`gold`}},dark:{horse:{armor:`dark`}},"c-red":Te(0xa8231c,0xc4261d),"c-blue":Te(2381480,3832024),"c-green":Te(3111482,4761680),"c-orange":Te(0xc8641a,0xf08a2a),"c-white":Te(0xe8e2d4,0xffffff),"c-black":Te(2499114,3814462),"c-purple":Te(6957706,9058992),"c-gold":Te(0xd89a20,0xffc83a)};function Te(e,t){return{man:{tunic:e,crest:t,shieldColor:e},horse:{cloth:e}}}var Ee={coat:8014378,mane:1970698,cloth:0xa8231c,trim:0xe0ac3c,armor:`saddle`,extra:`none`},I=[`color`,...re.filter(e=>e!==`color`)];function et(e,t,n){let r={},i=Ee;for(let a of I){let o=we[(n?.slot===a?n:c(a,e,t)).id];r={...r,...o?.man},i={...i,...o?.horse}}return{look:Ce(r),horse:i}}function L(e,t=null,...n){let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t??{}))n!=null&&n!==!1&&(e.startsWith(`on`)?a.addEventListener(e.slice(2),n):e===`style`?a.setAttribute(`style`,String(n)):e in a&&e!==`list`?a[e]=n:a.setAttribute(e,String(n)));return a.append(...n.filter(e=>!!e)),a}function tt(e,t=`0 0 48 48`,n=``){let r=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${t}" class="${n}" aria-hidden="true">${e}</svg>`,`image/svg+xml`);return document.importNode(r.documentElement,!0)}var nt=`#ffd56a`,rt=`#5a2a10`,it=`#fff6e0`,at=`#d8322a`,ot=`#dfe6ec`,st={sword:`<path d="M39 5 43 9 21 33 15 27z" fill="${ot}" stroke="${rt}" stroke-width="2"/><path d="M39 5 41 7 18 30 15 27z" fill="#fff"/><path d="M10 25 23 38" stroke="${nt}" stroke-width="5" stroke-linecap="round"/><path d="M15 33 7 41" stroke="#8a4a22" stroke-width="5" stroke-linecap="round"/><circle cx="6.500" cy="41.500" r="3.500" fill="${nt}"/>`,shield:`<path d="M8 7h32v18c0 9-8 15-16 18C16 40 8 34 8 25z" fill="${at}" stroke="${nt}" stroke-width="3"/><circle cx="24" cy="22" r="5" fill="${nt}"/><path d="M24 10v7M24 27v9M12 14l7 5M36 14l-7 5M13 30l6-5M35 30l-6-5" stroke="${nt}" stroke-width="2.500" stroke-linecap="round"/>`,horse:`<path d="M14 43c-1-9 2-13 6-17-5 2-9 3-12 1-2-2-1-5 2-7l10-9 1-6 5 5c9 1 14 9 14 18 0 7-2 11-2 15z" fill="#a8642f" stroke="${rt}" stroke-width="2"/><path d="M26 10c9 1 14 9 14 18 0 7-2 11-2 15h-6c3-9 3-23-6-33z" fill="${rt}"/><circle cx="20" cy="17" r="2" fill="#fff"/><circle cx="20" cy="17" r="1" fill="#000"/>`,whistle:`<path d="M6 18h20l4-5h5v6a12 12 0 1 1-20 5H6z" fill="${nt}" stroke="${rt}" stroke-width="2"/><circle cx="24" cy="29" r="5" fill="${rt}"/><path d="M38 8l4-4M41 14h5M34 7V2" stroke="${it}" stroke-width="2.500" stroke-linecap="round"/>`,pilum:`<path d="M5 43 32 16" stroke="#b07a45" stroke-width="4" stroke-linecap="round"/><path d="M29 14 43 5 34 19z" fill="${ot}" stroke="${rt}" stroke-width="2"/><path d="M5 43l-1-8 6-6 1 7 7 1-6 6z" fill="${at}"/>`,roll:`<path d="M38 13A17 17 0 1 0 41 27" fill="none" stroke="${it}" stroke-width="5" stroke-linecap="round"/><path d="M41 5v12H29z" fill="${nt}"/><circle cx="24" cy="24" r="6" fill="${nt}"/>`,jump:`<path d="M8 40c4-22 24-26 31-6" fill="none" stroke="${it}" stroke-width="4" stroke-dasharray="4 5" stroke-linecap="round"/><path d="M24 4l11 13H28v10h-8V17h-7z" fill="${nt}" stroke="${rt}" stroke-width="2"/>`,fury:`<path d="M25 3c3 9 14 14 14 27a15 15 0 0 1-30 0c0-7 4-10 5-16 4 2 5 5 6 8 4-6 5-11 5-19z" fill="#ff7a1c" stroke="#7a1a05" stroke-width="2"/><path d="M24 21c2 5 7 8 7 14a7 7 0 0 1-14 0c0-6 5-8 7-14z" fill="#ffe27a"/>`,follow:`<path d="M22 5h3v39h-3z" fill="#b07a45"/><path d="M8 11h31v14l-5-3-5 3-5-3-6 3-5-3-5 3z" fill="#2f9a50" stroke="${nt}" stroke-width="2"/><circle cx="23.500" cy="6" r="4" fill="${nt}"/>`,charge:`<path d="M22 5h3v39h-3z" fill="#b07a45"/><path d="M8 11h31v14l-5-3-5 3-5-3-6 3-5-3-5 3z" fill="${at}" stroke="${nt}" stroke-width="2"/><path d="M15 17h12l-3-3 3 3-3 3" stroke="${it}" stroke-width="2.500" fill="none"/><circle cx="23.500" cy="6" r="4" fill="${nt}"/>`,wall:`<g stroke="${nt}" stroke-width="2" fill="#3466c0"><path d="M3 14h13v24H3zM17.500 14h13v24h-13zM32 14h13v24H32z"/></g><g fill="${nt}"><circle cx="9.500" cy="26" r="3"/><circle cx="24" cy="26" r="3"/><circle cx="38.500" cy="26" r="3"/></g>`,ballista:`<path d="M24 6v34" stroke="#b07a45" stroke-width="5"/><path d="M5 20c8-9 30-9 38 0" fill="none" stroke="${at}" stroke-width="5" stroke-linecap="round"/><path d="M5 20l19 14 19-14" fill="none" stroke="${it}" stroke-width="2"/><path d="M24 2l5 9H19z" fill="${ot}"/>`,leave:`<path d="M8 6h20v36H8z" fill="#7a4a26" stroke="${nt}" stroke-width="2"/><path d="M22 24h20M34 16l8 8-8 8" fill="none" stroke="${it}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,coin:`<circle cx="24" cy="24" r="19" fill="#e8a820" stroke="#8a5a10" stroke-width="2"/><circle cx="24" cy="24" r="14" fill="${nt}"/><path d="M17 31c0-8 2-15 7-15s7 7 7 15zM19 18l5-5 5 5" fill="#b87a14"/>`,pause:`<path d="M14 9h7v30h-7zM27 9h7v30h-7z" fill="${it}"/>`,star:`<path d="M24 4l6 13 14 2-10 10 2.500 14L24 36l-12.500 7L14 29 4 19l14-2z" fill="${nt}" stroke="#8a5a10" stroke-width="2"/>`,nostar:`<path d="M24 4l6 13 14 2-10 10 2.500 14L24 36l-12.500 7L14 29 4 19l14-2z" fill="rgba(0,0,0,.35)" stroke="#8a6a40" stroke-width="2"/>`,eagle:`<path d="M24 9c3 0 4 2 4 4 5-1 11-3 17-8-1 11-7 17-14 19l2 8-6-3-3 8-3-8-6 3 2-8C10 22 4 16 3 5c6 5 12 7 17 8 0-2 1-4 4-4z" fill="${nt}" stroke="#8a5a10" stroke-width="1.500"/>`,lock:`<path d="M14 21v-6a10 10 0 0 1 20 0v6" fill="none" stroke="#9a8a70" stroke-width="5"/><rect x="9" y="20" width="30" height="22" rx="4" fill="#6a5a48" stroke="#3a2a1c" stroke-width="2"/><circle cx="24" cy="30" r="4" fill="#2a1c10"/>`,heart:`<path d="M24 42C8 31 4 23 6 15c3-9 14-9 18-1 4-8 15-8 18 1 2 8-2 16-18 27z" fill="${at}" stroke="#5a0a0a" stroke-width="2"/>`,castle:`<path d="M6 42V16h5v5h5v-5h5v5h6v-5h5v5h5v-5h5v26z" fill="#d8c8a4" stroke="${rt}" stroke-width="2"/><path d="M19 42V33a5 5 0 0 1 10 0v9z" fill="${rt}"/><path d="M24 16V4l11 4-11 4" fill="${at}" stroke="${rt}" stroke-width="1.500"/>`,helmet:`<path d="M10 14C12 5 36 5 38 14l-3 3H13z" fill="${at}" stroke="${rt}" stroke-width="2"/><path d="M11 30c-1-12 4-17 13-17s14 5 13 17l-2 12h-6l1-12-6-2-6 2 1 12h-6z" fill="${ot}" stroke="${rt}" stroke-width="2"/><path d="M11 27h26" stroke="${nt}" stroke-width="3"/>`,armor:`<path d="M9 12l9-5c2 4 10 4 12 0l9 5-3 9 1 20H11l1-20z" fill="${ot}" stroke="${rt}" stroke-width="2"/><path d="M12 22h24M12 28h24M11.500 34h25" stroke="${rt}" stroke-width="1.500"/><circle cx="24" cy="16" r="3" fill="${nt}"/>`,cape:`<path d="M16 7h16l7 34c-5 3-9-1-15 1s-10 2-15-1z" fill="${at}" stroke="${rt}" stroke-width="2"/><path d="M20 12l-4 27M28 12l4 27M24 12v28" stroke="#8a1610" stroke-width="2"/><circle cx="16" cy="8" r="4" fill="${nt}"/><circle cx="32" cy="8" r="4" fill="${nt}"/>`,saddle:`<path d="M6 16c8-7 28-7 36 0l-3 21c-9 4-21 4-30 0z" fill="${at}" stroke="${nt}" stroke-width="3"/><path d="M14 14c4 7 16 7 20 0l1-5c-6 5-16 5-22 0z" fill="#8a5a30" stroke="${rt}" stroke-width="2"/><circle cx="24" cy="29" r="4" fill="${nt}"/>`,paint:`<path d="M24 5C12 5 4 13 4 24s9 19 20 19c5 0 5-4 3-7s0-6 4-6h6c4 0 7-3 7-8C44 12 35 5 24 5z" fill="#e8c890" stroke="${rt}" stroke-width="2"/><circle cx="14" cy="18" r="4" fill="${at}"/><circle cx="24" cy="12" r="4" fill="${nt}"/><circle cx="34" cy="17" r="4" fill="#3a6ad0"/><circle cx="13" cy="29" r="4" fill="#3f9a50"/>`,bow:`<path d="M12 5c22 6 26 26 24 37" fill="none" stroke="#a8642f" stroke-width="5" stroke-linecap="round"/><path d="M12 5 36 42" stroke="${it}" stroke-width="2"/><path d="M7 41 38 12" stroke="${nt}" stroke-width="3"/><path d="M42 8l-3 10-7-7z" fill="${ot}" stroke="${rt}" stroke-width="1.500"/>`,crown:`<path d="M5 14l10 9 9-16 9 16 10-9-4 25H9z" fill="${nt}" stroke="#8a5a10" stroke-width="2"/><circle cx="24" cy="31" r="4" fill="${at}"/><circle cx="14" cy="31" r="2.500" fill="#3a6ad0"/><circle cx="34" cy="31" r="2.500" fill="#3a6ad0"/>`},ct=(e,t=``)=>tt(st[e],`0 0 48 48`,t),lt={weapon:[`Weapons`,`sword`],helmet:[`Helmets`,`helmet`],armor:[`Armor`,`armor`],shield:[`Shields`,`shield`],cape:[`Capes`,`cape`],horse:[`Horses`,`horse`],barding:[`Horse armor`,`saddle`],color:[`Colors`,`paint`],army:[`Army`,`follow`]},ut={fire:`Burns enemies`,ice:`Makes enemies slow`,lightning:`Jumps to more enemies`},dt={legion:`shield`,archers:`bow`,riders:`horse`,level:`star`},ft=(e,t)=>!e.need||(e.need===`king`?t.king:(t.stars[e.need]??0)>0),pt=e=>i.filter(t=>t.need&&ft(t,e)&&!e.seen.includes(t.id)&&!e.owned.includes(t.id)),mt={KeyJ:`attack`,KeyK:`shield`,ShiftLeft:`shield`,Space:`dodge`,KeyF:`pilum`,KeyR:`fury`,KeyE:`use`,KeyQ:`order`},ht=class{pad;stick={x:0,y:0,on:!1,bx:0,by:0};held=new Set;tapped=new Set;down=new Set;stickId=-1;lookId=-1;lx=0;ly=0;dx=0;dy=0;idle=9;touch=matchMedia(`(pointer: coarse)`).matches;sens=1;active=!1;order=`follow`;onPause=()=>void 0;constructor(e){this.pad=e,e.addEventListener(`pointerdown`,e=>this.start(e)),e.addEventListener(`pointermove`,e=>this.move(e));for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,e=>this.end(e));e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>this.key(e,!0)),addEventListener(`keyup`,e=>this.key(e,!1)),addEventListener(`blur`,()=>this.clear()),document.addEventListener(`mousemove`,t=>{document.pointerLockElement===e&&this.turn(t.movementX,t.movementY,.0026)}),e.addEventListener(`mousedown`,e=>{e.preventDefault(),this.active&&this.mouse(e.button,!0)}),document.addEventListener(`mouseup`,e=>this.mouse(e.button,!1));let t=!1;document.addEventListener(`pointerlockchange`,()=>{let n=document.pointerLockElement===e;t&&!n&&this.active&&this.onPause(),t=n})}setTouch(e){this.touch=e}mouse(e,t){let n=e===0?`attack`:e===2?`shield`:e===1?`pilum`:null;n&&(t?this.press(n):this.release(n))}turn(e,t,n){this.dx+=e*n*this.sens,this.dy+=t*n*this.sens,this.idle=0}start(e){if(this.active){if(e.pointerType===`mouse`){if(this.setTouch(!1),document.pointerLockElement!==this.pad){try{this.pad.requestPointerLock()?.catch?.(()=>void 0)}catch{}this.lookId=e.pointerId,this.lx=e.clientX,this.ly=e.clientY}}else e.preventDefault(),this.setTouch(!0),this.pad.setPointerCapture?.(e.pointerId),e.clientX<innerWidth*.42&&this.stickId<0?(this.stickId=e.pointerId,Object.assign(this.stick,{on:!0,bx:e.clientX,by:e.clientY,x:0,y:0})):this.lookId<0&&(this.lookId=e.pointerId,this.lx=e.clientX,this.ly=e.clientY)}}move(e){if(e.pointerId===this.stickId){let t=e.clientX-this.stick.bx,n=e.clientY-this.stick.by,r=Math.hypot(t,n);r>58*1.35&&(this.stick.bx+=t/r*(r-58*1.35),this.stick.by+=n/r*(r-58*1.35));let i=r>6?Math.min(1,r/58)/r:0;this.stick.x=t*i,this.stick.y=-n*i}else e.pointerId===this.lookId&&document.pointerLockElement!==this.pad&&(this.turn(e.clientX-this.lx,e.clientY-this.ly,e.pointerType===`mouse`?.004:.0058),this.lx=e.clientX,this.ly=e.clientY)}end(e){e.pointerId===this.stickId&&(this.stickId=-1,Object.assign(this.stick,{on:!1,x:0,y:0})),e.pointerId===this.lookId&&(this.lookId=-1)}bind(e,t){let n=-1,r=0,i=0;e.addEventListener(`pointerdown`,a=>{this.active&&(a.preventDefault(),a.stopPropagation(),this.setTouch(a.pointerType!==`mouse`),n=a.pointerId,r=a.clientX,i=a.clientY,e.setPointerCapture?.(n),this.press(t),e.classList.add(`on`))}),e.addEventListener(`pointermove`,e=>{e.pointerId===n&&(this.turn(e.clientX-r,e.clientY-i,.0058),r=e.clientX,i=e.clientY)});for(let r of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(r,r=>{r.pointerId===n&&(n=-1,this.release(t),e.classList.remove(`on`))});e.addEventListener(`contextmenu`,e=>e.preventDefault())}press(e){this.tapped.add(e),this.down.add(e)}release(e){this.down.delete(e)}key(e,t){if(!(e.target instanceof HTMLInputElement)){if(t&&(e.code===`Escape`||e.code===`KeyP`)&&!e.repeat)this.active&&document.pointerLockElement!==this.pad&&this.onPause();else if(this.active){if((e.code===`Space`||e.code.startsWith(`Arrow`)||e.code===`Tab`)&&e.preventDefault(),t&&!e.repeat){this.setTouch(!1);let t=mt[e.code];t&&this.press(t),e.code===`Digit1`&&(this.want=`follow`),e.code===`Digit2`&&(this.want=`charge`),e.code===`Digit3`&&(this.want=`wall`)}if(t)this.held.add(e.code);else{this.held.delete(e.code);let t=mt[e.code];t&&this.release(t)}}else if(!t){this.held.delete(e.code);let t=mt[e.code];t&&this.release(t)}}}want=null;clear(){this.held.clear(),this.down.clear(),this.tapped.clear(),this.stickId=this.lookId=-1,Object.assign(this.stick,{on:!1,x:0,y:0}),this.dx=this.dy=0}read(e,t,n){let r=le(),i=(...e)=>e.some(e=>this.held.has(e));return this.idle+=e,i(`ArrowLeft`)&&(this.dx-=2.4*e,this.idle=0),i(`ArrowRight`)&&(this.dx+=2.4*e,this.idle=0),i(`ArrowUp`)&&(this.dy-=1.2*e),i(`ArrowDown`)&&(this.dy+=1.2*e),r.mx=x(this.stick.x+ +!!i(`KeyD`)-+!!i(`KeyA`),-1,1),r.my=x(this.stick.y+ +!!i(`KeyW`)-+!!i(`KeyS`),-1,1),r.camYaw=t,r.camPitch=n,r.attack=this.tapped.has(`attack`)||this.down.has(`attack`),r.shield=this.down.has(`shield`),r.dodge=this.tapped.has(`dodge`),r.pilum=this.tapped.has(`pilum`),r.fury=this.tapped.has(`fury`),r.use=this.tapped.has(`use`),this.want?(r.order=this.want,this.want=null):this.tapped.has(`order`)&&(r.order=this.order===`follow`?`charge`:this.order===`charge`?`wall`:`follow`),this.tapped.clear(),r}},gt={follow:`Follow me!`,charge:`Charge!`,wall:`Shield wall!`},_t=e=>{let t=L(`i`),n=L(`b`);return{el:L(`div.bar.${e}`,null,n,t),set:e=>{let r=`scaleX(${x(e,0,1).toFixed(3)})`;t.style.transform=r,n.style.transform=r}}},vt=class{c;el;hp=_t(`hp`);guard=_t(`guard`);fury=_t(`fury`);boss=_t(`boss`);king=_t(`king`);lives=L(`div.lives`);gold=L(`span`);goal=L(`div.goal`);big=L(`div.big`);note=L(`div.note`);bossBox;bossName=L(`span`);kingBox;kingName=L(`span`);arrow=L(`div.arrow`,null,L(`i`));hurt=L(`div.hurt`);glow=L(`div.furyglow`);stick=L(`div.stick`,null,L(`i`));army=L(`b`);men=L(`span`);btn;pil=L(`b`);nums=[];icons={};seenLives=-1;bigT=0;noteT=0;queue=[];shownGold=-1;cross=L(`div.cross`);constructor(e,t){this.c=e;let n=(t,n,r,...i)=>{let a=L(`div.btn.${t}`,{role:`button`,"aria-label":t},L(`div.face`,null,ct(n)),L(`kbd`,null,r),...i);return this.icons[t]=n,e.bind(a,t),a};this.btn={attack:n(`attack`,`sword`,`Left click`),shield:n(`shield`,`shield`,`Right click`),dodge:n(`dodge`,`roll`,`Space`),pilum:n(`pilum`,`pilum`,`F`,this.pil),fury:n(`fury`,`fury`,`R`),use:n(`use`,`whistle`,`E`),order:n(`order`,`follow`,`Q`,this.army)};for(let e=0;e<18;e++)this.nums.push({el:L(`div.num`),t:9,x:0,y:0,z:0,vx:0});this.bossBox=L(`div.bossbox`,null,this.bossName,this.boss.el),this.kingBox=L(`div.kingbox`,null,this.kingName,this.king.el),this.el=L(`div.hud`,null,this.hurt,this.glow,...this.nums.map(e=>e.el),this.cross,this.arrow,L(`div.me`,null,L(`div.face`,null,ct(`eagle`)),L(`div.bars`,null,this.hp.el,this.guard.el,this.fury.el,L(`div.row`,null,this.lives,this.men))),L(`div.top`,null,this.goal,this.kingBox,this.bossBox),L(`div.right`,null,L(`div.gold`,null,ct(`coin`),this.gold),L(`button.pause`,{"aria-label":`Pause`,onclick:t},ct(`pause`))),this.big,this.note,this.stick,L(`div.pad`,null,...Object.values(this.btn)))}reset(){this.queue=[],this.bigT=this.noteT=0,this.big.className=`big`,this.note.className=`note`;for(let e of this.nums)e.t=9,e.el.style.opacity=`0`;this.shownGold=-1,this.seenLives=-1}shout(e,t=``){this.big.textContent=e,this.big.className=`big`,this.big.offsetWidth,this.big.className=`big on ${t}`,this.bigT=2.1}tell(e,t=e){this.queue.push([e,t])}get telling(){return this.noteT>0||this.queue.length>0}react(e,t){let n=(t,n,r=e.y+.6)=>{let i=this.nums.reduce((e,t)=>e.t>t.t?e:t);Object.assign(i,{t:0,x:e.x,y:r,z:e.z,vx:(Math.random()-.5)*1.6}),i.el.textContent=t,i.el.className=`num ${n}`};switch(e.k){case`hit`:e.s===`n`&&e.n>=1&&n(String(Math.round(e.n)),e.n>45?`crit`:``);break;case`hurt`:n(`-${Math.round(e.n)}`,`bad`,2.4),this.hurt.classList.remove(`on`),this.hurt.offsetWidth,this.hurt.classList.add(`on`);break;case`parry`:n(`Perfect block!`,`good`,2.6);break;case`bread`:n(`+${e.n}`,`good`,2.4);break;case`chest`:this.shout(`Treasure!`,`gold`);break;case`gatebreak`:this.shout(t.m.type===`raid`?`The gate is open!`:`The gate is broken!`,t.m.type===`raid`?`gold`:`bad`);break;case`bossin`:this.shout(e.s,`bad`);break;case`bossdown`:this.shout(`Victory over the chief!`,`gold`);break;case`wave`:this.shout(t.m.type===`endless`||e.n<t.m.waves.length?`Wave ${e.n}`:`Last wave!`,`bad`);break;case`waveclear`:this.shout(`Wave beaten!`,`gold`);break;case`fury`:this.shout(`Fury of Rome!`,`fire`);break;case`order`:this.shout(gt[e.s],`small`);break;case`down`:this.shout(e.n>0?`Get up, soldier!`:`You have fallen`,`bad`);break;case`reinforce`:t.t>2&&this.tell(`${e.n} new soldiers join you!`);break;case`flag`:this.shout(`For Rome!`,`gold`)}}swap(e,t){this.icons[e]!==t&&(this.icons[e]=t,this.btn[e].querySelector(`svg`).replaceWith(ct(t)))}update(e,t,n){let r=e.hero;this.hp.set(r.hp/r.maxHp),this.guard.set(e.guard/e.stats.guard),this.guard.el.classList.toggle(`broken`,e.guardBroken>0),this.fury.set(e.furyT>0?e.furyT/8:e.furyMeter/100),this.fury.el.classList.toggle(`full`,e.furyMeter>=100||e.furyT>0),this.glow.classList.toggle(`on`,e.furyT>0),this.seenLives!==e.lives&&(this.seenLives=e.lives,this.lives.replaceChildren(...Array.from({length:Math.max(0,e.lives)},()=>ct(`heart`)))),this.shownGold!==e.gold&&(this.shownGold=e.gold,this.gold.textContent=String(e.gold),this.gold.parentElement.classList.remove(`pop`),this.gold.offsetWidth,this.gold.parentElement.classList.add(`pop`));let i=e.allies().length;this.army.textContent=String(i),this.men.textContent=`${i} soldiers`;let a=e.goal();this.goal.textContent!==a.text&&(this.goal.textContent=a.text);let o=e.boss&&e.alive(e.boss)?e.boss:null;if(this.bossBox.classList.toggle(`on`,!!o),o&&(this.bossName.textContent=o.boss.name,this.boss.set(o.hp/o.maxHp)),this.kingBox.classList.toggle(`on`,!!e.king),e.king){let t=e.gates[0],n=t.hp>0;this.kingName.textContent=n?`Gate`:e.m.type===`endless`?`Eagle`:`King`,this.king.set(n?t.hp/t.maxHp:e.king.hp/e.king.maxHp),this.kingBox.classList.toggle(`danger`,!n)}let s=e.useHint();this.swap(`use`,s===`mount`||s===`dismount`?`horse`:s===`ballista`?`ballista`:s===`leave`?`leave`:`whistle`),this.btn.use.classList.toggle(`hot`,s===`mount`||s===`ballista`),this.swap(`dodge`,e.mounted?`jump`:`roll`),this.swap(`order`,e.order),this.swap(`attack`,e.at?`ballista`:`sword`),this.btn.fury.classList.toggle(`hot`,e.furyMeter>=100&&e.furyT<=0),this.btn.fury.classList.toggle(`dim`,e.furyMeter<100),this.pil.textContent=String(e.pilums),this.btn.pilum.classList.toggle(`dim`,e.pilums<1),this.btn.dodge.classList.toggle(`dim`,e.dodgeCool>.05),this.btn.shield.classList.toggle(`dim`,e.guardBroken>0),this.el.classList.toggle(`keys`,!this.c.touch),this.cross.classList.toggle(`on`,!!e.at||!this.c.touch);let c=this.c.stick;this.stick.classList.toggle(`on`,c.on),c.on?(this.stick.style.transform=`translate(${c.bx}px, ${c.by}px)`,this.stick.firstChild.style.transform=`translate(${c.x*46}px, ${-c.y*46}px)`):(this.stick.style.transform=``,this.stick.firstChild.style.transform=``);let l=t.project(a.x,1.5,a.z),u=!l.front||l.x<.06||l.x>.94||l.y<.05||l.y>.95;if(this.arrow.classList.toggle(`on`,a.show&&u&&E(a.x,a.z,r.x,r.z)>4),a.show&&u){let e=(l.x-.5)*(l.front?1:-1),t=(l.y-.5)*(l.front?1:-1);l.front||(t=Math.abs(t)+.2);let n=Math.max(Math.abs(e)/.4,Math.abs(t)/.3,.01);e/=n,t/=n,this.arrow.style.transform=`translate(${(e+.5)*innerWidth}px, ${(t+.5)*innerHeight}px) rotate(${Math.atan2(t*innerHeight,e*innerWidth)}rad)`}for(let e of this.nums){if(e.t>1)continue;e.t+=n*1.25;let r=t.project(e.x+e.vx*e.t,e.y+e.t*1.4,e.z);e.el.style.opacity=r.front?String(x(2.2-e.t*2.2,0,1)):`0`,e.el.style.transform=`translate(${r.x*innerWidth}px, ${r.y*innerHeight}px) translate(-50%, -50%) scale(${1.5-Math.min(.5,e.t*3)})`}if(this.bigT>0&&(this.bigT-=n)<=0&&(this.big.className=`big`),this.noteT>0)(this.noteT-=n)<=0&&(this.note.className=`note`);else if(this.queue.length){let[e,t]=this.queue.shift();this.note.textContent=this.c.touch?e:t,this.note.className=`note on`,this.noteT=2.4+this.note.textContent.length*.045}}},yt=(e,t,n=`btn2`)=>L(`button.${n}`,{type:`button`,onclick:t},e),bt=(...e)=>L(`div.page.veil`,null,L(`div.sheet`,null,...e)),xt=(e,t=!1)=>L(`div.stars`,{"aria-label":`${e} of 3 stars`},...[1,2,3].map(n=>{let r=ct(n<=e?`star`:`nostar`,t&&n<=e?`new`:``);return r.style.animationDelay=`${.25+n*.28}s`,r})),St=(e,t)=>{let n=!t||t.stars()>=2&&t.lives>=(t.hard?2:3),r=t?e.type===`raid`?t.chests.every(e=>e.open):!t.gateFell:!0,i=!t||t.phase===`won`,a=(e,t)=>L(e?`li`:`li.off`,null,ct(e?`star`:`nostar`),t);return L(`ul.goals`,null,a(i,e.type===`raid`?`Raise your flag in the castle`:`Protect the king`),a(n,`Do not fall once`),a(r,e.type===`raid`?`Find all ${e.chests.length} treasure chests`:`Do not let them break the gate`))},Ct={legion:`wall`,archers:`bow`,riders:`horse`,drill:`star`,blade:`sword`,heart:`heart`,shield:`shield`,gate:`castle`,spears:`pilum`,fury:`fury`,hooves:`saddle`,life:`helmet`,eagle:`eagle`},wt={bandits:[366,150],gauls:[214,196],night:[382,262],carthage:[372,428],egypt:[742,478],siege:[500,312],sparta:[592,352],vikings:[420,66],persia:[900,318],dark:[742,128]},Tt=(e,t)=>`<path d="M${e} ${t}l-7 14h14zM${e} ${t+7}l-9 15h18z" fill="#6f8a4a" stroke="#4a5a2c" stroke-width="1"/>`,Et=(e,t,n=1,r=!1)=>`<path d="M${e-20*n} ${t+18*n}L${e} ${t-14*n}L${e+20*n} ${t+18*n}z" fill="#b0895a" stroke="#6a4a28" stroke-width="1.500"/><path d="M${e} ${t-14*n}l${7*n} ${11*n}-${4*n} ${2*n}-${3*n}-${4*n}-${4*n} ${5*n}-${3*n}-${4*n}z" fill="${r?`#fff`:`#e8d4a8`}"/>`,en=(e,t)=>`<path d="M${e} ${t}q6-6 12 0t12 0t12 0" fill="none" stroke="#5a93a0" stroke-width="2" opacity=".7"/>`,tn=(e,t)=>`<g stroke="#4a2c14" stroke-width="1.500"><path d="M${e-20} ${t}h40c-3 10-9 13-20 13s-17-3-20-13z" fill="#8a5a30"/><path d="M${e} ${t}v-28"/><path d="M${e+1} ${t-27}c14 5 15 17 1 23z" fill="#c8362a"/></g>`,nn=(e,t,n)=>`<path d="M${e} ${t-24*n}l${24*n} ${24*n}h-${48*n}z" fill="#e8c070" stroke="#8a6228" stroke-width="1.500"/><path d="M${e} ${t-24*n}l${24*n} ${24*n}h-${16*n}z" fill="#c89a4a"/>`,rn=[{id:`start`,after:null,age:0,rank:`Soldier`,beats:[{who:`king`,text:`Come closer, soldier. I am the king of Rome.`,shot:`wide`},{who:`king`,text:`Enemies stand on all sides of my kingdom. They take our gold and burn our villages.`,shot:`king`},{who:`you`,text:`What can I do, my king?`,shot:`hero`,kneel:!0},{who:`king`,text:`Take this horse and ten brave men. Raid their castles, and bring our gold home!`,shot:`king`},{who:`you`,text:`For Rome!`,shot:`hero`,cheer:!0}]},{id:`night`,after:`night`,age:0,rank:`Centurion`,beats:[{who:`king`,text:`They came in the night, and you stood at my gate. You saved my life!`,shot:`king`},{who:`king`,text:`Kneel down, soldier. Stand up as a centurion of Rome!`,shot:`wide`,kneel:!0},{who:`army`,text:`Hail, Centurion!`,shot:`hero`,cheer:!0}]},{id:`siege`,after:`siege`,age:1,rank:`General`,beats:[{who:`king`,text:`Look at me. My hair is gray now. How many years do we fight together?`,shot:`king`},{who:`you`,text:`Many years, my king. And many more will come.`,shot:`hero`},{who:`king`,text:`The black rider got away. Somebody stronger sends all these armies. Find him, General!`,shot:`king`},{who:`army`,text:`Hail, General!`,shot:`hero`,cheer:!0}]},{id:`vikings`,after:`vikings`,age:2,rank:`Right hand of the king`,beats:[{who:`king`,text:`My friend, I am too old. I cannot lift my sword anymore.`,shot:`king`},{who:`you`,text:`Then I will be your sword.`,shot:`hero`,kneel:!0},{who:`king`,text:`Lead the army without me. Persia is next, and behind it waits Malachar, the Dark Emperor.`,shot:`king`}]},{id:`crown`,after:`dark`,age:2,rank:`King of Rome`,beats:[{who:`king`,text:`You did it! Malachar has fallen, and Rome is free.`,shot:`king`},{who:`king`,text:`You came to me as a soldier. You rode in front of every battle.`,shot:`wide`},{who:`king`,text:`I am too old to be king. Rome needs somebody brave. Rome needs you.`,shot:`crown`,kneel:!0},{who:`king`,text:`Take my crown. Stand up, King of Rome!`,shot:`crown`,kneel:!0,crown:!0},{who:`army`,text:`Hail to the king! Hail to the king!`,shot:`hail`,crown:!0,cheer:!0},{who:`you`,text:`I will protect this kingdom forever!`,shot:`hail`,crown:!0,cheer:!0}]}],an=e=>`story:${e.id}`,on=(e,t)=>!e.after||(t.stars[e.after]??0)>0,sn=e=>{let t=rn.filter(t=>on(t,e)).at(-1);return e.seen.includes(an(t))?null:t},cn=e=>(e.king?rn.at(-1):rn.filter(t=>on(t,e)&&t.id!==`crown`).at(-1)).rank,ln={king:`The king`,you:`You`,army:`The army`},un=`attached`,dn=1e3,fn=1001,pn=1002,mn=1003,hn=1004,gn=1005,_n=1006,vn=1007,yn=1008,bn=1009,xn=1010,Sn=1011,Cn=1012,wn=1013,Tn=1014,En=1015,er=1016,tr=1017,nr=1018,rr=1020,ir=35902,ar=35899,or=1021,sr=1022,cr=1023,lr=1026,ur=1027,dr=1028,fr=1029,pr=1030,mr=1031,hr=1033,gr=33776,_r=33777,vr=33778,yr=33779,br=35840,xr=35841,Sr=35842,Cr=35843,wr=36196,Tr=37492,Er=37496,ei=37488,ti=37489,ni=37490,ri=37491,ii=37808,ai=37809,oi=37810,si=37811,ci=37812,li=37813,ui=37814,di=37815,fi=37816,pi=37817,mi=37818,hi=37819,gi=37820,_i=37821,vi=36492,yi=36494,bi=36495,xi=36283,Si=36284,Ci=36285,wi=36286,Ti=2300,Ei=2301,ea=2302,ta=2303,na=2400,ra=2401,ia=2402,aa=3200,oa=`srgb`,sa=`srgb-linear`,ca=`linear`,la=`srgb`,ua=7680,da=35044,fa=2e3;function pa(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ma={};function ha(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ga(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=ga(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=ga(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _a(...e){let t=e.join(` `);t in ma||(ma[t]=!0,R(...e))}var va={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ya=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ba=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xa=Math.PI/180,Sa=180/Math.PI;function Ca(){let e=crypto.getRandomValues(new Int32Array(1))[0],t=crypto.getRandomValues(new Int32Array(1))[0],n=crypto.getRandomValues(new Int32Array(1))[0],r=crypto.getRandomValues(new Int32Array(1))[0];return(ba[e&255]+ba[e>>8&255]+ba[e>>16&255]+ba[e>>24&255]+`-`+ba[t&255]+ba[t>>8&255]+`-`+ba[t>>16&15|64]+ba[t>>24&255]+`-`+ba[n&63|128]+ba[n>>8&255]+`-`+ba[n>>16&255]+ba[n>>24&255]+ba[r&255]+ba[r>>8&255]+ba[r>>16&255]+ba[r>>24&255]).toLowerCase()}function wa(e,t,n){return Math.max(t,Math.min(n,e))}function Ta(e,t,n){return(1-n)*e+n*t}function Ea(e){return 2**Math.floor(Math.log2(e))}function eo(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wa(this.x,e.x,t.x),this.y=wa(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wa(this.x,e,t),this.y=wa(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},to=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wa(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ro.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ro.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wa(this.x,e.x,t.x),this.y=wa(this.y,e.y,t.y),this.z=wa(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wa(this.x,e,t),this.y=wa(this.y,e,t),this.z=wa(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return no.copy(this).projectOnVector(e),this.sub(no)}reflect(e){return this.sub(no.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},no=new V,ro=new to,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _a(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(io.makeScale(e,t)),this}rotate(e){return _a(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(io.makeRotation(-e)),this}translate(e,t){return _a(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},io=new H,ao=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oo=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),so=function(){let e={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=co(e.r),e.g=co(e.g),e.b=co(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=lo(e.r),e.g=lo(e.g),e.b=lo(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ca:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[sa]:{primaries:t,whitePoint:r,transfer:ca,toXYZ:ao,fromXYZ:oo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:oa},outputColorSpaceConfig:{drawingBufferColorSpace:oa}},[oa]:{primaries:t,whitePoint:r,transfer:la,toXYZ:ao,fromXYZ:oo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:oa}}}),e}();function co(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function lo(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var uo,fo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{uo===void 0&&(uo=pa(`canvas`)),uo.width=e.width,uo.height=e.height;let t=uo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=uo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pa(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=co(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(co(t[e]/255)*255):t[e]=co(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},po=0,mo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ho(r[t].image)):e.push(ho(r[t]))}else e=ho(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ho(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var go=0,_o=new V,vo=class e extends ya{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fn,i=fn,a=_n,o=yn,s=cr,c=bn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=Ca(),this.name=``,this.source=new mo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_o).x}get height(){return this.source.getSize(_o).y}get depth(){return this.source.getSize(_o).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x-=Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case pn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y-=Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case pn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vo.DEFAULT_IMAGE=null,vo.DEFAULT_MAPPING=300,vo.DEFAULT_ANISOTROPY=1;var yo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wa(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wa(this.x,e.x,t.x),this.y=wa(this.y,e.y,t.y),this.z=wa(this.z,e.z,t.z),this.w=wa(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wa(this.x,e,t),this.y=wa(this.y,e,t),this.z=wa(this.z,e,t),this.w=wa(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends ya{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yo(0,0,e,t),this.scissorTest=!1,this.viewport=new yo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new vo({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=class extends bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},So=class extends vo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Co=class extends vo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wo=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/To.setFromMatrixColumn(e,0).length(),i=1/To.setFromMatrixColumn(e,1).length(),a=1/To.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(es,e,ts)}lookAt(e,t,n){let r=this.elements;return is.subVectors(e,t),is.lengthSq()===0&&(is.z=1),is.normalize(),ns.crossVectors(n,is),ns.lengthSq()===0&&(Math.abs(n.z)===1?is.x+=1e-4:is.z+=1e-4,is.normalize(),ns.crossVectors(n,is)),ns.normalize(),rs.crossVectors(is,ns),r[0]=ns.x,r[4]=rs.x,r[8]=is.x,r[1]=ns.y,r[5]=rs.y,r[9]=is.y,r[2]=ns.z,r[6]=rs.z,r[10]=is.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=To.set(r[0],r[1],r[2]).length(),o=To.set(r[4],r[5],r[6]).length(),s=To.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Eo.copy(this);let c=1/a,l=1/o,u=1/s;return Eo.elements[0]*=c,Eo.elements[1]*=c,Eo.elements[2]*=c,Eo.elements[4]*=l,Eo.elements[5]*=l,Eo.elements[6]*=l,Eo.elements[8]*=u,Eo.elements[9]*=u,Eo.elements[10]*=u,t.setFromRotationMatrix(Eo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},To=new V,Eo=new wo,es=new V(0,0,0),ts=new V(1,1,1),ns=new V,rs=new V,is=new V,as=new wo,os=new to,ss=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wa(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wa(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wa(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wa(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wa(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wa(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return as.makeRotationFromQuaternion(e),this.setFromRotationMatrix(as,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return os.setFromEuler(this),this.setFromQuaternion(os,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER=`XYZ`;var cs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ls=0,us=new V,ds=new to,fs=new wo,ps=new V,ms=new V,hs=new V,gs=new to,_s=new V(1,0,0),vs=new V(0,1,0),ys=new V(0,0,1),bs={type:`added`},xs={type:`removed`},Ss={type:`childadded`,child:null},Cs={type:`childremoved`,child:null},ws=!0,Ts=!0,Es=class e extends ya{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=Ca(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new ss,r=new to,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wo},normalMatrix:{value:new H}}),this.matrix=new wo,this.matrixWorld=new wo,this.matrixAutoUpdate=ws,this.matrixWorldAutoUpdate=Ts,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(_s,e)}rotateY(e){return this.rotateOnAxis(vs,e)}rotateZ(e){return this.rotateOnAxis(ys,e)}translateOnAxis(e,t){return us.copy(e).applyQuaternion(this.quaternion),this.position.add(us.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_s,e)}translateY(e){return this.translateOnAxis(vs,e)}translateZ(e){return this.translateOnAxis(ys,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ps.copy(e):ps.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(ms,ps,this.up):fs.lookAt(ps,ms,this.up),this.quaternion.setFromRotationMatrix(fs),r&&(fs.extractRotation(r.matrixWorld),ds.setFromRotationMatrix(fs),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bs),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xs),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bs),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,hs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,gs,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _a(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ws}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_a(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ws=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _a(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ts}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_a(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ts=e}};Es.DEFAULT_UP=new V(0,1,0);var ec=class extends Es{constructor(){super(),this.isGroup=!0,this.type=`Group`}},tc={type:`move`},nc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ec,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ec,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ec,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ec;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ic={h:0,s:0,l:0},ac={h:0,s:0,l:0};function oc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,so.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=so.workingColorSpace){return this.r=e,this.g=t,this.b=n,so.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=so.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=wa(t,0,1),n=wa(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oc(i,r,e+1/3),this.g=oc(i,r,e),this.b=oc(i,r,e-1/3)}return so.colorSpaceToWorking(this,r),this}setStyle(e,t=oa){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oa){let n=rc[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oa){return so.workingToColorSpace(sc.copy(this),e),Math.round(wa(sc.r*255,0,255))*65536+Math.round(wa(sc.g*255,0,255))*256+Math.round(wa(sc.b*255,0,255))}getHexString(e=oa){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=so.workingColorSpace){so.workingToColorSpace(sc.copy(this),t);let n=sc.r,r=sc.g,i=sc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=so.workingColorSpace){return so.workingToColorSpace(sc.copy(this),t),e.r=sc.r,e.g=sc.g,e.b=sc.b,e}getStyle(e=oa){so.workingToColorSpace(sc.copy(this),e);let t=sc.r,n=sc.g,r=sc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ic),this.setHSL(ic.h+e,ic.s+t,ic.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ic),e.getHSL(ac),ic.s===0&&(ic.h=ac.h),ac.s===0&&(ac.h=ic.h);let n=Ta(ic.h,ac.h,t),r=Ta(ic.s,ac.s,t),i=Ta(ic.l,ac.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sc=new U;U.NAMES=rc;var cc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lc=class extends Es{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},uc=new V,dc=new V,fc=new V,pc=new V,mc=new V,hc=new V,gc=new V,_c=new V,vc=new V,yc=new V,bc=new yo,xc=new yo,Sc=new yo,Cc=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),uc.subVectors(e,t),r.cross(uc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){uc.subVectors(r,t),dc.subVectors(n,t),fc.subVectors(e,t);let a=uc.dot(uc),o=uc.dot(dc),s=uc.dot(fc),c=dc.dot(dc),l=dc.dot(fc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pc)!==null&&pc.x>=0&&pc.y>=0&&pc.x+pc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,pc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,pc.x),s.addScaledVector(a,pc.y),s.addScaledVector(o,pc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return bc.setScalar(0),xc.setScalar(0),Sc.setScalar(0),bc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bc,i.x),a.addScaledVector(xc,i.y),a.addScaledVector(Sc,i.z),a}static isFrontFacing(e,t,n,r){return uc.subVectors(n,t),dc.subVectors(e,t),uc.cross(dc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return uc.subVectors(this.c,this.b),dc.subVectors(this.a,this.b),uc.cross(dc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;mc.subVectors(r,n),hc.subVectors(i,n),_c.subVectors(e,n);let s=mc.dot(_c),c=hc.dot(_c);if(s<=0&&c<=0)return t.copy(n);vc.subVectors(e,r);let l=mc.dot(vc),u=hc.dot(vc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(mc,a);yc.subVectors(e,i);let f=mc.dot(yc),p=hc.dot(yc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(hc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return gc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(gc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(mc,a).addScaledVector(hc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wc=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ec.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ec.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ec.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ec):Ec.fromBufferAttribute(r,t),Ec.applyMatrix4(e.matrixWorld),this.expandByPoint(Ec);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),el.copy(e.boundingBox)),el.applyMatrix4(e.matrixWorld),this.union(el)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Ec),Ec.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sl),cl.subVectors(this.max,sl),tl.subVectors(e.a,sl),nl.subVectors(e.b,sl),rl.subVectors(e.c,sl),!fl(dl,tl,nl,rl,cl)))return!1;il.subVectors(nl,tl),al.subVectors(rl,nl),ol.subVectors(tl,rl);let t=[0,-il.z,il.y,0,-al.z,al.y,0,-ol.z,ol.y,il.z,0,-il.x,al.z,0,-al.x,ol.z,0,-ol.x,-il.y,il.x,0,-al.y,al.x,0,-ol.y,ol.x,0];return fl(t,tl,nl,rl,cl)?(ll.crossVectors(il,al),t=[ll.x,ll.y,ll.z],fl(t,tl,nl,rl,cl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ec).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ec).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Tc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tc=[new V,new V,new V,new V,new V,new V,new V,new V],Ec=new V,el=new wc,tl=new V,nl=new V,rl=new V,il=new V,al=new V,ol=new V,sl=new V,cl=new V,ll=new V,ul=new V,dl=[1,0,0,0,1,0,0,0,1];function fl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ul.fromArray(e,a);let o=i.x*Math.abs(ul.x)+i.y*Math.abs(ul.y)+i.z*Math.abs(ul.z),s=t.dot(ul),c=n.dot(ul),l=r.dot(ul);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pl=new V,ml=new B,hl=0,gl=class extends ya{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=da,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e===void 0?void 0:eo(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix3(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix4(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyNormalMatrix(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.transformDirection(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=eo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=eo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},_l=class extends gl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vl=class extends gl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yl=class extends gl{constructor(e,t,n){super(new Float32Array(e),t,n)}},bl=new wc,xl=new V,Sl=new V,Cl=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xl.subVectors(e,this.center);let t=xl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xl.copy(e.center).add(Sl)),this.expandByPoint(xl.copy(e.center).sub(Sl)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wl=0,Tl=new wo,El=new Es,eu=new V,tu=new wc,nu=new wc,ru=new V,iu=new V,au=new V,ou=class e extends ya{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=Ca(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?vl:_l)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tl.makeRotationFromQuaternion(e),this.applyMatrix4(Tl),this}rotateX(e){return Tl.makeRotationX(e),this.applyMatrix4(Tl),this}rotateY(e){return Tl.makeRotationY(e),this.applyMatrix4(Tl),this}rotateZ(e){return Tl.makeRotationZ(e),this.applyMatrix4(Tl),this}translate(e,t,n){return Tl.makeTranslation(e,t,n),this.applyMatrix4(Tl),this}scale(e,t,n){return Tl.makeScale(e,t,n),this.applyMatrix4(Tl),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eu).negate(),this.translate(eu.x,eu.y,eu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tu.setFromBufferAttribute(n),this.morphTargetsRelative?(iu.addVectors(this.boundingBox.min,tu.min),au.addVectors(this.boundingBox.max,tu.max),this.boundingBox.expandByPoint(iu),this.boundingBox.expandByPoint(au)):(this.boundingBox.expandByPoint(tu.min),this.boundingBox.expandByPoint(tu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(tu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nu.setFromBufferAttribute(n),this.morphTargetsRelative?(iu.addVectors(tu.min,nu.min),au.addVectors(tu.max,nu.max),tu.expandByPoint(iu),tu.expandByPoint(au)):(tu.expandByPoint(nu.min),tu.expandByPoint(nu.max))}tu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ru.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ru));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ru.fromBufferAttribute(a,t),o&&(eu.fromBufferAttribute(e,t),ru.add(eu)),r=Math.max(r,n.distanceToSquared(ru))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ru.fromBufferAttribute(e,t),ru.normalize(),e.setXYZ(t,ru.x,ru.y,ru.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gl(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},su=new V,cu=new V,lu=new H,uu=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=su.subVectors(n,t).cross(cu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(su),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lu.getNormalMatrix(e),r=this.coplanarPoint(su).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},du=0,fu=class extends ya{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Ca(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new uu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},pu=new V,mu=new V,hu=new V,gu=new V,_u=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pu.copy(this.origin).addScaledVector(this.direction,t),pu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mu.copy(e).add(t).multiplyScalar(.5),hu.copy(t).sub(e).normalize(),gu.copy(this.origin).sub(mu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hu),o=gu.dot(this.direction),s=-gu.dot(hu),c=gu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mu).addScaledVector(hu,d),f}intersectSphere(e,t){if(e.radius<0)return null;pu.subVectors(e.center,this.origin);let n=pu.dot(this.direction),r=pu.dot(pu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,le=ce*se-N*oe,ue=ie*N-ae*ce,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let P=le+ue+de;if(P===0)return null;let fe=re*(le*D+ue*A+de*M);return(P>0?fe<0:fe>0)?null:this.at(fe/P,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vu=class extends fu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yu=new wo,bu=new _u,xu=new Cl,Su=new V,Cu=new V,wu=new V,Tu=new V,Eu=new V,ed=new V,td=new V,nd=new B,rd=new B,id=new B,ad=new yo,od=new yo,sd=new V,cd=new V,ld=class extends Es{constructor(e=new ou,t=new vu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){od.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ad.fromBufferAttribute(a[e],t),o?od.addScaledVector(ad,r):od.addScaledVector(ad.sub(n),r))}n.add(od)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xu.copy(n.boundingSphere),xu.applyMatrix4(i),bu.copy(e.ray).recast(e.near),xu.containsPoint(bu.origin)===!1&&(bu.intersectSphere(xu,Su)===null||bu.origin.distanceToSquared(Su)>(e.far-e.near)**2)||(yu.copy(i).invert(),bu.copy(e.ray).applyMatrix4(yu),(n.boundingBox===null||bu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ud(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ud(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ud(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ud(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ud(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Cu),e.getVertexAttribute(`position`,c,wu),e.getVertexAttribute(`position`,l,Tu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cd.copy(s),cd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cd);return c<n.near||c>n.far?null:{distance:c,point:cd.clone(),object:e}}(e,t,n,r,Cu,wu,Tu,sd);if(u){let t=new V;Cc.getBarycoord(sd,Cu,wu,Tu,t),i&&(e.getVertexAttribute(`uv`,s,nd),e.getVertexAttribute(`uv`,c,rd),e.getVertexAttribute(`uv`,l,id),u.uv=new B().addScaledVector(nd,t.x).addScaledVector(rd,t.y).addScaledVector(id,t.z)),a&&(e.getVertexAttribute(`uv1`,s,nd),e.getVertexAttribute(`uv1`,c,rd),e.getVertexAttribute(`uv1`,l,id),u.uv1=new B().addScaledVector(nd,t.x).addScaledVector(rd,t.y).addScaledVector(id,t.z)),o&&(e.getVertexAttribute(`normal`,s,Eu),e.getVertexAttribute(`normal`,c,ed),e.getVertexAttribute(`normal`,l,td),u.normal=new V().addScaledVector(Eu,t.x).addScaledVector(ed,t.y).addScaledVector(td,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};Cc.getNormal(Cu,wu,Tu,n.normal),u.face=n,u.barycoord=t}return u}var dd=new yo,fd=new yo,pd=new yo,md=new yo,hd=new yo,gd=new V,_d=new Cl,vd=new wo,yd=new _u,bd=class extends ld{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=un,this.bindMatrix=new wo,this.bindMatrixInverse=new wo,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wc),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gd),this.boundingBox.expandByPoint(gd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cl),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gd),this.boundingSphere.expandByPoint(gd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_d.copy(this.boundingSphere),_d.applyMatrix4(r),e.ray.intersectsSphere(_d)!==!1&&(vd.copy(r).invert(),yd.copy(e.ray).applyMatrix4(vd),this.boundingBox===null||yd.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,yd))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(hd.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,hd),n.x=hd.x,n.y=hd.y,n.z=hd.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yo,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;fd.fromBufferAttribute(r.attributes.skinIndex,e),pd.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(dd.copy(t),t.set(0,0,0,0)):(dd.set(t.x,t.y,t.z,1),t.set(0,0,0)),dd.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=pd.getComponent(e);if(r!==0){let i=fd.getComponent(e);md.copy(dd).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(md,r)}}return t.isVector4&&(t.w=dd.w),t.applyMatrix4(this.bindMatrixInverse)}},xd=class extends Es{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Sd=class extends vo{constructor(e=null,t=1,n=1,r,i,a,o,s,c=mn,l=mn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cd=new wo,wd=new wo,Td=class e{constructor(e=[],t=[]){this.uuid=Ca(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new wo)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new wo;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:wd;Cd.multiplyMatrices(i,t[r]),Cd.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sd(t,e,e,cr,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new xd),this.bones.push(i),this.boneInverses.push(new wo().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ed=class extends gl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ef=new wo,tf=new wo,nf=[],rf=new wc,af=new wo,of=new ld,sf=new Cl,cf=class extends ld{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ed(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,af)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ef),rf.copy(e.boundingBox).applyMatrix4(ef),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ef),sf.copy(e.boundingSphere).applyMatrix4(ef),this.boundingSphere.union(sf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(of.geometry=this.geometry,of.material=this.material,of.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sf.copy(this.boundingSphere),sf.applyMatrix4(n),e.ray.intersectsSphere(sf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ef),tf.multiplyMatrices(n,ef),of.matrixWorld=tf,of.raycast(e,nf);for(let e=0,n=nf.length;e<n;e++){let n=nf[e];n.instanceId=i,n.object=this,t.push(n)}nf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ed(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sd(new Float32Array(r*this.count),r,this.count,dr,En));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lf=new Cl,uf=new B(.5,.5),df=new V,ff=class{constructor(e=new uu,t=new uu,n=new uu,r=new uu,i=new uu,a=new uu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lf)}intersectsSprite(e){return lf.center.set(0,0,0),lf.radius=.7071067811865476+uf.distanceTo(e.center),lf.applyMatrix4(e.matrixWorld),this.intersectsSphere(lf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(df.x=r.normal.x>0?e.max.x:e.min.x,df.y=r.normal.y>0?e.max.y:e.min.y,df.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(df)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pf=new wo,mf=class e{constructor(){this.coordinateSystem=fa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ff),n[e].setFromProjectionMatrix(pf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ff),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hf=class extends fu{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gf=new wo,_f=new _u,vf=new Cl,yf=new V,bf=class extends Es{constructor(e=new ou,t=new hf){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vf.copy(n.boundingSphere),vf.applyMatrix4(r),vf.radius+=i,e.ray.intersectsSphere(vf)===!1)return;gf.copy(r).invert(),_f.copy(e.ray).applyMatrix4(gf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);yf.fromBufferAttribute(l,n),xf(yf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)yf.fromBufferAttribute(l,a),xf(yf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xf(e,t,n,r,i,a,o){let s=_f.distanceSqToPoint(e);if(s<n){let n=new V;_f.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sf=class extends vo{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cf=class extends vo{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wf=class extends vo{constructor(e,t,n=Tn,r,i,a,o=mn,s=mn,c,l=lr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tf=class extends wf{constructor(e,t=Tn,n=301,r,i,a=mn,o=mn,s,c=lr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ef=class extends vo{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ep=class e extends ou{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yl(c,3)),this.setAttribute(`normal`,new yl(l,3)),this.setAttribute(`uv`,new yl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tp=class e extends ou{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new yl(o,3)),this.setAttribute(`normal`,new yl(s,3)),this.setAttribute(`uv`,new yl(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},np=class e extends ou{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new yl(u,3)),this.setAttribute(`normal`,new yl(d,3)),this.setAttribute(`uv`,new yl(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rp=class e extends np{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ip=class e extends ou{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new yl(i,3)),this.setAttribute(`normal`,new yl(i.slice(),3)),this.setAttribute(`uv`,new yl(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ap=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new wo;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(wa(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(wa(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},op=class extends ap{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sp=class extends op{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function cp(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var lp=new V,up=new V,dp=new cp,fp=new cp,pp=new cp,mp=class extends ap{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(up.subVectors(n[0],n[1]).add(n[0]),s=up);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(lp.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=lp),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dp.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),fp.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),pp.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(dp.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),fp.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),pp.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(dp.calc(o),fp.calc(o),pp.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function gp(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function _p(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var vp=class extends ap{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(_p(e,n.x,r.x,i.x,a.x),_p(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yp=class extends ap{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(_p(e,n.x,r.x,i.x,a.x),_p(e,n.y,r.y,i.y,a.y),_p(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bp=class extends ap{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xp=class extends ap{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sp=class extends ap{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(gp(e,n.x,r.x,i.x),gp(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cp=class extends ap{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(gp(e,n.x,r.x,i.x),gp(e,n.y,r.y,i.y),gp(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wp=class extends ap{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(hp(a,o.x,s.x,c.x,l.x),hp(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},Tp=Object.freeze({__proto__:null,ArcCurve:sp,CatmullRomCurve3:mp,CubicBezierCurve:vp,CubicBezierCurve3:yp,EllipseCurve:op,LineCurve:bp,LineCurve3:xp,QuadraticBezierCurve:Sp,QuadraticBezierCurve3:Cp,SplineCurve:wp}),Ep=class extends ap{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Tp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Tp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},em=class extends Ep{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bp(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Sp(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new vp(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new wp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new op(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tm=class extends em{constructor(e){super(e),this.uuid=Ca(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new em().fromJSON(n))}return this}};function nm(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=rm(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=rm(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(mm(o))}i.sort(um);for(let e=0;e<i.length;e++)n=dm(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return am(a,o,n,s,c,l,0),o}function rm(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Tm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Tm(i/r|0,e[i],e[i+1],a);return a&&ym(a,a.next)&&(Em(a),a=a.next),a}function im(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ym(n,n.next)||vm(n.prev,n,n.next)===0)){if(Em(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function am(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=pm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?sm(e,r,i,a):om(e))t.push(c.i,e.i,l.i),Em(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=cm(im(e),t),am(e,t,n,r,i,a,2)):o===2&&lm(e,t,n,r,i,a):am(im(e),t,n,r,i,a,1);break}}}function om(e){let t=e.prev,n=e.next;if(vm(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&gm(r,o,i,s,a,c,p.x,p.y)&&vm(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sm(e,t,n,r){let i=e.prev,a=e.next;if(vm(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=pm(f,p,t,n,r),_=pm(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gm(o,l,s,u,c,d,v.x,v.y)&&vm(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gm(o,l,s,u,c,d,y.x,y.y)&&vm(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gm(o,l,s,u,c,d,v.x,v.y)&&vm(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gm(o,l,s,u,c,d,y.x,y.y)&&vm(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ym(r,i)&&bm(r,n,n.next,i)&&Cm(r,i)&&Cm(i,r)&&(t.push(r.i,n.i,i.i),Em(n),Em(n.next),n=e=i),n=n.next}while(n!==e);return im(n)}function lm(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_m(o,e)){let s=wm(o,e);o=im(o,o.next),s=im(s,s.next),am(o,t,n,r,i,a,0),am(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function um(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function dm(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ym(e,n))return n;do{if(ym(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&hm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Cm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&fm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=wm(n,e);return im(r,r.next),im(n,n.next)}function fm(e,t){return vm(e.prev,e,t.prev)<0&&vm(t.next,e,e.next)<0}function pm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function mm(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function hm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function gm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&hm(e,t,n,r,i,a,o,s)}function _m(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&bm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Cm(e,t)&&Cm(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(vm(e.prev,e,t.prev)||vm(e,t.prev,t))||ym(e,t)&&vm(e.prev,e,e.next)>0&&vm(t.prev,t,t.next)>0)}function vm(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ym(e,t){return e.x===t.x&&e.y===t.y}function bm(e,t,n,r){let i=Sm(vm(e,t,n)),a=Sm(vm(e,t,r)),o=Sm(vm(n,r,e)),s=Sm(vm(n,r,t));return!!(i!==a&&o!==s||i===0&&xm(e,n,t)||a===0&&xm(e,r,t)||o===0&&xm(n,e,r)||s===0&&xm(n,t,r))}function xm(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Sm(e){return e>0?1:e<0?-1:0}function Cm(e,t){return vm(e.prev,e,e.next)<0?vm(e,t,e.next)>=0&&vm(e,e.prev,t)>=0:vm(e,t,e.prev)<0||vm(e,e.next,t)<0}function wm(e,t){let n=eh(e.i,e.x,e.y),r=eh(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Tm(e,t,n,r){let i=eh(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Em(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function eh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var th=class{static triangulate(e,t,n=2){return nm(e,t,n)}},nh=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];rh(e),ih(n,e);let a=e.length;t.forEach(rh);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ih(n,t[e]);let o=th.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function rh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ih(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ah=class e extends ou{constructor(e=new tm([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new yl(r,3)),this.setAttribute(`uv`,new yl(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?oh:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;nh.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];nh.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=nh.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=nh.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){N(e),N(t),N(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){N(e),N(t),N(a),N(t),N(i),N(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function N(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Tp[i.type]().fromJSON(i)),new e(r,t.options)}},oh={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},sh=class e extends ip{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ch=class e extends ou{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=wa(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new yl(a,3)),this.setAttribute(`uv`,new yl(o,2)),this.setAttribute(`normal`,new yl(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},lh=class e extends ip{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uh=class e extends ou{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yl(p,3)),this.setAttribute(`normal`,new yl(m,3)),this.setAttribute(`uv`,new yl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},dh=class e extends ou{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new yl(s,3)),this.setAttribute(`normal`,new yl(c,3)),this.setAttribute(`uv`,new yl(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fh=class e extends ou{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yl(p,3)),this.setAttribute(`normal`,new yl(m,3)),this.setAttribute(`uv`,new yl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ph=class e extends ou{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yl(c,3)),this.setAttribute(`normal`,new yl(l,3)),this.setAttribute(`uv`,new yl(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function mh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gh(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hh(e){let t={};for(let n=0;n<e.length;n++){let r=mh(e[n]);for(let e in r)t[e]=r[e]}return t}function gh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _h(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:so.workingColorSpace}var vh={clone:mh,merge:hh},yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xh=class extends fu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yh,this.fragmentShader=bh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mh(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new yo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new wo().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sh=class extends xh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ch=class extends fu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wh=class extends fu{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Th=class extends fu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=aa,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eh=class extends fu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function eg(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tg(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ng=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rg=class extends ng{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:na,endingEnd:na}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ra:i=e,o=2*t-n;break;case ia:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ra:a=e,s=2*n-t;break;case ia:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ig=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ag=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},og=class extends ng{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=lg(n,t,g,y,r);i[p]=sg(x,o,_,b,m)}return i}};function sg(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function cg(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function lg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sg(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=cg(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ug=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=eg(t,this.TimeBufferType),this.values=eg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:eg(e.times,Array),values:eg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),tg(e.settings)&&(n.settings={inTangents:eg(e.settings.inTangents,Array),outTangents:eg(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ag(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ig(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new og(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ti:t=this.InterpolantFactoryMethodDiscrete;break;case Ei:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break;case ta:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ti;case this.InterpolantFactoryMethodLinear:return Ei;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;tg(this.settings)&&(dg(this.settings.inTangents,e),dg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;tg(this.settings)&&(fg(this.settings.inTangents,e),fg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ea,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tg(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function dg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ug.prototype.ValueTypeName=``,ug.prototype.TimeBufferType=Float32Array,ug.prototype.ValueBufferType=Float32Array,ug.prototype.DefaultInterpolation=Ei;var pg=class extends ug{constructor(e,t,n){super(e,t,n)}};pg.prototype.ValueTypeName=`bool`,pg.prototype.ValueBufferType=Array,pg.prototype.DefaultInterpolation=Ti,pg.prototype.InterpolantFactoryMethodLinear=void 0,pg.prototype.InterpolantFactoryMethodSmooth=void 0;var mg=class extends ug{constructor(e,t,n,r){super(e,t,n,r)}};mg.prototype.ValueTypeName=`color`;var hg=class extends ug{constructor(e,t,n,r){super(e,t,n,r)}};hg.prototype.ValueTypeName=`number`;var gg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)to.slerpFlat(i,0,a,c-o,a,c,s);return i}},_g=class extends ug{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gg(this.times,this.values,this.getValueSize(),e)}};_g.prototype.ValueTypeName=`quaternion`,_g.prototype.InterpolantFactoryMethodSmooth=void 0;var vg=class extends ug{constructor(e,t,n){super(e,t,n)}};vg.prototype.ValueTypeName=`string`,vg.prototype.ValueBufferType=Array,vg.prototype.DefaultInterpolation=Ti,vg.prototype.InterpolantFactoryMethodLinear=void 0,vg.prototype.InterpolantFactoryMethodSmooth=void 0;var yg=class extends ug{constructor(e,t,n,r){super(e,t,n,r)}};yg.prototype.ValueTypeName=`vector`;var bg=class extends Es{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xg=class extends bg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Es.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sg=new wo,Cg=new V,wg=new V,Tg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new wo,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ff,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new yo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cg),wg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eg=new V,e_=new to,t_=new V,n_=class extends Es{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new wo,this.projectionMatrix=new wo,this.projectionMatrixInverse=new wo,this.coordinateSystem=fa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eg,e_,t_),t_.x===1&&t_.y===1&&t_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eg,e_,t_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Eg,e_,t_),t_.x===1&&t_.y===1&&t_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eg,e_,t_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},r_=new V,i_=new B,a_=new B,o_=class extends n_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){r_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(r_.x,r_.y).multiplyScalar(-e/r_.z),r_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(r_.x,r_.y).multiplyScalar(-e/r_.z)}getViewSize(e,t){return this.getViewBounds(e,i_,a_),t.subVectors(a_,i_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},s_=class extends Tg{constructor(){super(new o_(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Sa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},c_=class extends bg{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Es.DEFAULT_UP),this.updateMatrix(),this.target=new Es,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new s_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},l_=class extends Tg{constructor(){super(new o_(90,1,.5,500)),this.isPointLightShadow=!0}},u_=class extends bg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new l_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},d_=class extends n_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},f_=class extends Tg{constructor(){super(new d_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},p_=class extends bg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Es.DEFAULT_UP),this.updateMatrix(),this.target=new Es,this.shadow=new f_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},m_=-90,h_=1,g_=class extends Es{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new o_(m_,h_,e,t);r.layers=this.layers,this.add(r);let i=new o_(m_,h_,e,t);i.layers=this.layers,this.add(i);let a=new o_(m_,h_,e,t);a.layers=this.layers,this.add(a);let o=new o_(m_,h_,e,t);o.layers=this.layers,this.add(o);let s=new o_(m_,h_,e,t);s.layers=this.layers,this.add(s);let c=new o_(m_,h_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},__=class extends o_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},v_=RegExp(`[\\[\\]\\.:\\/]`,`g`),y_=`[^\\[\\]\\.:\\/]`,b_=`((?:WC+[\\/:])*)`.replace(`WC`,y_),x_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,y_),S_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,y_),C_=RegExp(`^`+b_+`([^\\[\\]:\\/]+)?`+x_+S_+`$`),w_=[`material`,`materials`,`bones`,`map`],T_=[`__proto__`,`constructor`,`prototype`],E_=class{constructor(e,t,n){let r=n||e1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},e1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(v_,``)}static parseTrackName(e){let t=C_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);w_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(T_.includes(r)||T_.includes(n.objectIndex)||T_.includes(i)||T_.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function t1(e,t,n,r){let i=function(e){switch(e){case bn:case xn:return{byteLength:1,components:1};case Cn:case Sn:case er:return{byteLength:2,components:1};case tr:case nr:return{byteLength:2,components:4};case Tn:case wn:case En:return{byteLength:4,components:1};case ir:case ar:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case or:return e*t;case dr:case fr:return e*t/i.components*i.byteLength;case pr:case mr:return e*t*2/i.components*i.byteLength;case sr:return e*t*3/i.components*i.byteLength;case cr:case hr:return e*t*4/i.components*i.byteLength;case gr:case _r:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vr:case yr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xr:case Cr:return Math.max(e,16)*Math.max(t,8)/4;case br:case Sr:return Math.max(e,8)*Math.max(t,8)/2;case wr:case Tr:case ei:case ti:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Er:case ni:case ri:case ii:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ai:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case oi:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case si:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ci:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case li:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ui:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case di:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case fi:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case mi:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case hi:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case gi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _i:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vi:case yi:case bi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xi:case Si:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ci:case wi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}e1.Composite=E_,e1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},e1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},e1.prototype.GetterByBindingType=[e1.prototype._getValue_direct,e1.prototype._getValue_array,e1.prototype._getValue_arrayElement,e1.prototype._getValue_toArray],e1.prototype.SetterByBindingTypeAndVersioning=[[e1.prototype._setValue_direct,e1.prototype._setValue_direct_setNeedsUpdate,e1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[e1.prototype._setValue_array,e1.prototype._setValue_array_setNeedsUpdate,e1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[e1.prototype._setValue_arrayElement,e1.prototype._setValue_arrayElement_setNeedsUpdate,e1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[e1.prototype._setValue_fromArray,e1.prototype._setValue_fromArray_setNeedsUpdate,e1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function n1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function r1(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var i1={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},a1=class extends xo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ep(5,5,5),i=new xh({name:`CubemapFromEquirect`,uniforms:mh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ld(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_n),new g_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},o1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new g_(1,10,null),this._boxMesh=new ld(new ep(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=u1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function s1(e,t,n){return new a1(e,{minFilter:yn,generateMipmaps:t,type:er,colorSpace:sa,depthBuffer:n})}function c1(e,t,n){return new xh({name:e,uniforms:t,vertexShader:i1.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function l1(e){return c1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function u1(e){return c1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d1=256,f1=256,p1=512,m1=class{constructor(e){this._cubeMapGenerator=new o1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Ea(6/i),16),d1),o=Math.min(2*a,f1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=s1(a,!1,!1),n.texture.minFilter=_n);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ea(n),f1),p1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=s1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},h1={basic:{uniforms:hh([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:i1.meshbasic_vert,fragmentShader:i1.meshbasic_frag},lambert:{uniforms:hh([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:i1.meshlambert_vert,fragmentShader:i1.meshlambert_frag},phong:{uniforms:hh([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:i1.meshphong_vert,fragmentShader:i1.meshphong_frag},standard:{uniforms:hh([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:i1.meshphysical_vert,fragmentShader:i1.meshphysical_frag},toon:{uniforms:hh([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:i1.meshtoon_vert,fragmentShader:i1.meshtoon_frag},matcap:{uniforms:hh([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:i1.meshmatcap_vert,fragmentShader:i1.meshmatcap_frag},points:{uniforms:hh([W.points,W.fog]),vertexShader:i1.points_vert,fragmentShader:i1.points_frag},dashed:{uniforms:hh([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:i1.linedashed_vert,fragmentShader:i1.linedashed_frag},depth:{uniforms:hh([W.common,W.displacementmap]),vertexShader:i1.depth_vert,fragmentShader:i1.depth_frag},normal:{uniforms:hh([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:i1.meshnormal_vert,fragmentShader:i1.meshnormal_frag},sprite:{uniforms:hh([W.sprite,W.fog]),vertexShader:i1.sprite_vert,fragmentShader:i1.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:i1.background_vert,fragmentShader:i1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:i1.backgroundCube_vert,fragmentShader:i1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:i1.cube_vert,fragmentShader:i1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:i1.equirect_vert,fragmentShader:i1.equirect_frag},distance:{uniforms:hh([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:i1.distance_vert,fragmentShader:i1.distance_frag},shadow:{uniforms:hh([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:i1.shadow_vert,fragmentShader:i1.shadow_frag}};h1.physical={uniforms:hh([h1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:i1.meshphysical_vert,fragmentShader:i1.meshphysical_frag};var g1={r:0,b:0,g:0},_1=new wo,v1=new H;v1.set(-1,0,0,0,1,0,0,0,1);function y1(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new m1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(g1,_h(e)),n.buffers.color.setClear(g1.r,g1.g,g1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ld(new ep(1,1,1),new xh({name:`BackgroundCubeMaterial`,uniforms:mh(h1.backgroundCube.uniforms),vertexShader:h1.backgroundCube.vertexShader,fragmentShader:h1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(v1),l.material.toneMapped=so.getTransfer(i.colorSpace)!==la,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ld(new uh(2,2),new xh({name:`BackgroundMaterial`,uniforms:mh(h1.background.uniforms),vertexShader:h1.background.vertexShader,fragmentShader:h1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=so.getTransfer(i.colorSpace)!==la,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function b1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function x1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function S1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function C1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new uu,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var w1=256,T1=3,E1=20,e0=256,t0=16,n0=3,r0=new V,i0=new U,a0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new o1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=r0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(i0));let h=new g_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(w1,Ea(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?w1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=s1(e,!1,!1),n=Math.log2(e)-T1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=s1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=c1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/t0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-n0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(e0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function o0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new a0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new a0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new a1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function s0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_a(`WebGLRenderer: `+e+` extension not supported.`),t}}}function c0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?vl:_l)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function l0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function u0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function d0(e,t,n){let r=new WeakMap,i=new yo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new So(h,p,m,u);g.type=En,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function f0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var p0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function m0(e,t,n,r,i,a){let o=new xo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ou;u.setAttribute(`position`,new yl([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yl([0,2,0,0,2,0],2));let d=new Sh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ld(u,d),p=new d_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new xo(t,n,{type:er,depthBuffer:!1,stencilBuffer:!1}),c=new xo(t,n,{type:er,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wf(t,n),a===!0&&(l.format=ur,l.type=rr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},so.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=p0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var h0=new vo,g0=new wf(1,1),_0=new Tf(1),v0=new So,y0=new Co,b0=new Sf,x0=[],S0=[],C0=new Float32Array(16),w0=new Float32Array(9),T0=new Float32Array(4);function E0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=x0[i];if(a===void 0&&(a=new Float32Array(i),x0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ev(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nv(e,t){let n=S0[t];n===void 0&&(n=new Int32Array(t),S0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function iv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ev(n,t))return;e.uniform2fv(this.addr,t),tv(n,t)}}function av(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ev(n,t))return;e.uniform3fv(this.addr,t),tv(n,t)}}function ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ev(n,t))return;e.uniform4fv(this.addr,t),tv(n,t)}}function sv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ev(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tv(n,t)}else{if(ev(n,r))return;T0.set(r),e.uniformMatrix2fv(this.addr,!1,T0),tv(n,r)}}function cv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ev(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tv(n,t)}else{if(ev(n,r))return;w0.set(r),e.uniformMatrix3fv(this.addr,!1,w0),tv(n,r)}}function lv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ev(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tv(n,t)}else{if(ev(n,r))return;C0.set(r),e.uniformMatrix4fv(this.addr,!1,C0),tv(n,r)}}function uv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ev(n,t))return;e.uniform2iv(this.addr,t),tv(n,t)}}function fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ev(n,t))return;e.uniform3iv(this.addr,t),tv(n,t)}}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ev(n,t))return;e.uniform4iv(this.addr,t),tv(n,t)}}function mv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ev(n,t))return;e.uniform2uiv(this.addr,t),tv(n,t)}}function gv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ev(n,t))return;e.uniform3uiv(this.addr,t),tv(n,t)}}function _v(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ev(n,t))return;e.uniform4uiv(this.addr,t),tv(n,t)}}function vv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?vv(g0):h0,n.setTexture2D(t||a,i)}function bv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||y0,i)}function xv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?vv(_0):b0,n.setTextureCube(t||a,i)}function Sv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||v0,i)}function Cv(e,t){e.uniform1fv(this.addr,t)}function wv(e,t){let n=E0(t,this.size,2);e.uniform2fv(this.addr,n)}function Tv(e,t){let n=E0(t,this.size,3);e.uniform3fv(this.addr,n)}function Ev(e,t){let n=E0(t,this.size,4);e.uniform4fv(this.addr,n)}function ey(e,t){let n=E0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ty(e,t){let n=E0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ny(e,t){let n=E0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ry(e,t){e.uniform1iv(this.addr,t)}function iy(e,t){e.uniform2iv(this.addr,t)}function ay(e,t){e.uniform3iv(this.addr,t)}function oy(e,t){e.uniform4iv(this.addr,t)}function sy(e,t){e.uniform1uiv(this.addr,t)}function cy(e,t){e.uniform2uiv(this.addr,t)}function ly(e,t){e.uniform3uiv(this.addr,t)}function uy(e,t){e.uniform4uiv(this.addr,t)}function dy(e,t,n){let r=this.cache,i=t.length,a=nv(n,i),o;ev(r,a)||(e.uniform1iv(this.addr,a),tv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?vv(g0):h0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fy(e,t,n){let r=this.cache,i=t.length,a=nv(n,i);ev(r,a)||(e.uniform1iv(this.addr,a),tv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||y0,a[e])}function py(e,t,n){let r=this.cache,i=t.length,a=nv(n,i),o;ev(r,a)||(e.uniform1iv(this.addr,a),tv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?vv(_0):b0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function my(e,t,n){let r=this.cache,i=t.length,a=nv(n,i);ev(r,a)||(e.uniform1iv(this.addr,a),tv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||v0,a[e])}var hy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return rv;case 35664:return iv;case 35665:return av;case 35666:return ov;case 35674:return sv;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return hv;case 36295:return gv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return Sv}}(t.type)}},gy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Cv;case 35664:return wv;case 35665:return Tv;case 35666:return Ev;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return ry;case 35667:case 35671:return iy;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return sy;case 36294:return cy;case 36295:return ly;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}(t.type)}},_y=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},vy=/(\w+)(\])?(\[|\.)?/g;function yy(e,t){e.seq.push(t),e.map[t.id]=t}function by(e,t,n){let r=e.name,i=r.length;for(vy.lastIndex=0;;){let a=vy.exec(r),o=vy.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){yy(n,l===void 0?new hy(s,e,t):new gy(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _y(s),yy(n,e)),n=e}}}var xy=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);by(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sy(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Cy=37297,wy=0,Ty=new H;function Ey(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var e2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t2=new V;function n2(e){return e!==``}function r2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a2=/^[ \t]*#include +<([\w\d./]+)>/gm;function o2(e){return e.replace(a2,s2)}function s2(e,t){let n=i1[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o2(n)}var c2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l2(e){return e.replace(c2,u2)}function u2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var f2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p2={302:`ENVMAP_MODE_REFRACTION`},m2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n2).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n2).join(`
`)).length>0&&(g+=`
`)):(h=[d2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n2).join(`
`),g=[d2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:i1.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e2[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,i1.colorspace_pars_fragment,function(e,t){let n=function(e){so._getMatrix(Ty,so.workingColorSpace,e);let t=`mat3( ${Ty.elements.map(e=>e.toFixed(4))} )`;switch(so.getTransfer(e)){case ca:return[t,`LinearTransferOETF`];case la:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(so.getLuminanceCoefficients(t2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t2.x.toFixed(4)}, ${t2.y.toFixed(4)}, ${t2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n2).join(`
`)),o=o2(o),o=r2(o,n),o=i2(o,n),s=o2(s),s=r2(s,n),s=i2(s,n),o=l2(o),s=l2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Sy(i,i.VERTEX_SHADER,v),x=Sy(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ey(i,b,`vertex`),n=Ey(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new xy(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Cy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g2=0,_2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v2(e),t.set(e,n)),n}},v2=class{constructor(e){this.id=g2++,this.code=e,this.usedTimes=0}};function y2(e,t,n,r,i,a){let o=new cs,s=new _2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=h1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,P=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,F=me&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,I=ve&&!!i.sheenRoughnessMap,et=!!i.specularMap,L=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ye&&!!i.transmissionMap,rt=ye&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:so.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:P,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:F,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:L,specularIntensityMap:tt,transmission:ye,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:P&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:L&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&so.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&so.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=h1[t];n=vh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x2),r.length>1&&r.sort(t||S2),i.length>1&&i.sort(t||S2)}}}function w2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C2,e.set(t,[i])):n>=r.length?(i=new C2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var E2=0;function e4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t4(e){let t=new T2,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new wo,o=new wo;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=E2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n4(e){let t=new t4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n4(e),t.set(n,[a])):r>=i.length?(a=new n4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o4=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],s4=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],c4=new wo,l4=new V,u4=new V;function d4(e,t,n){let r=new ff,i=new B,a=new B,o=new yo,s=new Th,c=new Eh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new xh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:i4,fragmentShader:a4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ou;m.setAttribute(`position`,new gl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ld(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new xo(i.x,i.y,{format:pr,type:er,minFilter:_n,magFilter:_n,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new wf(i.x,i.y,En),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=lr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=mn,d.map.depthTexture.magFilter=mn}else l.isPointLight?(d.map=new a1(i.x),d.map.depthTexture=new Tf(i.x,Tn)):(d.map=new xo(i.x,i.y),d.map.depthTexture=new wf(i.x,i.y,Tn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=lr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=_n,d.map.depthTexture.magFilter=_n):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=mn,d.map.depthTexture.magFilter=mn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l4.setFromMatrixPosition(l.matrixWorld),e.position.copy(l4),u4.copy(e.position),u4.add(o4[t]),e.up.copy(s4[t]),e.lookAt(u4),e.updateMatrixWorld(),n.makeTranslation(-l4.x,-l4.y,-l4.z),c4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new xo(i.x,i.y,{format:pr,type:er}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f4(e,t){let n=new function(){let t=!1,n=new yo,r=null,i=new yo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=va[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new yo().fromArray(ne),ae=new yo().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),P(!1),fe(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function P(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),P(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:P,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):pa(`canvas`)}function v(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ca:so.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=so.getPrimaries(so.workingColorSpace),r=o.colorSpace===``?null:so.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ur,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[dn]:e.REPEAT,[fn]:e.CLAMP_TO_EDGE,[pn]:e.MIRRORED_REPEAT},re={[mn]:e.NEAREST,[hn]:e.NEAREST_MIPMAP_NEAREST,[gn]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[vn]:e.LINEAR_MIPMAP_NEAREST,[yn]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_a(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=mn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?hn:mn),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=so.getPrimaries(so.workingColorSpace),r=o.colorSpace===``?null:so.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=me(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ur,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=t1(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=t1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=he(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function N(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let P=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(so.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)N(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),N(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else N(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(P.length=0,P.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&P.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,P))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=N,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function m4(e,t){return{convert:function(n,r=``){let i,a=so.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ef(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xh({vertexShader:h4,fragmentShader:g4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ld(new uh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v4=class extends ya{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new _4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new o_;T.viewport=new yo;let E=new o_;E.viewport=new yo;let D=[T,E],O=new __,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ur:lr,a=_.stencil?rr:Tn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xo(d.textureWidth,d.textureHeight,{format:cr,type:bn,depthTexture:new wf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xo(f.framebufferWidth,f.framebufferHeight,{format:cr,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Sa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new n1;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new o_,o.layers.enable(n),o.viewport=new yo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ef,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},y4=new wo,b4=new H;b4.set(-1,0,0,0,1,0,0,0,1);function x4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_h(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function S4(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w4=null,T4=class{constructor(e={}){let{canvas:t=function(){let e=pa(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([hr,mr,fr]),g=new Set([bn,Tn,Cn,rr,tr,nr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=oa;let j=0,ee=0,M=null,te=-1,ne=null,re=new yo,ie=new yo,ae=null,oe=new U(0),se=0,ce=t.width,N=t.height,le=1,ue=null,de=null,P=new yo(0,0,ce,N),fe=new yo(0,0,ce,N),pe=!1,me=new ff,he=new mf,ge=!1,_e=!1,ve=new wo,ye=new V,be=new yo,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?le:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,et,L,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),F===null){let t=`webgl2`;if((F=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),z(`WebGLRenderer: `+e.message),e}function yt(){Te=new s0(F),Te.init(),gt=new m4(F,Te),Ee=new S1(F,Te,e,gt),I=new f4(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),et=new u0(F),L=new b2,tt=new p4(F,Te,I,L,Ee,gt,et),nt=new o0(T),rt=new r1(F),_t=new b1(F,rt),it=new c0(F,rt,et,_t),at=new f0(F,it,rt,_t,et),pt=new d0(F,Ee,tt),ut=new C1(L),ot=new y2(T,nt,Te,Ee,_t,ut),st=new x4(T,L),ct=new w2,lt=new r4(Te),ft=new y1(T,nt,I,at,p,s),dt=new d4(T,at,Ee),vt=new S4(F,et,Ee,I),mt=new x1(F,Te,et),ht=new l0(F,Te,et),et.programs=ot.programs,T.capabilities=Ee,T.extensions=Te,T.properties=L,T.renderLists=ct,T.shadowMap=dt,T.state=I,T.info=et}m!==1009&&(w=new m0(m,t.width,t.height,o,r,i));let bt=new v4(T,F);function xt(e){e.preventDefault(),ha(`WebGLRenderer: Context Lost.`),E=!0}function St(){ha(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),et.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function Ct(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ot.releaseShaderCache(e)})(e),L.remove(e)}(t)}function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.xr=bt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){bt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,N*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(P)},this.setViewport=function(e,t,n,r){e.isVector4?P.set(e.x,e.y,e.z,e.w):P.set(e,t,n,r),I.viewport(re.copy(P).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.scissor(ie.copy(fe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),w!==null&&w.dispose(),ft.dispose(),ct.dispose(),lt.dispose(),tt.dispose(),L.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,en),bt.removeEventListener(`sessionend`,tn),nn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xe),tt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:so.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,tt),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,tt),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,tt),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,tt)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,tt))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,tt),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,tt),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,tt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(w4===null&&(w4=new Sd(C4,16,16,pr,er),w4.name=`DFG_LUT`,w4.minFilter=_n,w4.magFilter=_n,w4.wrapS=fn,w4.wrapT=fn,w4.generateMipmaps=!1,w4.needsUpdate=!0),w4)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,le,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}xy.upload(F,dn(v),j,tt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xy.upload(F,dn(v),j,tt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(ge=ut.init(this.clippingPlanes,_e))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new n1;function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&I.viewport(re.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new xo(1,1,{generateMipmaps:!0,type:e?er:bn,minFilter:yn,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:so.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&ut.setGlobalState(T.clippingPlanes,r),sn(e,n,r),tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=xe);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),pn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xy.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}nn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){Et=e,bt.setAnimationLoop(e),e===null?nn.stop():nn.start()},bt.addEventListener(`sessionstart`,en),bt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=tt.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,fa,t.reversedDepth),_e=this.localClippingEnabled,ge=ut.init(this.clippingPlanes,_e),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Se=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),ge===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);Se&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),Se&&ft.render(e),an(b,e,t)}M!==null&&ee===0&&(tt.updateMultisampleRenderTarget(M),tt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],tt.setTextureUnits(x.state.textureUnits),ge===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,I.viewport(re),I.scissor(ie),I.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)tt.setupRenderTarget(e);else if(o.__hasExternalTextures)tt.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);tt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&tt.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(P).multiplyScalar(le).round(),ie.copy(fe).multiplyScalar(le).round(),ae=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(re),I.scissor(ie),I.setScissorTest(ae),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=mn(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=mn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,gt.convert(u),gt.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;tt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(tt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(tt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(tt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&tt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?tt.setTextureCube(e,0):e.isData3DTexture?tt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?tt.setTexture2DArray(e,0):tt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=so._getDrawingBufferColorSpace(e),t.unpackColorSpace=so._getUnpackColorSpace()}},E4=class extends lc{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new ep;e.deleteAttribute(`uv`);let t=new Ch({side:1}),n=new Ch,r=new u_(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new ld(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new cf(e,n,6),o=new Es;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new ld(e,e3(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new ld(e,e3(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new ld(e,e3(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new ld(e,e3(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ld(e,e3(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ld(e,e3(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function e3(e){return new wh({color:0,emissive:0xffffff,emissiveIntensity:e})}var t3=new wo,n3=new to,r3=new ss,i3=new V,a3=new V,o3=class{parts=[];bone=0;add(e,t,n,r=[0,0,0],i=1,a={}){let o=typeof i==`number`?[i,i,i]:i;t3.compose(i3.set(...n),n3.setFromEuler(r3.set(...r)),a3.set(...o));let s=e.clone();return s.applyMatrix4(t3),this.parts.push({g:s,c:t,metal:a.metal??0,rough:a.rough??.85,glow:a.glow??0,bone:a.bone??this.bone}),this}build(e=!1){return c3(this.parts,e)}},s3=new U;function c3(e,t=!1){let n=0,r=0;for(let t of e)n+=t.g.attributes.position.count,r+=t.g.index?t.g.index.count:t.g.attributes.position.count;let i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*3),s=new Float32Array(n*3),c=new Float32Array(n*2),l=new Uint16Array(n*4),u=new Float32Array(n*4),d=n>65535?new Uint32Array(r):new Uint16Array(r),f=0,p=0;for(let n of e){let e=n.g.attributes.position,r=n.g.attributes.normal,m=n.g.attributes.color;s3.set(n.c);for(let d=0;d<e.count;d++){let p=f+d,h=e.getX(d),g=e.getY(d),_=e.getZ(d),v=r.getX(d),y=r.getY(d),b=r.getZ(d);if(i.set([h,g,_],p*3),a.set([v,y,b],p*3),m?o.set([s3.r*m.getX(d),s3.g*m.getY(d),s3.b*m.getZ(d)],p*3):o.set([s3.r,s3.g,s3.b],p*3),s.set([n.metal,n.rough,n.glow],p*3),t){let e=Math.abs(v),t=Math.abs(y),n=Math.abs(b);c.set(t>e&&t>n?[h,_]:e>n?[_,g]:[h,g],p*2)}l[p*4]=n.bone,u[p*4]=1}if(n.g.index)for(let e=0;e<n.g.index.count;e++)d[p++]=f+n.g.index.getX(e);else for(let t=0;t<e.count;t++)d[p++]=f+t;f+=e.count}let m=new ou;return m.setAttribute(`position`,new gl(i,3)),m.setAttribute(`normal`,new gl(a,3)),m.setAttribute(`color`,new gl(o,3)),m.setAttribute(`mr`,new gl(s,3)),t?m.setAttribute(`uv`,new gl(c,2)):(m.setAttribute(`skinIndex`,new gl(l,4)),m.setAttribute(`skinWeight`,new gl(u,4))),m.setIndex(new gl(d,1)),m}var l3=new Map,u3=(e,t)=>{let n=l3.get(e);return n||l3.set(e,n=t()),n},G=(e=14,t=10)=>u3(`ball${e},${t}`,()=>new fh(1,e,t)),d3=()=>u3(`half`,()=>new fh(1,16,8,0,Math.PI*2,0,Math.PI/2)),K=()=>u3(`cube`,()=>new ep(1,1,1)),q=(e=1,t=10)=>u3(`rod${e},${t}`,()=>new np(e,1,1,t)),J=(e=10)=>u3(`cone${e}`,()=>new rp(1,1,e)),f3=e=>u3(`pill${e}`,()=>new tp(1,e,5,12)),p3=(e,t=Math.PI*2)=>u3(`ring${e},${t}`,()=>new ph(1,e,8,22,t)),m3=(e=22)=>u3(`disc${e}`,()=>new np(1,1,1,e)),h3=()=>u3(`gem`,()=>new lh(1)),g3=e=>u3(`rock${e}`,()=>{let t=new sh(1,1),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t),a=n.getZ(t),o=.82+.28*Math.abs(Math.sin(r*5.1+e*3)*Math.cos(a*4.3+e)+Math.sin(i*6.7+e*7)*.4);n.setXYZ(t,r*o,i*o,a*o)}return t.computeVertexNormals(),t}),_3=(e,t,n=18)=>u3(`lathe${e}`,()=>new ch(t.map(([e,t])=>new B(e,t)),n)),v3=(e,t,n,r=.008)=>u3(`plate${e}`,()=>{let e=new ah(new tm(t.map(([e,t])=>new B(e,t))),{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1,curveSegments:6});return e.translate(0,0,-n/2),e}),y3=(e,t,n,r,i)=>u3(`curved${e}`,()=>{let e=new tm;e.absarc(0,0,t,Math.PI/2-r/2,Math.PI/2+r/2,!1),e.absarc(0,0,t-i,Math.PI/2+r/2,Math.PI/2-r/2,!0);let a=new ah(e,{depth:n,bevelEnabled:!1,curveSegments:12});return a.rotateX(-Math.PI/2),a.translate(0,-n/2,0),a.rotateY(Math.PI),a.translate(0,0,-t),a}),b3={body:0,neck:1,head:2,tail:3,fl:4,fl2:5,fr:6,fr2:7,bl:8,bl2:9,br:10,br2:11,wingL:12,wingR:13},x3=[{p:-1,at:[0,1.15,0]},{p:0,at:[0,1.32,.6]},{p:1,at:[0,1.98,1.02]},{p:0,at:[0,1.4,-.8]},{p:0,at:[.17,1.05,.52]},{p:4,at:[.17,.55,.52]},{p:0,at:[-.17,1.05,.52]},{p:6,at:[-.17,.55,.52]},{p:0,at:[.18,1.1,-.58]},{p:8,at:[.18,.56,-.62]},{p:0,at:[-.18,1.1,-.58]},{p:10,at:[-.18,.56,-.62]},{p:0,at:[.26,1.5,.2]},{p:0,at:[-.26,1.5,.2]}],S3={metal:.95,rough:.28},C3={metal:.85,rough:.35},w3={rough:.9},T3={rough:.55},E3=(e,t)=>new U(e).multiplyScalar(t).getHex(),e6=new Map;function t6(e){let t=Object.values(e).join(`|`),n=e6.get(t);if(n)return n;let r=new o3,i=e.coat,a=E3(i,.55);if(r.bone=b3.body,r.add(f3(1.55),i,[0,1.18,-.02],[Math.PI/2,0,0],[.3,.36,.33],T3),r.add(G(16,12),i,[0,1.2,.48],[0,0,0],[.31,.36,.34],T3),r.add(G(16,12),i,[0,1.24,-.52],[0,0,0],[.33,.36,.38],T3),e.extra===`stripes`)for(let e=0;e<9;e++)r.add(p3(.045),1774866,[0,1.19,-.75+e*.17],[.1,0,0],[.318,.362,.9],T3);r.bone=b3.neck,r.add(q(.62,14),i,[0,1.66,.82],[.56,0,0],[.215,.86,.27],T3);for(let t=0;t<9;t++)r.add(e.extra===`flame`?J(6):G(8,6),e.extra===`flame`?t%2?0xffb52a:0xff5a12:t%2?e.mane:E3(e.mane,.8),[0,1.5+t*.078,.47+t*.05],[.4,0,0],e.extra===`flame`?[.07,.34,.09]:[.05,.12,.12],e.extra===`flame`?{glow:2}:w3);r.bone=b3.head,r.add(G(14,10),i,[0,2.06,1.06],[.5,0,0],[.135,.165,.2],T3),r.add(q(.72,12),i,[0,1.95,1.26],[Math.PI/2+.55,0,0],[.12,.38,.125],T3),r.add(G(12,9),E3(i,.75),[0,1.85,1.43],[.5,0,0],[.09,.085,.1],T3);for(let t of[1,-1])r.add(J(7),i,[.075*t,2.27,1],[-.1,0,-.18*t],[.04,.17,.03],T3),r.add(G(8,6),e.extra===`flame`?0xffa020:1379592,[.113*t,2.07,1.14],[0,0,0],[.022,.03,.032],e.extra===`flame`?{glow:3}:{rough:.15}),r.add(G(6,5),1379592,[.05*t,1.86,1.52],[0,0,0],.017),r.add(K(),4859924,[.118*t,1.97,1.27],[.55,0,0],[.012,.03,.34]);r.add(p3(.1),4859924,[0,1.9,1.36],[.55,0,0],[.108,.108,.14]),r.add(G(8,6),e.mane,[0,2.2,1.12],[.7,0,0],[.05,.05,.14],e.extra===`flame`?{glow:2}:w3),e.extra===`horn`&&r.add(J(8),0xfff2c0,[0,2.38,1.22],[.6,0,0],[.035,.46,.035],{metal:.5,rough:.2,glow:.8}),r.bone=b3.tail;for(let t=0;t<5;t++)r.add(G(8,7),e.extra===`flame`?t%2?0xffb52a:0xff5a12:e.mane,[0,1.36-t*.15,-.88-Math.sin(t*.8)*.1],[.15,0,0],[.075-t*.004,.14,.075],e.extra===`flame`?{glow:2}:w3);for(let[t,n,o,s]of[[b3.fl,b3.fl2,.17,.52],[b3.fr,b3.fr2,-.17,.52],[b3.bl,b3.bl2,.18,-.6],[b3.br,b3.br2,-.18,-.6]]){let c=s<0;r.add(q(.55,10),i,[o,.82,s],[Math.PI,0,0],[c?.155:.12,.62,c?.18:.135],{...T3,bone:t}),r.add(G(8,7),i,[o,.54,s],[0,0,0],.076,{...T3,bone:n}),r.add(q(.8,8),a,[o,.32,s],[Math.PI,0,0],[.064,.44,.066],{...T3,bone:n}),r.add(G(8,6),e.extra===`flame`?0xff7a1c:e.mane,[o,.17,s-.02],[0,0,0],[.078,.07,.085],{rough:.9,bone:n,glow:e.extra===`flame`?2:0}),r.add(q(.8,10),2037523,[o,.06,s+.02],[0,0,0],[.088,.12,.1],{rough:.5,bone:n})}r.bone=b3.body;let o=_3(`saddle`,[[1.02,-.5],[1.03,.5]],20);if(r.add(o,e.trim,[0,1.2,-.04],[Math.PI/2,0,0],[.318,.72,.378],S3),r.add(o,e.cloth,[0,1.2,-.04],[Math.PI/2,0,0],[.324,.64,.384],{rough:.9}),r.add(G(12,8),5977632,[0,1.56,-.04],[0,0,0],[.2,.06,.28],{rough:.6}),r.add(G(8,6),5977632,[0,1.63,-.27],[0,0,0],[.18,.1,.05],{rough:.6}),e.armor!==`none`){let t=e.armor===`gold`?0xe8b53c:e.armor===`dark`?3485756:e.armor===`mail`?0xaab2bb:e.trim,n=e.armor===`gold`?S3:C3;if(r.add(v3(`face`,[[-.07,.17],[.07,.17],[.05,-.2],[0,-.26],[-.05,-.2]],.02),t,[0,2.02,1.29],[-1,0,0],1,{...n,bone:b3.head}),e.armor!==`saddle`){r.add(_3(`chestplate`,[[.98,-.5],[1,0],[.8,.5]],18),t,[0,1.2,.6],[Math.PI/2,0,0],[.345,.42,.39],n);for(let e=0;e<4;e++)r.add(q(.93,14),e%2?t:E3(t,.8),[0,1.44+e*.14,.7+e*.09],[.56,0,0],[.225-e*.021,.15,.285-e*.027],{...n,bone:b3.neck});if(r.add(_3(`rump`,[[1,-.5],[1.02,.1],[.7,.5]],18),t,[0,1.24,-.62],[-Math.PI/2,0,0],[.35,.5,.385],n),e.armor===`dark`)for(let e=0;e<5;e++)r.add(J(6),0xc9ced4,[0,1.62+e*.12,.42+e*.1],[-.9,0,0],[.028,.2,.028],{...C3,bone:b3.neck})}}if(e.extra===`wings`)for(let e of[1,-1])for(let t=0;t<9;t++)r.add(G(8,6),t%2?0xffffff:0xe3e9f4,[(.45+t*.13)*e,1.62-t*.012,.2-.09-t*.03],[.1,.1*e,0*e],[.085,.022,.5-t*.028],{rough:.9,bone:e>0?b3.wingL:b3.wingR});return n=r.build(),e6.set(t,n),n}var Y={body:0,head:1,t1:2,t2:3,t3:4,earL:5,earR:6,fl:7,fr:8,bl:9,br:10,tail:11},n6=[{p:-1,at:[0,2.3,0]},{p:0,at:[0,2.9,1.45]},{p:1,at:[0,2.55,2.3]},{p:2,at:[0,1.85,2.5]},{p:3,at:[0,1.25,2.55]},{p:1,at:[.55,3,1.55]},{p:1,at:[-.55,3,1.55]},{p:0,at:[.6,1.7,.95]},{p:0,at:[-.6,1.7,.95]},{p:0,at:[.62,1.7,-.95]},{p:0,at:[-.62,1.7,-.95]},{p:0,at:[0,2.5,-1.6]}],r6=new Map;function i6(e={}){let t=new Ch({vertexColors:!0,roughness:1,metalness:1,...e});return t.flash={value:new yo(1,.2,.1,0)},t.onBeforeCompile=e=>{e.uniforms.flash=t.flash,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 mr; varying vec3 vMr;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMr = mr;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vMr; uniform vec4 flash;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vMr.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vMr.x;`).replace(`#include <emissivemap_fragment>`,`
        totalEmissiveRadiance += diffuseColor.rgb * vMr.z;
        float rim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += diffuseColor.rgb * rim * 0.35;
        totalEmissiveRadiance += flash.rgb * flash.a * (0.35 + rim);`)},t.customProgramCacheKey=()=>`paint`,t}function a6(e,t,n=1){let r=document.createElement(`canvas`);r.width=r.height=e,t(r.getContext(`2d`),e);let i=new Cf(r);return i.wrapS=i.wrapT=dn,i.repeat.set(n,n),i.colorSpace=oa,i.anisotropy=4,i}var o6={wood:{wall:9069112,dark:6176804,roof:7166516,trim:0xb58a4c,wood:8016432,flag:4151860,mark:0xe8dcc0,round:!1,logs:!0},stone:{wall:0xa9a59a,dark:8223346,roof:4156298,trim:0xd9a441,wood:7029798,flag:2381480,mark:0xf0d060,round:!0,logs:!1},sand:{wall:0xe2be85,dark:0xb98f58,roof:3116954,trim:0xf0c040,wood:9067568,flag:2064268,mark:0xffd75a,round:!1,logs:!1},marble:{wall:0xece7dc,dark:0xc4bcae,roof:0xb5532f,trim:0xe0ac3c,wood:8016432,flag:1916815,mark:0xffffff,round:!0,logs:!1},snow:{wall:7296576,dark:4864042,roof:5917242,trim:0xa83a2a,wood:6178352,flag:8003608,mark:0xf4ead4,round:!1,logs:!0},rome:{wall:0xe6d8bc,dark:0xb9a585,roof:0xb84a28,trim:0xe0ac3c,wood:8014374,flag:0xa8171c,mark:0xf2c14a,round:!0,logs:!1},dark:{wall:5064272,dark:3353912,roof:8002584,trim:0xc9402a,wood:3811876,flag:1708568,mark:0xff5a2a,round:!0,logs:!1},steppe:{wall:0xb98a55,dark:9069112,roof:8007487,trim:0xe8b84a,wood:8016432,flag:6955848,mark:0xffd060,round:!1,logs:!1}},s6=null,c6=null,l6=()=>s6??=a6(256,(e,t)=>{e.fillStyle=`#b9b4aa`,e.fillRect(0,0,t,t);let n=new D(3),r=t/6;for(let i=0;i<6;i++)for(let a=0;a<4;a++){let o=t/4,s=i%2*o*.5,c=214+n.range(-26,34);for(let n of[0,-t])e.fillStyle=`rgb(${c},${c-2},${c-6})`,e.fillRect(a*o+s+n+1.5,i*r+1.5,o-3,r-3),e.fillStyle=`rgba(255,255,255,.28)`,e.fillRect(a*o+s+n+1.5,i*r+1.5,o-3,3),e.fillStyle=`rgba(0,0,0,.16)`,e.fillRect(a*o+s+n+1.5,i*r+r-5,o-3,3.5)}for(let r=0;r<900;r++)e.fillStyle=n.chance(.5)?`rgba(0,0,0,.06)`:`rgba(255,255,255,.08)`,e.fillRect(n.range(0,t),n.range(0,t),n.range(1,5),n.range(1,5))},.32),u6=()=>c6??=a6(256,(e,t)=>{let n=new D(5);for(let r=0;r<8;r++){let i=205+n.range(-35,40);e.fillStyle=`rgb(${i},${i-4},${i-10})`,e.fillRect(r*t/8,0,t/8,t),e.fillStyle=`rgba(0,0,0,.4)`,e.fillRect(r*t/8,0,2,t);for(let i=0;i<16;i++)e.fillStyle=`rgba(60,30,10,.12)`,e.fillRect(r*t/8+n.range(3,t/8-3),n.range(0,t),1.5,n.range(20,90))}},.4);function d6(e,t,n=!1){return new xh({side:2,fog:!0,uniforms:{...vh.clone(W.fog),t:{value:0},c:{value:new U(e)},m:{value:new U(t)},e:{value:+!!n}},vertexShader:`varying vec2 q; varying float s; uniform float t;
#include <fog_pars_vertex>
void main(){ q=uv; vec3 p=position; float k=uv.x; float a=t*5.+position.y*.8-uv.x*5.; p.z+=sin(a)*.22*k; s=.82+.24*cos(a)*k; vec4 mvPosition=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`varying vec2 q; varying float s; uniform vec3 c, m; uniform float e;
#include <common>
#include <fog_pars_fragment>
      void main(){ vec2 p=q-.5; float b=step(.43,max(abs(p.x),abs(p.y))); float d=length(p); float r=smoothstep(.02,.0,abs(d-.27)-.02);
      float w=smoothstep(.012,.0,abs(p.y-.02-.35*abs(p.x)+1.1*p.x*p.x)-.05*(1.-abs(p.x)*3.))*step(abs(p.x),.24); float bd=smoothstep(.01,.0,length(p*vec2(2.2,1.))-.11);
      float x=smoothstep(.012,.0,abs(abs(p.x)-abs(p.y))-.03)*step(d,.25);
      float k=max(max(b,r),e>.5?max(w,bd):x); gl_FragColor=vec4(mix(c,m,k)*s,1.);
#include <colorspace_fragment>
#include <fog_fragment>
}`})}var f6=class{max;points;bits=[];pos;col;size;constructor(e,t){this.max=e;let n=new ou;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),n.setAttribute(`position`,new gl(this.pos,3)),n.setAttribute(`c`,new gl(this.col,4)),n.setAttribute(`s`,new gl(this.size,1)),this.points=new bf(n,new xh({transparent:!0,depthWrite:!1,blending:t?2:1,uniforms:{k:{value:600}},vertexShader:`attribute vec4 c; attribute float s; varying vec4 v; uniform float k; void main(){ v=c; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(s*k/max(.5,-p.z), 420.); }`,fragmentShader:`varying vec4 v; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=${t?`pow(max(0.,1.-d),1.6)`:`smoothstep(1.,.35,d)`}; if(a*v.a<.01) discard; gl_FragColor=vec4(v.rgb,a*v.a);
#include <colorspace_fragment>
}`})),this.points.frustumCulled=!1,this.points.renderOrder=t?6:5}add(e,t){this.bits.length>=this.max&&this.bits.shift(),this.bits.push({vx:0,vy:0,vz:0,size:.3,grow:0,life:.6,age:0,g0:0,drag:2,r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255,...e})}tick(e,t){this.points.material.uniforms.k.value=t,this.bits=this.bits.filter(t=>(t.age+=e)<t.life),this.bits.forEach((t,n)=>{let r=Math.exp(-t.drag*e);t.vx*=r,t.vz*=r,t.vy=t.vy*r-t.g0*e,t.x+=t.vx*e,t.y=Math.max(.05,t.y+t.vy*e),t.z+=t.vz*e;let i=t.age/t.life;this.pos.set([t.x,t.y,t.z],n*3),this.col.set([t.r,t.g,t.b,Math.min(1,i*8)*(1-i)],n*4),this.size[n]=t.size+t.grow*i});let n=this.points.geometry;n.setDrawRange(0,this.bits.length);for(let e of[`position`,`c`,`s`])n.attributes[e].needsUpdate=!0}},p6=class{group=new ec;light=new f6(900,!0);dust=new f6(700,!1);rings=[];arcs=[];zones=new Map;zoneG={circle:new uh(2,2).rotateX(-Math.PI/2),line:new uh(1,1).rotateX(-Math.PI/2).translate(0,0,.5)};constructor(){this.group.add(this.light.points,this.dust.points);let e=new dh(.62,1,30,1,0,2.5);for(let t=0;t<5;t++){let t=new ld(e,new xh({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},c:{value:new U(1,1,1)}},vertexShader:`varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform float t; uniform vec3 c; void main(){ float a=atan(p.y,p.x)/2.5, r=(length(p)-.62)/.38; float head=t*1.9; float k=smoothstep(head-.75,head,a)*step(a,head)*(1.-smoothstep(.45,1.,t)); gl_FragColor=vec4(c, k*pow(r,1.6)*.95); }`}));t.visible=!1,t.renderOrder=7,this.group.add(t),this.arcs.push({m:t,t:0,on:!1})}}slash(e,t,n,r,i,a,o){let s=this.arcs.find(e=>!e.on)??this.arcs[0];s.on=!0,s.t=0,s.m.visible=!0,s.m.position.set(e,t,n),s.m.scale.set(a,a,1),s.m.rotation.set(0,0,0),s.m.rotation.order=`YXZ`,i===3?(s.m.rotation.set(0,r-Math.PI/2,0),s.m.scale.set(a,-a,1),s.m.rotation.z=0,s.m.scale.set(a,a,1),s.m.rotation.set(0,r+Math.PI/2,.35)):(s.m.rotation.set(Math.PI/2-(i===1?.12:-.12),r,-1.25+Math.PI/2),i===2&&s.m.scale.set(-a,a,1)),s.m.material.uniforms.c.value.set(o)}wave(e,t,n,r,i=.45){let a=new ld(this.zoneG.circle,new xh({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0},c:{value:new U(r)}},vertexShader:`varying vec2 p; void main(){ p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform float t; uniform vec3 c; void main(){ float d=length(p); float k=smoothstep(t-.3,t,d)*smoothstep(t+.02,t,d)*(1.-t); gl_FragColor=vec4(c,k*1.4); }`}));a.position.set(e,.12,t),a.scale.setScalar(n),a.renderOrder=4,this.group.add(a),this.rings.push({m:a,t:0,dur:i,size:n})}spark(e,t,n,r,i,a=7){for(let o=0;o<r;o++){let r=Math.random()*6.28,o=Math.random()*2-.5,s=a*(.4+Math.random()*.8);this.light.add({x:e,y:t,z:n,vx:Math.cos(r)*s,vz:Math.sin(r)*s,vy:o*s*.7+1,size:.1+Math.random()*.16,life:.25+Math.random()*.35,g0:14,drag:2.5},i)}}flash(e,t,n,r,i){this.light.add({x:e,y:t,z:n,size:r,grow:r,life:.13,drag:0},i)}puff(e,t,n,r,i,a=.8,o=2.4){for(let s=0;s<r;s++){let r=Math.random()*6.28,s=o*Math.random();this.dust.add({x:e+Math.cos(r)*.3,y:t+Math.random()*.4,z:n+Math.sin(r)*.3,vx:Math.cos(r)*s,vz:Math.sin(r)*s,vy:.4+Math.random()*1.4,size:a*(.6+Math.random()*.7),grow:a*1.3,life:.6+Math.random()*.7,drag:2.4},i)}}fire(e,t,n,r=.4){this.light.add({x:e+(Math.random()-.5)*r*.5,y:t,z:n+(Math.random()-.5)*r*.5,vy:1.6+Math.random(),size:r*(.7+Math.random()*.6),grow:-r*.6,life:.35+Math.random()*.3,drag:.5},Math.random()<.5?0xff7a1c:0xffc040)}boom(e,t,n){this.flash(e,1.2,t,n*1.5,0xffd080),this.wave(e,t,n*1.15,0xffa040,.5);for(let r=0;r<8*n;r++){let r=Math.random()*6.28,i=n*(.6+Math.random()*1.6);this.light.add({x:e,y:.7,z:t,vx:Math.cos(r)*i,vz:Math.sin(r)*i,vy:Math.random()*6,size:n*.28,grow:-n*.15,life:.35+Math.random()*.4,drag:3},Math.random()<.5?0xff6a14:0xffb63a)}this.puff(e,.6,t,9,4866104,n*.4,n*1.1),this.spark(e,1,t,14,0xffd070,10)}dangers(e){let t=new Set;for(let n of e){t.add(n.id);let e=this.zones.get(n.id);if(!e){let t=n.shape===`line`;e=new ld(this.zoneG[n.shape],new xh({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},own:{value:+(n.side===0)}},vertexShader:`varying vec2 p; varying vec2 q; void main(){ p=position.xz; q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:t?`varying vec2 p; uniform float t; void main(){ float x=abs(p.x)*2., z=p.y; float e=max(smoothstep(.86,.95,x),max(smoothstep(.975,.99,z),smoothstep(.02,.005,z))); float f=step(z,t)*.42+.13; float ch=step(.5,fract(z*7.-x*.6-t*3.))*.12; gl_FragColor=vec4(1.,.16+.3*t,.05,clamp(max(e*.9,f+ch),0.,1.)); }`:`varying vec2 p; uniform float t; void main(){ float d=length(p); if(d>1.) discard; float e=smoothstep(.9,.95,d); float f=step(d,t)*.42+.13; gl_FragColor=vec4(1.,.16+.3*t,.05,max(e*.9,f)); }`})),e.renderOrder=3,e.position.set(n.x,.07+n.id%7*.004,n.z),t?(e.rotation.y=n.yaw,e.scale.set(n.r*2,1,n.len)):e.scale.setScalar(n.r),this.zones.set(n.id,e),this.group.add(e)}e.material.uniforms.t.value=Math.min(1,n.t/n.dur)}for(let[e,n]of this.zones)t.has(e)||(n.removeFromParent(),n.material.dispose(),this.zones.delete(e))}tick(e,t){this.light.tick(e,t),this.dust.tick(e,t);for(let t of this.arcs)t.on&&(t.t+=e/.27,t.m.material.uniforms.t.value=t.t,t.t>=1&&(t.on=!1,t.m.visible=!1));for(let t of this.rings)t.t+=e/t.dur,t.m.material.uniforms.t.value=t.t,t.t>=1&&(t.m.removeFromParent(),t.m.material.dispose());this.rings=this.rings.filter(e=>e.t<1)}},X={hips:0,torso:1,head:2,armL:3,foreL:4,armR:5,foreR:6,legL:7,shinL:8,legR:9,shinR:10,cape:11,cape2:12,weapon:13,shield:14},m6=[{p:-1,at:[0,.95,0]},{p:0,at:[0,1,0]},{p:1,at:[0,1.56,0]},{p:1,at:[.29,1.45,0]},{p:3,at:[.31,1.16,0]},{p:1,at:[-.29,1.45,0]},{p:5,at:[-.31,1.16,0]},{p:0,at:[.12,.92,0]},{p:7,at:[.12,.5,0]},{p:0,at:[-.12,.92,0]},{p:9,at:[-.12,.5,0]},{p:1,at:[0,1.5,-.17]},{p:11,at:[0,1,-.22]},{p:6,at:[-.31,.88,.04]},{p:4,at:[.33,1,.06]}],h6={metal:.85,rough:.34},Z={metal:.95,rough:.28},g6={rough:.95},_6={rough:.7},v6=(e,t)=>new U(e).multiplyScalar(t).getHex(),y6=new Map;function b6(e){let t=F(e),n=y6.get(t);return n||y6.set(t,n=function(e){let t=new o3,n=e.wide,r=5977632;for(let i of[1,-1]){let a=i>0?X.legL:X.legR,o=i>0?X.shinL:X.shinR,s=.12*i,c=e.armor===`fur`||e.armor===`scales`||e.armor===`robe`;t.add(f3(2.6),c?v6(e.tunic,.6):e.skin,[s,.72,0],[0,0,0],[.092*n,.092,.1*n],{bone:a}),t.add(q(.72),c?v6(e.tunic,.6):e.skin,[s,.3,0],[Math.PI,0,0],[.082*n,.42,.085*n],{bone:o}),t.add(G(10,8),c?v6(e.tunic,.6):e.skin,[s,.5,.01],[0,0,0],.086*n,{bone:o}),t.add(K(),r,[s,.045,.05],[0,0,0],[.13,.09,.3],{bone:o,..._6}),t.add(G(10,8),v6(r,1.15),[s,.07,.17],[0,0,0],[.068,.055,.07],{bone:o});for(let e of[.14,.23,.32])t.add(p3(.12),r,[s,e,0],[Math.PI/2,0,0],[.079,.082,.1],{bone:o});(e.armor===`muscle`||e.armor===`plate`)&&t.add(q(.86),e.armorColor,[s,.3,.018],[Math.PI,0,0],[.098,.36,.1],{bone:o,...h6})}let i=_3(`skirt`,[[.19,.1],[.215,0],[.26,-.17],[.285,-.33],[.27,-.335],[.17,0]],20);if(e.armor===`robe`?t.add(_3(`robe`,[[.19,.1],[.22,0],[.27,-.3],[.33,-.72],[.31,-.73],[.17,0]],20),e.tunic,[0,.98,0],[0,0,0],[n,1,n*.9],{bone:X.hips,...g6}):t.add(i,e.tunic,[0,.98,0],[0,0,0],[n,1,n*.88],{bone:X.hips,...g6}),e.armor===`bands`||e.armor===`muscle`||e.armor===`plate`||e.armor===`leather`)for(let i=0;i<12;i++){let a=i/12*Math.PI*2;t.add(K(),e.armor===`leather`?r:v6(r,.8),[Math.sin(a)*.255*n,.82,Math.cos(a)*.225*n],[-.24*Math.cos(a),a,0],[.085,.27,.022],{bone:X.hips,..._6}),t.add(G(6,5),e.trim,[Math.sin(a)*.283*n,.72,Math.cos(a)*.25*n],[0,0,0],.019,{bone:X.hips,...Z})}t.add(q(1,18),r,[0,1,0],[0,0,0],[.222*n,.075,.195*n],{bone:X.hips,..._6}),t.add(m3(12),e.trim,[0,1,.195*n],[Math.PI/2,0,0],[.05,.025,.05],{bone:X.hips,...Z}),t.bone=X.torso;let a=_3(`chest`,[[0,-.02],[.2,0],[.205,.12],[.245,.3],[.265,.42],[.235,.5],[.13,.56],[.08,.6],[0,.6]],20),o=(e,r,i=1)=>t.add(a,e,[0,1,0],[0,0,0],[n*i,1,.8*n*i],r);if(e.armor===`none`)o(e.skin,{rough:.7}),t.add(K(),e.tunic,[.02,1.25,0],[0,0,.55],[.12,.62,.45*n],g6);else if(e.armor===`robe`)o(e.tunic,g6,1.04),t.add(p3(.16),e.trim,[0,1.52,0],[Math.PI/2,0,0],[.17*n,.15*n,.2],Z),t.add(K(),e.trim,[0,1.25,.21*n],[-.1,0,0],[.1,.5,.02],Z);else if(e.armor===`fur`){o(e.armorColor,g6,1.05);for(let r=0;r<26;r++){let i=r*2.4,a=1.47-r%3*.05,o=.25*n;t.add(J(5),v6(e.armorColor,.75+r%4*.13),[Math.sin(i)*o,a,Math.cos(i)*o*.85],[2.3*Math.cos(i),0,-2.3*Math.sin(i)],[.06,.17,.06],g6)}t.add(K(),r,[0,1.25,0],[0,0,.7],[.07,.7,.42*n],_6)}else if(e.armor===`leather`){o(e.armorColor,_6,1.03);for(let r=0;r<5;r++)t.add(m3(8),e.trim,[(r-2)*.075,1.36-Math.abs(r-2)*.03,.2*n],[1.4,0,0],[.02,.02,.02],Z)}else if(e.armor===`chain`){o(e.armorColor,{metal:.6,rough:.55},1.03);for(let r=0;r<6;r++)t.add(p3(.05),v6(e.armorColor,.7),[0,1.06+r*.075,0],[Math.PI/2,0,0],[(.215+r*.012)*n,(.175+r*.01)*n,.2],h6)}else if(e.armor===`scales`){o(v6(e.armorColor,.55),_6,1);for(let r=0;r<6;r++)for(let i=0;i<14;i++){let a=(i+r%2/2)/14*Math.PI*2,o=1.07+r*.075,s=(.212+Math.min(r,4)*.012)*n;t.add(G(6,5),e.armorColor,[Math.sin(a)*s,o,Math.cos(a)*s*.82],[0,a,0],[.052,.055,.02],h6)}}else if(e.armor===`muscle`||e.armor===`plate`){o(e.armorColor,Z,1.06);for(let r of[1,-1]){t.add(G(),e.armorColor,[.1*r*n,1.38,.155*n],[0,0,0],[.105,.085,.07],Z);for(let i of[1.25,1.17,1.09])t.add(G(8,6),e.armorColor,[.05*r*n,i,.17*n],[0,0,0],[.05,.038,.03],Z)}t.add(h3(),e.trim,[0,1.42,.225*n],[0,0,0],[.035,.05,.02],{...Z,glow:.3}),e.armor===`plate`&&t.add(p3(.14),e.trim,[0,1.52,0],[Math.PI/2,0,0],[.18*n,.16*n,.24],Z)}else{o(r,_6,.98);for(let r=0;r<5;r++)t.add(q(1.03,20),r%2?v6(e.armorColor,.88):e.armorColor,[0,1.07+r*.078,0],[0,0,0],[(.215+r*.012)*n,.07,(.18+r*.009)*n],h6);for(let r=0;r<4;r++)t.add(K(),e.trim,[0,1.09+r*.09,(.187+r*.01)*n],[0,0,0],[.05,.035,.025],Z)}t.add(q(.9),e.skin,[0,1.55,0],[0,0,0],[.075,.12,.075],{rough:.7});let s=e.armor!==`fur`&&e.armor!==`robe`&&e.armor!==`chain`&&e.armor!==`scales`;for(let i of[1,-1]){let a=i>0?X.armL:X.armR,o=i>0?X.foreL:X.foreR;if(t.add(f3(2.4),s?e.skin:e.tunic,[.3*i*n,1.31,0],[0,0,.03*i],[.066*n,.066,.068*n],{bone:a,rough:.75}),e.armor!==`none`&&t.add(d3(),e.tunic,[.29*i*n,1.35,0],[0,0,-.15*i],[.1*n,.14,.1*n],{bone:a,...g6}),e.armor===`bands`||e.armor===`plate`||e.armor===`muscle`)for(let r=0;r<3;r++)t.add(d3(),r===0&&e.armor!==`bands`?e.trim:e.armorColor,[(.28+r*.022)*i*n,1.43-r*.05,0],[0,0,-(.25+r*.16)*i],[(.125-r*.004)*n,.075,.125*n],{bone:a,...h6});(e.armor===`leather`||e.armor===`scales`)&&t.add(d3(),e.armorColor,[.28*i*n,1.43,0],[0,0,-.3*i],[.12*n,.08,.12*n],{bone:a,..._6}),t.add(f3(2.6),e.skin,[.31*i*n,1.04,0],[0,0,0],[.054*n,.056,.056*n],{bone:o,rough:.75}),t.add(q(.88),e.armor===`muscle`||e.armor===`plate`?e.armorColor:r,[.31*i*n,1.02,0],[Math.PI,0,0],[.069*n,.15,.07*n],{bone:o,...e.armor===`muscle`||e.armor===`plate`?Z:_6}),t.add(G(8,7),e.skin,[.31*i*n,.88,.015],[0,0,0],[.058,.066,.064],{bone:o,rough:.75})}return function(e,t){e.bone=X.head;let n=1.74;e.add(G(18,14),t.skin,[0,n,.005],[0,0,0],[.142,.17,.152],{rough:.68}),e.add(G(10,8),t.skin,[0,1.655,.055],[0,0,0],[.1,.085,.095],{rough:.68}),e.add(J(8),t.skin,[0,1.728,.158],[.5,0,0],[.024,.07,.03],{rough:.68});for(let r of[1,-1])e.add(G(10,8),0xf7f4ee,[.053*r,1.762,.128],[0,0,0],[.03,.026,.018],{rough:.3}),e.add(G(8,6),2824720,[.05*r,1.761,.142],[0,0,0],[.014,.017,.008],{rough:.2}),e.add(K(),t.beard>=0?t.beard:t.hair,[.055*r,1.802,.139],[.1,.25*r,-.16*r],[.062,.016,.02]),e.add(G(6,6),t.skin,[.142*r,n,0],[0,0,0],[.02,.036,.028],{rough:.68});if(e.add(K(),9194042,[0,1.652,.143],[0,0,0],[.05,.011,.012]),t.beard>=0&&(e.add(G(10,8),t.beard,[0,1.615,.07],[.2,0,0],[.108,.1,.095]),e.add(J(8),t.beard,[0,1.5,.09],[Math.PI-.15,0,0],[.075,.17,.06]),e.add(K(),t.beard,[0,1.678,.15],[0,0,0],[.09,.024,.02])),t.helmet===`none`||t.helmet===`crown`||t.helmet===`laurel`){e.add(d3(),t.hair,[0,1.765,-.012],[-.16,0,0],[.156,.165,.165]),e.add(G(10,8),t.hair,[0,1.735,-.055],[0,0,0],[.147,.14,.115]);for(let n=0;n<7;n++)e.add(G(6,5),t.hair,[(n-3)*.036,1.848-Math.abs(n-3)*.012,.112-Math.abs(n-3)*.012],[0,0,0],[.027,.032,.026])}let r=t.helmetColor,i={...h6},a=(t=i,n=1)=>e.add(d3(),r,[0,1.76,-.005],[-.08,0,0],[.168*n,.19*n,.178*n],t),o=(t=i)=>{for(let n of[1,-1])e.add(v3(`cheek`,[[-.045,.06],[.045,.06],[.05,-.05],[.01,-.125],[-.035,-.07]],.014),r,[.142*n,1.71,.055],[0,(Math.PI/2-.45)*n,0],1,t)},s=(t=i)=>e.add(_3(`neck`,[[.15,0],[.165,-.06],[.235,-.12],[.228,-.13],[.15,-.07]],18),r,[0,1.72,-.02],[.1,0,0],[1,1,1],t),c=(n=Z)=>e.add(p3(.12,Math.PI),t.trim,[0,1.795,0],[Math.PI/2,0,0],[.171,.182,.14],n),l=(r,i=1)=>{e.add(K(),t.trim,[0,1.955,-.01],[0,r?Math.PI/2:0,0],[.026,.05,.13],Z);for(let a=0;a<15;a++){let o=-1.45+a/14*2.9,s=Math.sin(o)*.245,c=Math.cos(o)*.245;e.add(K(),a%2?t.crest:v6(t.crest,.82),r?[s,n+c+.005,-.01]:[0,n+c+.005,-.01-s],r?[0,0,-o]:[-o,0,0],r?[.052,.13*i,.045]:[.045,.13*i,.052],g6)}};switch(t.helmet){case`legion`:a(),o(),s(),c(),e.add(J(8),t.trim,[0,1.975,-.01],[0,0,0],[.03,.09,.03],Z),t.crest>=0&&l(!1,.8);break;case`centurion`:a(),o(),s(),c(),l(!0);break;case`corinth`:a(Z,1.03),e.add(_3(`corinth`,[[.15,.1],[.172,.04],[.175,-.05],[.16,-.14],[.185,-.19],[.175,-.2],[.145,-.14],[.16,-.04]],20),r,[0,n,-.008],[0,0,0],[1,1,1.05],Z);for(let t of[1,-1])e.add(G(8,6),1314058,[.057*t,1.76,.163],[0,.3*t,-.25*t],[.04,.019,.02]);e.add(K(),1314058,[0,1.63,.166],[0,0,0],[.026,.12,.024]),l(!1,1.15);break;case`gladiator`:a(Z,1.05),e.add(m3(24),r,[0,1.77,0],[0,0,0],[.26,.014,.28],Z),e.add(q(1,18),r,[0,1.68,.012],[0,0,0],[.163,.17,.172],Z);for(let t=0;t<4;t++)for(let n=-2;n<=2;n++)e.add(G(6,5),1314058,[Math.sin(n*.33)*.165,1.74-t*.036,Math.cos(n*.33)*.178+.012],[0,0,0],.012);e.add(v3(`fin`,[[-.17,0],[-.1,.15],[.06,.18],[.2,.08],[.17,0]],.03),t.crest,[0,1.92,0],[0,-Math.PI/2,0],1,Z);break;case`horned`:a(),c(),e.add(K(),t.trim,[0,1.74,.166],[.05,0,0],[.028,.13,.02],Z);for(let t of[1,-1])e.add(q(.72),0xe9dcc0,[.21*t,1.87,0],[0,0,-1.1*t],[.042,.13,.042],{rough:.5}),e.add(J(9),0xf4ead4,[.29*t,1.975,0],[0,0,-.32*t],[.032,.2,.032],{rough:.5});break;case`winged`:a(Z),o(Z),c();for(let t of[1,-1])for(let n=0;n<4;n++)e.add(G(8,6),n%2?0xffffff:0xe8edf5,[(.185+n*.012)*t,1.84+n*.045,-.04-n*.045],[-.7,0,-.15*t],[.016,.13-n*.012,.036],g6);break;case`crown`:e.add(q(1.06,20),0xf2c14a,[0,1.845,-.008],[-.08,0,0],[.158,.06,.165],{...Z,glow:.12});for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.add(J(4),0xf2c14a,[Math.sin(n)*.164,1.915,Math.cos(n)*.17-.012],[0,n,0],[.036,.1,.02],{...Z,glow:.12}),e.add(G(6,5),t%2?0xd2202c:2777040,[Math.sin(n)*.168,1.848,Math.cos(n)*.175-.01],[0,0,0],.018,{rough:.15,glow:.4})}break;case`laurel`:for(let t=0;t<18;t++){let n=.35+t/17*(Math.PI*2-.7);e.add(G(6,5),t%2?r:v6(r,.8),[Math.sin(n)*.162,1.82+t%2*.022,Math.cos(n)*.168-.005],[0,n+1.2,.5],[.014,.022,.045],Z)}break;case`wolf`:case`lion`:{let n={rough:.95};e.add(G(12,9),r,[0,1.85,-.02],[-.1,0,0],[.19,.16,.21],n),e.add(G(10,8),v6(r,1.15),[0,1.87,.17],[.15,0,0],[.085,.06,.12],n),e.add(G(6,5),1839632,[0,1.885,.285],[0,0,0],[.03,.022,.02]);for(let t of[1,-1])e.add(J(6),r,[.11*t,2.02,-.03],[0,0,-.25*t],[.045,.11,.03],n),e.add(G(6,5),0xffc83a,[.065*t,1.94,.13],[0,0,0],.02,{glow:.8}),e.add(J(5),0xffffff,[.05*t,1.8,.24],[Math.PI,0,0],[.011,.05,.011]);if(t.helmet===`lion`)for(let r=0;r<20;r++){let i=r/20*Math.PI*2;e.add(J(5),r%2?t.crest:v6(t.crest,.75),[Math.sin(i)*.19,1.8+Math.cos(i)*.18,-.05],[.35,0,-i],[.05,.17,.05],n)}else e.add(G(8,6),r,[0,1.64,-.13],[0,0,0],[.17,.2,.08],n);break}case`nemes`:e.add(d3(),r,[0,1.77,-.015],[-.1,0,0],[.175,.185,.185],Z);for(let n of[1,-1])for(let i=0;i<6;i++)e.add(K(),i%2?t.trim:r,[(.165+i*.008)*n,1.76-i*.052,-.01+i*.006],[0,0,.12*n],[.07+i*.008,.053,.13],Z);for(let n=0;n<6;n++)e.add(p3(.08,Math.PI),t.trim,[0,1.78+n*.026,-.012],[Math.PI/2-.12,0,0],[.178-n*n*.005,.19-n*n*.005,.15],{rough:.5});e.add(f3(2),0xf2c14a,[0,1.92,.165],[.2,0,0],[.018,.022,.02],Z);break;case`turban`:for(let t=0;t<4;t++)e.add(p3(.33),t%2?r:v6(r,.86),[0,1.81+t*.045,-.01],[Math.PI/2+.14*(t%2?1:-1),0,0],[.145-t*.02,.15-t*.02,.13],g6);e.add(h3(),t.trim,[0,1.8599999999999999,.2],[0,0,0],[.028,.04,.02],{...Z,glow:.4}),e.add(J(6),t.crest,[0,2,.1],[.2,0,0],[.024,.18,.024],g6);break;case`cone`:e.add(J(16),r,[0,1.92,-.005],[-.05,0,0],[.172,.32,.18],h6),c(),s();break;case`hood`:e.add(G(14,10),r,[0,1.765,-.035],[0,0,0],[.175,.19,.175],g6),e.add(p3(.2),v6(r,.8),[0,1.72,.07],[-.1,0,0],[.132,.17,.2],g6),e.add(J(8),r,[0,1.59,-.04],[0,0,0],[.24,.24,.2],g6);break;case`skull`:a({rough:.55},1.06),e.add(G(10,8),r,[0,1.82,.1],[0,0,0],[.15,.09,.09],{rough:.55});for(let t of[1,-1])e.add(G(8,6),1705992,[.06*t,1.83,.175],[0,0,0],[.035,.03,.02],{glow:0}),e.add(G(6,5),0xff3010,[.06*t,1.83,.188],[0,0,0],.014,{glow:3}),e.add(J(8),2761510,[.17*t,1.97,-.02],[-.3,0,-.65*t],[.045,.3,.045],{rough:.4});s({rough:.55});break;case`dragon`:a(i,1.05),s(),o(),e.add(G(10,8),r,[0,1.87,.13],[.2,0,0],[.09,.06,.13],i);for(let n=0;n<6;n++)e.add(J(4),t.crest,[0,1.97-n*n*.012,.08-n*.055],[-.4-n*.22,0,0],[.02,.13,.045],{...Z,glow:.4});for(let n of[1,-1])e.add(G(6,5),0xffb020,[.062*n,1.91,.17],[0,0,0],.018,{glow:2.5}),e.add(J(7),t.trim,[.13*n,1.98,-.06],[-.7,0,-.35*n],[.028,.24,.028],Z);break;case`sun`:a({...Z,glow:.15}),o(Z);for(let t=0;t<11;t++){let n=-1.5+t/10*3;e.add(J(4),0xffd45a,[Math.sin(n)*.27,1.77+Math.cos(n)*.29,-.02],[0,0,-n],[.026,t%2?.2:.13,.014],{...Z,glow:.7})}}}(t,e),function(e,t){if(t.capeKind===`none`)return;let n=t.cape;if(t.capeKind===`wings`){for(let t of[1,-1])for(let r=0;r<8;r++){let i=.35+r*.2;e.add(G(8,6),r%2?n:v6(n,.88),[(.12+Math.sin(i)*.36)*t,1.42+Math.cos(i)*.3-r*.06,-.22],[0,0,-(i+.25)*t],[.052,.36-r*.012,.016],{bone:X.cape,rough:.9})}return}let r=new uh(.62,.52,8,5),i=new uh(.8,.56,8,5);for(let[e,t]of[[r,1],[i,1.1]]){let n=e.attributes.position;for(let e=0;e<n.count;e++)n.setZ(e,-.035*Math.cos(n.getX(e)*15*t)-Math.abs(n.getX(e))*0+n.getX(e)**2*.35);e.computeVertexNormals()}let a=(t,n,r,i)=>{e.add(t,i,[0,n,-.235],[0,Math.PI,0],1,{bone:r,...g6});let a=t.clone();a.scale(-1,1,1),a.computeVertexNormals();let o=a.index;for(let e=0;e<o.count;e+=3){let t=o.getX(e);o.setX(e,o.getX(e+1)),o.setX(e+1,t)}a.computeVertexNormals(),e.add(a,v6(i,.7),[0,n,-.225],[0,Math.PI,0],[-1,1,-1],{bone:r,...g6})};if(a(r,1.25,X.cape,n),a(i,.74,X.cape2,t.capeKind===`rags`?v6(n,.85):n),t.capeKind!==`rags`&&e.add(K(),t.trim,[0,.475,-.26],[0,0,0],[.78,.035,.03],{bone:X.cape2,...Z}),t.capeKind===`fur`)for(let t=0;t<18;t++){let n=-2.1+t/17*4.2;e.add(J(5),t%2?0xe9e2d4:0xbdb3a2,[Math.sin(n)*.27,1.49,-Math.cos(n)*.2-.02],[-1.9*Math.cos(n),0,-1.9*Math.sin(n)],[.07,.19,.07],{bone:X.cape,...g6})}if(t.capeKind===`eagle`)for(let n of[1,-1])for(let r=0;r<4;r++)e.add(K(),t.trim,[(.05+r*.055)*n,1.2+r*.03,-.275],[0,0,(.5-r*.12)*n],[.028,.17-r*.012,.012],{bone:X.cape,...Z});for(let n of[1,-1])e.add(m3(12),t.trim,[.19*n,1.49,.12],[1.1,0,0],[.042,.02,.042],{bone:X.torso,...Z})}(t,e),function(e,t,n){e.bone=X.weapon;let r=-.31*n,i=t.weaponColor,a={metal:.9,rough:.22},o=()=>{e.add(q(1),4860952,[r,.88,.02],[Math.PI/2,0,0],[.02,.15,.02],_6),e.add(G(8,7),t.trim,[r,.88,-.07],[0,0,0],.036,Z),e.add(K(),t.trim,[r,.88,.105],[0,0,0],[.055,.17,.035],Z)},s=(t,n,o=a,s=i)=>{e.add(v3(`blade${t}`,[[0,-n],[t*.45,-n*.8],[t*.72,-n],[t,0],[t*.72,n],[t*.45,n*.8],[0,n]],.012,.009),s,[r,.88,.12],[0,-Math.PI/2,0],1,o)},c=(t,n)=>e.add(q(1,8),8016432,[r,.88,t/2-n],[Math.PI/2,0,0],[.021,t,.021]);switch(t.weapon){case`gladius`:o(),s(.62,.042);break;case`spatha`:o(),s(.88,.04);break;case`flame`:o(),s(.8,.05,{metal:.2,rough:.4,glow:1.6},0xff7a1c);for(let t=0;t<5;t++)e.add(J(5),t%2?0xffc93a:0xff4a10,[r,.88+(t%2?.055:-.055),.25+t*.12],[.8*(t%2?1:2.4),0,0],[.018,.12,.03],{glow:2});break;case`ice`:o(),s(.84,.05,{metal:.1,rough:.1,glow:.7},9428223);for(let t=0;t<4;t++)e.add(h3(),0xd6f5ff,[r+(t%2?.03:-.03),.88,.26+t*.15],[.6,t,0],[.026,.055,.03],{rough:.05,glow:.7});break;case`lightning`:o(),e.add(v3(`bolt`,[[0,-.03],[.3,-.05],[.28,-.005],[.58,-.035],[.55,.005],[.92,0],[.5,.05],[.53,.012],[.22,.05],[.25,.008],[0,.035]],.02),0xffe45c,[r,.88,.12],[0,-Math.PI/2,0],1,{metal:.3,rough:.2,glow:1.8});break;case`axe`:case`bigaxe`:{let n=t.weapon===`axe`?1:1.55;e.add(q(1,8),7029798,[r,.88,.26*n],[Math.PI/2,0,0],[.022*n,.8*n,.022*n]);let o=v3(`axe`,[[-.03,.02],[-.1,.2],[0,.235],[.1,.2],[.03,.02]],.022);e.add(o,i,[r,.88,.56*n],[0,-Math.PI/2,0],n,a),n>1&&e.add(o,i,[r,.88,.56*n],[Math.PI,-Math.PI/2,0],n,a),e.add(G(8,6),t.trim,[r,.88,.56*n],[0,0,0],.045*n,Z);break}case`spear`:c(2.1,.75),e.add(J(4),i,[r,.88,1.48],[Math.PI/2,0,0],[.045,.28,.02],a),e.add(p3(.3),t.trim,[r,.88,1.33],[0,0,0],.024,Z);break;case`trident`:c(1.8,.6),e.add(K(),i,[r,.88,1.2],[0,0,0],[.03,.28,.035],a);for(let t of[-1,0,1])e.add(J(5),i,[r,.88+t*.125,1.38+(t?0:.05)],[Math.PI/2,0,0],[.022,t?.34:.44,.022],a);break;case`club`:e.add(q(.45),i,[r,.88,.33],[-Math.PI/2,0,0],[.075,.75,.075]);for(let t=0;t<9;t++)e.add(J(5),0xc9ced4,[r+Math.sin(t*2.1)*.075,.88+Math.cos(t*2.1)*.075,.42+t%3*.1],[Math.cos(t*2.1)>0?0:Math.PI,0,-Math.sin(t*2.1)*1.4],[.018,.07,.018],h6);break;case`hammer`:e.add(q(1,8),7029798,[r,.88,.36],[Math.PI/2,0,0],[.025,1.05,.025]),e.add(K(),i,[r,.88,.85],[0,0,0],[.18,.4,.2],a),e.add(K(),t.trim,[r,.88,.85],[0,0,0],[.2,.08,.22],{...Z,glow:.2});break;case`khopesh`:o(),e.add(K(),i,[r,.88,.26],[0,0,0],[.018,.045,.28],a),e.add(p3(.13,2.4),i,[r,.75,.52],[0,-Math.PI/2,0],[.18,.17,.12],a);break;case`scimitar`:o(),e.add(v3(`scimitar`,[[0,-.03],[.4,-.055],[.7,-.01],[.92,.13],[.68,.085],[.4,.045],[0,.035]],.012),i,[r,.88,.12],[0,-Math.PI/2,0],1,a);break;case`staff`:e.add(q(1,8),4008528,[r,.88,.3],[Math.PI/2,0,0],[.024,1.9,.024]),e.add(G(12,9),i,[r,.88,1.33],[0,0,0],.095,{glow:2.2}),e.add(p3(.15),t.trim,[r,.88,1.33],[0,0,0],.13,Z)}if(t.weapon===`bow`){e.add(p3(.045,2.5),7029798,[.33,.93,-.3],[-.35,Math.PI/2,0],[.5,.5,.5],{bone:X.shield}),e.add(q(1,6),0xefe6d0,[.33,.93,-.07],[0,0,0],[.004,.92,.004],{bone:X.shield}),e.add(q(.85),7029798,[-.1,1.3,-.24],[.1,0,-.35],[.065,.44,.065],{bone:X.torso});for(let n=0;n<5;n++)e.add(K(),n%2?0xffffff:t.trim,[-.19+n%3*.03,1.56+n%2*.03,-.25+(n>2?.03:0)],[.1,n,-.35],[.03,.09,.006],{bone:X.torso})}}(t,e,n),function(e,t,n){if(t.shield===`none`||t.weapon===`bow`)return;e.bone=X.shield;let r=.33*n+.03,i=t.shieldColor,a=t.trim,o=(t,n=a)=>{e.add(d3(),i,[r,1,.16],[Math.PI/2,0,0],[t,.12,t],{rough:.5}),e.add(p3(.07),a,[r,1,.16],[0,0,0],[t,t,.6],Z),e.add(d3(),n,[r,1,.26],[Math.PI/2,0,0],[.1,.07,.1],Z),e.add(m3(20),4860952,[r,1,.15],[Math.PI/2,0,0],[t*.97,.02,t*.97])};switch(t.shield){case`scutum`:case`tower`:{let n=t.shield===`tower`?1.25:1.02;e.add(y3(`sc${n}`,.46,n,1.55,.03),i,[r,1,.26],[0,0,0],1,{rough:.5});for(let t of[1,-1])e.add(y3(`edge`,.468,.045,1.57,.046),a,[r,1+t*(n/2-.02),.268],[0,0,0],1,Z);e.add(d3(),a,[r,1,.26],[Math.PI/2,0,0],[.095,.075,.095],Z);for(let t of[1,-1])for(let i of[1,-1]){for(let n=0;n<3;n++)e.add(K(),a,[r+t*(.1+n*.045),1+i*(.16+n*.05),.25-n*.02-.005],[0,t*(.24+n*.12),i*t*-.5],[.12,.024,.014],Z);e.add(K(),a,[r+t*.02,1+.27*n*i,.264],[0,0,i*.3*t],[.02,.2,.014],Z)}break}case`round`:o(.36);for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.add(G(6,5),a,[r+Math.sin(n)*.29,1+Math.cos(n)*.29,.225],[0,0,0],.022,Z)}break;case`wood`:e.add(m3(18),i,[r,1,.16],[Math.PI/2,0,0],[.37,.04,.37]);for(let t=-2;t<=2;t++)e.add(K(),t%2?v6(i,.7):v6(i,1.2),[r+t*.13,1,.178],[0,0,0],[.118,.7-Math.abs(t)*.1,.02]);e.add(p3(.07),9278620,[r,1,.16],[0,0,0],[.37,.37,.6],h6),e.add(d3(),9278620,[r,1,.19],[Math.PI/2,0,0],[.1,.08,.1],h6);break;case`hoplon`:o(.42),e.add(v3(`lambda`,[[-.18,-.2],[-.03,.2],[.03,.2],[.18,-.2],[.11,-.2],[0,.1],[-.11,-.2]],.02),a,[r,1,.275],[0,0,0],1,Z);break;case`spiked`:o(.38,9278620),e.add(J(8),0xdfe6ec,[r,1,.43000000000000005],[Math.PI/2,0,0],[.06,.26,.06],h6);for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.add(J(6),0xdfe6ec,[r+Math.sin(n)*.38,1+Math.cos(n)*.38,.2],[0,0,-n],[.03,.13,.03],h6)}break;case`lion`:o(.42),e.add(G(10,8),a,[r,1,.29000000000000004],[0,0,0],[.13,.14,.09],Z);for(let t=0;t<14;t++){let n=t/14*Math.PI*2;e.add(J(5),v6(a,.8),[r+Math.sin(n)*.17,1+Math.cos(n)*.17,.27],[.2,0,-n],[.045,.14,.03],Z)}for(let t of[1,-1])e.add(G(6,5),0xff5a1c,[r+.05*t,1.035,.37],[0,0,0],.018,{glow:2});break;case`sun`:o(.42);for(let t=0;t<12;t++){let n=t/12*Math.PI*2;e.add(J(4),0xffd45a,[r+Math.sin(n)*.22,1+Math.cos(n)*.22,.26],[0,0,-n],[.04,t%2?.22:.15,.02],{...Z,glow:.8})}e.add(d3(),0xffe89a,[r,1,.26],[Math.PI/2,0,0],[.12,.08,.12],{glow:1})}}(t,e,n),t.build()}(e)),n}var x6=class{root=new ec;bones;rest;want;mat;mesh;constructor(e,t,n){this.bones=t.map(()=>new xd),t.forEach((e,n)=>{let r=e.p>=0?t[e.p].at:[0,0,0];this.bones[n].position.set(e.at[0]-r[0],e.at[1]-r[1],e.at[2]-r[2]),e.p>=0&&this.bones[e.p].add(this.bones[n])}),this.rest=this.bones.map(e=>e.position.clone()),this.want=new Float32Array(t.length*3),this.mat=i6(),this.mesh=new bd(e,this.mat),this.mesh.add(this.bones[0]),this.mesh.updateMatrixWorld(!0),this.mesh.bind(new Td(this.bones)),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.boundingSphere=new Cl(new V(0,n*.5,0),n),this.root.add(this.mesh)}set(e,t,n=0,r=0){this.want[e*3]=t,this.want[e*3+1]=n,this.want[e*3+2]=r}blend(e,t){let n=1-Math.exp(-t*e);for(let e=0;e<this.bones.length;e++){let t=this.bones[e].rotation;t.set(t.x+(this.want[e*3]-t.x)*n,t.y+(this.want[e*3+1]-t.y)*n,t.z+(this.want[e*3+2]-t.z)*n)}}dispose(){this.mesh.skeleton.dispose(),this.mat.dispose(),this.root.removeFromParent()}},S6=e=>{let t=x(e,0,1);return t*t*(3-2*t)},C6=class extends x6{time=Math.random()*9;lookNow;constructor(e){super(b6(e),m6,2.6),this.lookNow=e}dress(e){e!==this.lookNow&&(this.lookNow=e,this.mesh.geometry=b6(e))}pose(e,t){this.time+=t;let n=this.time,r=Math.sin(e.step),i=Math.cos(e.step),a=x(e.speed/6,0,1.15),o=Math.sin(n*2.1)*.02,s=this.lookNow.shield!==`none`&&this.lookNow.weapon!==`bow`,c=16,l=0,u=0,d=0,f=0;if(e.mounted)l=Math.sin(e.step*2)*.05*a,this.set(X.hips,0),this.set(X.torso,.06+a*.16+o,0,0),this.set(X.head,-.05-a*.1),this.set(X.legL,-1.12,0,.62),this.set(X.legR,-1.12,0,-.62),this.set(X.shinL,1.05,0,-.2),this.set(X.shinR,1.05,0,.2);else{let e=.95*a;l=-.03*a+Math.abs(i)*.075*a,this.set(X.hips,.05*a,r*.16*a,0),this.set(X.torso,.03+.17*a+o,-r*.3*a,0),this.set(X.head,-.12*a-o,r*.16*a,0),this.set(X.legL,-r*e-.06,0,.05),this.set(X.legR,r*e-.06,0,-.05),this.set(X.shinL,.12+a*(.35+.95*Math.max(0,i)),0,0),this.set(X.shinR,.12+a*(.35+.95*Math.max(0,-i)),0,0),a<.05&&(this.set(X.legL,-.12,.15,.1),this.set(X.legR,.1,-.2,-.12),this.set(X.shinL,.1),this.set(X.shinR,.12))}this.set(X.armR,e.mounted?-.35:r*.75*a-.12,0,-.18),this.set(X.foreR,-.55-.45*a),this.set(X.armL,s?-.42-r*.22*a:e.mounted?-.5:-r*.75*a-.1,s?.1:0,s?.22:.16),this.set(X.foreL,s?-.85:-.45-.4*a),this.set(X.weapon,.3-.35*a);let p=.12+a*.62+Math.sin(n*5.5)*.06*(.4+a);this.set(X.cape,p*(e.mounted?1.2:.75)),this.set(X.cape2,p*.12+Math.sin(n*6.5+1)*.14*(.3+a));let m=e.t/Math.max(.01,e.dur);switch(e.act){case`swing1`:case`swing2`:{c=34;let t=e.act===`swing1`?1:-1,n=S6(m*3.4),r=S6((m-.24)*3.4),i=t*(-.75*n+1.75*r);this.set(X.torso,.12,i*.8,0),this.set(X.head,0,-i*.5),this.set(X.armR,-1.45,t*(-.95*n+1.9*r)*.9,-.35*(1-r)),this.set(X.foreR,-.35-.5*n+.65*r),this.set(X.weapon,1.25,0,0),e.mounted||(this.set(X.legL,-.5,0,.1),this.set(X.legR,.5,0,-.1),this.set(X.shinL,.55),this.set(X.shinR,.35),l=-.08);break}case`swing3`:case`chop`:{c=34;let t=S6(m*(e.act===`chop`?5:3)),n=S6((m-(e.act===`chop`?.1:.32))*6);this.set(X.torso,-.35*t+1*n,-.25*t+.4*n,0),this.set(X.head,.1*t-.4*n),this.set(X.armR,-2.85*t+2.05*n,.15,-.1),this.set(X.foreR,-.95*t+.7*n),this.set(X.weapon,-.2*t+1.15*n),(e.big||!s)&&(this.set(X.armL,-2.7*t+1.95*n,-.2,.1),this.set(X.foreL,-.95*t+.7*n)),e.mounted||(this.set(X.legL,-.75*n-.2,0,.1),this.set(X.legR,.6*n,0,-.1),this.set(X.shinL,.8*n),this.set(X.shinR,.5*n),l=.12*t*(1-n)-.2*n);break}case`wind`:{c=14;let t=S6(m*1.4);this.set(X.torso,-.12*t,-.65*t,0),this.set(X.head,0,.5*t),this.set(X.armR,-2.3*t,-.35*t,-.35),this.set(X.foreR,-1.25*t),this.set(X.weapon,.35),e.big&&(this.set(X.torso,-.38*t,0,0),this.set(X.armR,-2.95*t,.2,-.1),this.set(X.armL,-2.85*t,-.2,.1),this.set(X.foreL,-.8*t),this.set(X.foreR,-.8*t));break}case`kneel`:c=7,l=-.42,this.set(X.hips,0),this.set(X.legL,-1.5,0,.1),this.set(X.shinL,1.5),this.set(X.legR,.1,0,-.08),this.set(X.shinR,1.5),this.set(X.torso,.3+o),this.set(X.head,.42),this.set(X.armR,-.55,0,-.15),this.set(X.foreR,-.8),this.set(X.weapon,1.1),this.set(X.armL,-.4,0,.3),this.set(X.foreL,-.8);break;case`show`:c=8,this.set(X.armR,-.75,-.1,-.5),this.set(X.foreR,-.95),this.set(X.weapon,.12+Math.sin(n*1.3)*.08),this.set(X.torso,o,.18,0);break;case`throw`:{c=26;let e=S6(m*3),t=S6((m-.33)*5);this.set(X.torso,-.15*e+.5*t,-.8*e+1.4*t,0),this.set(X.head,0,.6*e-t),this.set(X.armR,-2.6*e+1.3*t,-.3*e,-.2),this.set(X.foreR,-1.4*e+1.3*t);break}case`aim`:case`loose`:{c=12;let t=e.act===`aim`?S6(m*1.6):1;this.set(X.torso,0,-1*t,0),this.set(X.head,0,.95*t),this.set(X.armL,-1.5*t,.95*t,.1),this.set(X.foreL,-.06),this.set(X.shield,1.5*t,0,0),this.set(X.armR,-1.45*t,e.act===`aim`?.5*t:-.2,0),this.set(X.foreR,e.act===`aim`?-2.1*t:-.6);break}case`block`:c=24,this.set(X.torso,.22,.42,0),this.set(X.head,-.1,-.35),this.set(X.armL,-1.12,-.35,.1),this.set(X.foreL,-.75),this.set(X.armR,.35,0,-.35),this.set(X.foreR,-1.25),!e.mounted&&a<.3&&(this.set(X.legL,-.55,0,.1),this.set(X.legR,.42,0,-.12),this.set(X.shinL,.75),this.set(X.shinR,.5),l=-.14);break;case`roll`:c=30,d=m*Math.PI*2,l=-.42*Math.sin(Math.min(1,m)*Math.PI),this.set(X.torso,1.1),this.set(X.head,.7),this.set(X.legL,-1.9),this.set(X.legR,-1.9),this.set(X.shinL,2.1),this.set(X.shinR,2.1),this.set(X.armL,-1.1),this.set(X.armR,-1.1),this.set(X.cape,0),this.set(X.cape2,0);break;case`hit`:c=28,this.set(X.torso,-.45,.35,0),this.set(X.head,-.35),this.set(X.armR,.5,0,-.8),this.set(X.armL,.3,0,.8),this.set(X.legR,.4),u=-.1;break;case`down`:case`dead`:{c=22;let t=S6(e.t*4.2),n=e.act===`down`?S6((e.t-e.dur+.32)*3.4):0;f=-1.5*t*(1-n),l=.42*Math.sin(x(e.t*4.2,0,1)*Math.PI)-.1*t*(1-n),this.set(X.armL,-.5,0,1.3),this.set(X.armR,-.4,0,-1.4),this.set(X.legL,-.35,0,.25),this.set(X.legR,-.12,0,-.3),this.set(X.shinL,.7),this.set(X.shinR,.3),this.set(X.torso,-.1),this.set(X.head,.2,.4);break}case`cheer`:{let t=Math.sin(n*9);this.set(X.armR,-2.8+t*.22,0,-.2),this.set(X.foreR,-.2),this.set(X.weapon,-1.25),this.set(X.armL,s?-1.6:-2.7-t*.2,0,.3),this.set(X.foreL,-.3),l=e.mounted?0:Math.max(0,t)*.12,this.set(X.head,-.25);break}case`roar`:c=12,this.set(X.torso,-.35),this.set(X.head,-.45+Math.sin(n*40)*.03),this.set(X.armR,-.7,0,-1.4),this.set(X.armL,-.7,0,1.4),this.set(X.foreL,-.9),this.set(X.foreR,-.9);break;case`spin`:c=26,this.set(X.torso,.25),this.set(X.armR,-1.4,0,-1.2),this.set(X.foreR,-.1),this.set(X.weapon,1.4),this.set(X.armL,-1.2,0,1.2),this.root.userData.spin=S6((m-.55)*2.3)*Math.PI*4;break;case`leap`:this.set(X.armR,-2.9),this.set(X.foreR,-.5),this.set(X.armL,-2.6),this.set(X.legL,-1.2),this.set(X.legR,.4),this.set(X.shinL,1.5),this.set(X.shinR,1.2),this.set(X.torso,m>.8?.7:-.2);break;case`sit`:l=-.38,this.set(X.hips,0),this.set(X.legL,-1.5,0,.18),this.set(X.legR,-1.5,0,-.18),this.set(X.shinL,1.5),this.set(X.shinR,1.5),this.set(X.torso,.08+o*2),this.set(X.armL,-.6,0,.3),this.set(X.foreL,-.9),this.set(X.armR,-.6,0,-.3),this.set(X.foreR,-.9)}e.act!==`spin`&&(this.root.userData.spin=0),s&&this.set(X.shield,-(this.want[X.armL*3]+this.want[X.foreL*3])*.9,0,-.1),this.blend(t,c);let h=this.bones[0];h.position.y=this.rest[0].y+l,this.mesh.rotation.set(f+u,this.root.userData.spin,0),e.act===`roll`?h.rotation.x=d:h.rotation.x>1&&(h.rotation.x=0),this.mesh.position.y=e.act===`dead`&&e.t>1.6?-(e.t-1.6)*.9:0}},w6=class extends x6{time=Math.random()*9;lookNow;seat=new V(0,1.6,-.02);constructor(e){super(t6(e),x3,3),this.lookNow=e}dress(e){e!==this.lookNow&&(this.lookNow=e,this.mesh.geometry=t6(e))}pose(e,t,n,r,i=0){this.time+=r;let a=this.time,o=x(e/12,0,1.1),s=Math.sin(t),c=Math.cos(t),l=x((e-5)/5,0,1),u=.3*Math.min(1,e/2)+.55*o,d=(e,t)=>e*(1-l)+t*l,f=(e,n,r,i)=>{let a=Math.sin(t+r),o=Math.max(0,Math.cos(t+r));this.set(e,-a*u,0,0),this.set(n,(i?.12:.05)+o*u*1.5,0,0)};n>.05?(this.set(b3.fl,-1),this.set(b3.fr,-.85),this.set(b3.fl2,1.5),this.set(b3.fr2,1.35),this.set(b3.bl,.7),this.set(b3.br,.55),this.set(b3.bl2,.5),this.set(b3.br2,.6)):(f(b3.fl,b3.fl2,0,!1),f(b3.fr,b3.fr2,d(Math.PI,.55),!1),f(b3.bl,b3.bl2,d(Math.PI,2.6),!0),f(b3.br,b3.br2,d(0,3.1),!0)),this.set(b3.body,l*s*.075-(n>.05?.12:0),0,0);let p=1-Math.min(1,e);this.set(b3.neck,.12+l*.28-s*.09*l+p*Math.sin(a*.8)*.06,p*Math.sin(a*.5)*.1,0),this.set(b3.head,-.12-l*.2+p*Math.sin(a*.8+1)*.06),this.set(b3.tail,.18+o*.95+Math.sin(a*4)*.08,0,Math.sin(a*1.7)*.18);let m=n>.05?Math.sin(a*16)*.8:.95+l*-.5+Math.sin(a*(2+l*8))*(.08+l*.3);this.set(b3.wingL,0,0,m),this.set(b3.wingR,0,0,-m),this.blend(r,20),this.bones[0].position.y=this.rest[0].y+l*Math.abs(c)*.13+Math.abs(s)*.03*o,this.mesh.rotation.z=Math.min(1.45,i*5),this.mesh.position.y=i>1.6?-(i-1.6):0}},T6=class extends x6{time=Math.random()*9;constructor(e,t,n=!1){super(function(e,t,n){let r=`${e},${t},${n}`,i=r6.get(r);if(i)return i;let a=new o3,o=n?4933200:9078144,s={rough:.95};a.bone=Y.body,a.add(G(20,14),o,[0,2.35,0],[0,0,0],[1.12,1.15,1.65],s),a.add(G(16,12),o,[0,2.6,1],[0,0,0],[.85,.85,.8],s),a.add(G(20,14),t,[0,2.42,-.1],[0,0,0],[1.155,1.13,1.12],S3),a.add(G(20,14),e,[0,2.43,-.1],[0,0,0],[1.17,1.14,1.04],{rough:.9}),a.add(K(),7029798,[0,3.65,-.1],[0,0,0],[1.35,.16,1.6]);for(let n of[1,-1]){a.add(K(),8016432,[.66*n,4.02,-.1],[0,0,0],[.08,.65,1.6]),a.add(K(),8016432,[0,4.02,-.1+.78*n],[0,0,0],[1.35,.65,.08]),a.add(K(),t,[.68*n,4.32,-.1],[0,0,0],[.1,.09,1.68],S3),a.add(K(),t,[0,4.32,-.1+.8*n],[0,0,0],[1.44,.09,.1],S3);for(let t=-1;t<=1;t++)a.add(G(10,8),e,[.71*n,4,-.1+t*.5],[0,0,0],[.05,.2,.2],{rough:.5})}a.bone=Y.head,a.add(G(18,14),o,[0,2.95,1.85],[.2,0,0],[.68,.75,.7],s),a.add(v3(`forehead`,[[-.36,.38],[.36,.38],[.26,-.2],[0,-.44],[-.26,-.2]],.05),t,[0,3.15,2.5],[-.3,0,0],1,S3);for(let e of[1,-1]){a.add(G(8,6),n?0xff4010:1314056,[.56*e,2.98,2.22],[0,0,0],.075,n?{glow:3}:{rough:.1});for(let t=0;t<6;t++)a.add(q(.84,9),0xf6edd6,[.35*e,2.35-.16*t+t*t*.032,2.35+t*.2],[1.9-t*.16,0,0],[.105-t*.012,.28,.105-t*.012],{rough:.35});a.add(p3(.25),t,[.35*e,2.24,2.48],[.25,0,0],.115,S3)}for(let[e,t,n,r]of[[Y.t1,2.2,2.42,.25],[Y.t2,1.55,2.53,.19],[Y.t3,1,2.57,.145]])a.add(f3(2),o,[0,t,n],[-.12,0,0],[r,r*1.35,r],{...s,bone:e});for(let e of[1,-1])a.add(G(16,10),o,[1.05*e,2.85,1.45],[0,.35*e,0],[.62,.78,.07],{...s,bone:e>0?Y.earL:Y.earR}),a.add(G(16,10),E3(o,1.35),[1.05*e,2.82,1.49],[0,.35*e,0],[.5,.64,.06],{...s,bone:e>0?Y.earL:Y.earR});for(let[e,n,r]of[[Y.fl,.6,.95],[Y.fr,-.6,.95],[Y.bl,.62,-.95],[Y.br,-.62,-.95]]){a.add(q(1.18,14),o,[n,.98,r],[0,0,0],[.34,1.9,.36],{...s,bone:e}),a.add(p3(.12),t,[n,.55,r],[Math.PI/2,0,0],[.375,.39,.6],{...S3,bone:e});for(let t=-1;t<=1;t++)a.add(G(6,5),0xd8cdbb,[n+t*.17,.09,r+.33],[0,0,0],[.08,.09,.05],{bone:e})}return a.add(q(.5),o,[0,2.05,-1.68],[.12,0,0],[.05,.95,.05],{...s,bone:Y.tail}),i=a.build(),r6.set(r,i),i}(e,t,n),n6,5)}pose(e,t,n,r,i,a=0){this.time+=i;let o=this.time,s=.12+Math.min(1,e/4)*.32,c=+(e>.3);this.set(Y.fl,-Math.sin(t)*s*c),this.set(Y.br,-Math.sin(t+.5)*s*c),this.set(Y.fr,Math.sin(t)*s*c),this.set(Y.bl,Math.sin(t+.5)*s*c),this.set(Y.body,0,0,Math.sin(t)*.03*c),this.set(Y.head,.03*Math.sin(o*1.3),.06*Math.sin(o*.7)),this.set(Y.t1,-.1+.1*Math.sin(o*1.4),.12*Math.sin(o)),this.set(Y.t2,.12*Math.sin(o*1.4+.8),.14*Math.sin(o+.7)),this.set(Y.t3,-.3+.2*Math.sin(o*1.4+1.5));let l=.25+.25*Math.sin(o*2.2);this.set(Y.earL,0,l),this.set(Y.earR,0,-l),this.set(Y.tail,.1,0,.3*Math.sin(o*2.1));let u=0,d=9;if(n===`stomp`){let e=S6(r*1.5),t=S6((r-.86)*8);d=20,this.set(Y.body,-.48*e*(1-t)),this.set(Y.fl,-.9*e*(1-t)),this.set(Y.fr,-1.1*e*(1-t)),this.set(Y.t1,-1.6*e),this.set(Y.t2,-.8*e),this.set(Y.t3,-.7*e),this.set(Y.bl,.45*e*(1-t)),this.set(Y.br,.45*e*(1-t)),u=.35*e*(1-t)}n===`charge`&&(this.set(Y.head,.35),this.set(Y.t1,-.9),this.set(Y.earL,0,.9),this.set(Y.earR,0,-.9)),n===`roar`&&(this.set(Y.head,-.35),this.set(Y.t1,-1.7),this.set(Y.t2,-.9),this.set(Y.t3,-.8),this.set(Y.earL,0,.9),this.set(Y.earR,0,-.9)),this.blend(i,d),this.bones[0].position.y=this.rest[0].y+u+Math.abs(Math.sin(t))*.05*c,this.mesh.rotation.z=Math.min(1.4,a*2.4),this.mesh.position.y=a>1.5?-(a-1.5)*1.4:0}},E6={metal:.9,rough:.3},eb=class{renderer;yaw=.35;spin=0;scene=new lc;camera=new o_(32,1,.1,60);man;horse;stand=new ec;fx=new p6;flag=d6(0xa8171c,0xf2c14a,!0);ride=0;mode=`weapon`;act=`stand`;actT=9;time=0;pictures=new Map;photo=new lc;lens=new d_(-1,1,1,-1,.1,50);constructor(e,t){this.renderer=e;let n=new a0(e),r=n.fromScene(new E4,.04).texture;n.dispose();let i=this.scene;i.environment=r,i.environmentIntensity=.45,i.background=new U(1837832),i.fog=new cc(1837832,9,26);let a=new c_(0xffe2b4,260,30,.6,.6);a.position.set(3.5,7.5,6),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.bias=-8e-4,a.shadow.normalBias=.03;let o=new u_(0xff8a3a,60,16);o.position.set(-3.5,3.4,-3);let s=new u_(8035071,18,14);s.position.set(-4,2.2,4),i.add(a,a.target,o,s),a.target.position.set(0,1,0);let c=new o3;c.add(m3(48),6969928,[0,-.1,0],[0,0,0],[14,.2,14],{rough:.8}),c.add(m3(40),0xd8ccb4,[0,.1,0],[0,0,0],[2.3,.2,2.3],{rough:.5}),c.add(p3(.02),0xe0ac3c,[0,.2,0],[Math.PI/2,0,0],[2.16,2.16,1],E6);for(let e of[-4.6,-1.55,1.55,4.6])c.add(q(.86,20),0xe4d8c0,[e,2.4,-4.4],[0,0,0],[.42,4.8,.42],{rough:.6}),c.add(m3(20),0xe0ac3c,[e,.25,-4.4],[0,0,0],[.56,.3,.56],E6),c.add(m3(20),0xe0ac3c,[e,4.75,-4.4],[0,0,0],[.55,.25,.55],E6),c.add(J(6),4860952,[e,2.5,-3.75],[Math.PI,0,0],[.12,.6,.12]),c.add(G(6,5),0xffa030,[e,2.86,-3.75],[0,0,0],[.11,.18,.11],{glow:3});let l=new ld(c.build(!0),i6());l.receiveShadow=!0,l.castShadow=!0,i.add(l);for(let e of[-3.05,0,3.05]){let t=new uh(1.9,3.1,10,6);t.translate(.95,0,0);let n=new ld(t,this.flag);n.position.set(e-.95,2.7,-4.6),i.add(n)}this.man=new C6(t.look),this.horse=new w6(t.horse),this.stand.position.y=.2,this.stand.add(this.man.root,this.horse.root),i.add(this.stand,this.fx.group),this.photo.environment=r,this.photo.environmentIntensity=.75;let u=new p_(0xfff0d8,2.6);u.position.set(2,3,5),this.photo.add(u,new xg(0xffffff,9072720,1))}dress(e){this.man.dress(e.look),this.horse.dress(e.horse)}focus(e){e!==this.mode&&(this.mode=e,this.spin=0)}cheer(e){this.act=e===`weapon`?`swing3`:e===`shield`?`block`:`cheer`,this.actT=0,this.fx.spark(0,1.4,.4,40,0xffd24a,6),this.fx.wave(0,0,2.6,0xffc050,.6)}turn(e){this.yaw+=e,this.spin=e*12}render(e,t){this.time+=e,this.actT+=e,this.spin*=Math.exp(-3*e),this.yaw+=this.spin*e;let n=this.mode===`horse`||this.mode===`barding`,r=this.mode===`cape`?Math.PI+.5:n?1.05:.3;this.mode!==this.seen&&(this.seen=this.mode,this.aim=r),this.aim!==null&&(this.yaw=S(this.yaw,this.aim,1-Math.exp(-6*e)),Math.abs(this.yaw-this.aim)<.02||Math.abs(this.spin)>.01)&&(this.aim=null),this.ride=S(this.ride,+!!n,1-Math.exp(-6*e)),this.horse.root.visible=n,this.man.root.position.y=n?.62:0,this.stand.rotation.y=this.yaw,n&&this.horse.pose(0,0,0,e);let i=this.act===`cheer`?1.2:this.act===`block`?.9:.6;this.man.pose({act:this.actT<i?this.act:this.mode===`weapon`?`show`:`stand`,t:this.actT,dur:i,speed:0,step:0,mounted:n,guard:!1,big:!1},e),Math.random()<e*40&&this.fx.fire([-4.6,-1.55,1.55,4.6][Math.floor(Math.random()*4)],2.85,-3.7,.4),this.flag.uniforms.t.value=this.time;let a=this.renderer.domElement,o=a.clientWidth,s=a.clientHeight,c=this.mode===`helmet`?.62:this.mode===`army`?1.15:1,l=Math.max(.3,(1-t)*(o/s)),u=Math.max(5.2,4.4/l)*S(c,1.62,this.ride);this.camera.aspect=o/s,this.camera.setViewOffset(o,s,o*t/2,0,o,s),this.camera.position.set(0,S(this.mode===`helmet`?1.95:1.55,2.2,this.ride),u),this.camera.lookAt(0,S(this.mode===`helmet`?1.75:1.2,1.45,this.ride),0),this.camera.updateProjectionMatrix(),this.fx.tick(e,a.height*.5/Math.tan(this.camera.fov*Math.PI/360)),this.renderer.render(this.scene,this.camera)}seen=``;aim=null;picture(e){let t=this.pictures.get(e.id);if(t)return t;let n=et({},[],e),r=e.slot===`horse`||e.slot===`barding`,i=r?t6(n.horse):b6(n.look),a=tb[e.slot],o=a?function(e,t){let n=new ou,r=e.attributes.skinIndex,i=e.index,a=[];for(let t of[`position`,`normal`,`color`,`mr`])n.setAttribute(t,e.attributes[t].clone());for(let e=0;e<i.count;e+=3)t.includes(r.getX(i.getX(e)))&&a.push(i.getX(e),i.getX(e+1),i.getX(e+2));return n.setIndex(a),n}(i,a):i.clone(),s=new ld(o,i6()),c=new ec,l=new ec,[u,d]=e.slot===`weapon`?[Math.PI/2,.72]:e.slot===`cape`?[Math.PI+.45,0]:r?[1.05,0]:[.42,0];c.rotation.y=u,l.rotation.z=d,c.add(s),l.add(c),this.photo.add(l),l.updateMatrixWorld(!0);let f=function(e,t){let n=new wc,r=new V,i=e.attributes.position,a=e.index;for(let e=0;e<a.count;e++)n.expandByPoint(r.fromBufferAttribute(i,a.getX(e)).applyMatrix4(t));return n}(o,s.matrixWorld),p=f.getCenter(new V),m=f.getSize(new V),h=Math.max(m.x,m.y)*.54;Object.assign(this.lens,{left:-h,right:h,top:h,bottom:-h}),this.lens.position.set(p.x,p.y,20),this.lens.lookAt(p.x,p.y,0),this.lens.updateProjectionMatrix();let g=this.renderer,_=g.getSize(new B),v=g.getPixelRatio();g.setPixelRatio(1),g.setSize(144,144,!1),this.photo.background=new U(6965808),g.render(this.photo,this.lens);let y=document.createElement(`canvas`);return y.width=y.height=144,y.getContext(`2d`).drawImage(g.domElement,0,0),t=y.toDataURL(`image/png`),g.setPixelRatio(v),g.setSize(_.x,_.y),l.removeFromParent(),o.dispose(),s.material.dispose(),this.pictures.set(e.id,t),t}},tb={weapon:[X.weapon],helmet:[X.head],armor:[X.torso,X.armL,X.armR,X.hips],shield:[X.shield],cape:[X.cape,X.cape2,X.torso,X.head,X.armL,X.armR]},nb={Bandits:{tunic:6056762,trim:0x9a7a4a,armor:`leather`,armorColor:8014374,helmet:`hood`,helmetColor:4608815,weapon:`spatha`,shield:`none`,beard:2759184,crest:4608815},Gauls:{tunic:3107418,trim:0xd0a040,armor:`none`,helmet:`none`,hair:0xb8662a,beard:0xb8662a,weapon:`spatha`,shield:`wood`,shieldColor:3832410,helmetColor:0xb8903a},Carthage:{tunic:0xf0e8d8,trim:0xe0ac3c,armor:`chain`,armorColor:0xb0a890,helmet:`cone`,helmetColor:0xd8a83a,skin:0xb07a4a,shield:`round`,shieldColor:6957706,weapon:`scimitar`,hair:1576972,beard:1576972},Egypt:{tunic:0xf4ecd8,trim:0xf0c040,armor:`none`,helmet:`nemes`,helmetColor:2381480,skin:0x9a6238,shield:`round`,shieldColor:3116954,weapon:`khopesh`,hair:1051658},Sparta:{tunic:1916815,trim:0xe0ac3c,armor:`muscle`,armorColor:0xc98a3a,helmet:`corinth`,helmetColor:0xc98a3a,crest:1916815,shield:`hoplon`,shieldColor:1916815,weapon:`gladius`,cape:1916815},Vikings:{tunic:4872810,trim:0xb0b8c0,armor:`fur`,armorColor:7166536,helmet:`horned`,helmetColor:0x9aa4ae,hair:0xd8b060,beard:0xd8a850,shield:`wood`,shieldColor:8006176,weapon:`axe`,skin:0xf0c4a0},Persia:{tunic:6955848,trim:0xf0c040,armor:`scales`,armorColor:0xc9a040,helmet:`turban`,helmetColor:0xe8d8b0,crest:0xffffff,skin:0xb8804e,shield:`round`,shieldColor:6955848,weapon:`scimitar`,beard:1314314,hair:1314314},Dark:{tunic:2365994,trim:0xc9402a,armor:`plate`,armorColor:3814466,helmet:`skull`,helmetColor:0xb8b0a4,shield:`spiked`,shieldColor:2760752,weapon:`spatha`,skin:0xa8a098,cape:4853780,capeKind:`rags`}},rb=new Map;function ib(e,t,n){let r=n%3,i=`${e}|${t}|${r}`,a=rb.get(i);if(a)return a;let o=nb[e]??nb.Bandits,s=e===`Dark`,c={...o};return t===`sword`&&r===1&&e!==`Dark`&&(c.beard=-1),t===`sword`&&r===2&&(e===`Bandits`||e===`Vikings`)&&(c.helmet=`none`,c.hair=5910552),t===`sword`&&e!==`Bandits`&&(c.wide=.98),t===`spear`&&(c.weapon=e===`Egypt`?`trident`:`spear`,e===`Bandits`&&(c.helmet=`cone`,c.helmetColor=9276032),e===`Gauls`&&(c.helmet=`horned`,c.helmetColor=0xb8903a)),t===`bow`&&(c.weapon=`bow`,c.shield=`none`,c.armor=e===`Bandits`?`leather`:`robe`,c.helmet=e===`Bandits`?`hood`:e===`Egypt`?`none`:o.helmet,c.beard=-1,c.wide=.94,s&&(c.helmet=`hood`),s&&(c.helmetColor=3806232)),t===`shield`&&(c.shield=`tower`,c.wide=1.06,o.armor===`none`&&(c.armor=`scales`,c.armorColor=o.trim),e===`Bandits`&&(c.shieldColor=6965802,c.helmet=`cone`)),t===`brute`&&(c.wide=1.34,c.weapon=s?`bigaxe`:e===`Bandits`?`club`:e===`Egypt`||e===`Carthage`?`hammer`:`bigaxe`,c.weaponColor=c.weapon===`club`?7029798:0xc9d0d8,c.shield=`none`,c.beard=c.beard===-1||c.beard===void 0?2759184:c.beard,e===`Bandits`&&(c.helmet=`wolf`,c.helmetColor=5917244,c.armor=`fur`,c.armorColor=5914672)),t===`horseman`&&(c.weapon=e===`Persia`||e===`Carthage`?`scimitar`:`spatha`,c.shield=`round`,c.capeKind=`plain`,c.cape=o.tunic),rb.set(i,a=Ce(c)),a}var ab={Carthage:[6957706,0xe0ac3c,!1],Persia:[9051978,0xf0c040,!1],Dark:[2759210,0xc9402a,!0]},ob=Ce({}),sb=Ce({armor:`leather`,armorColor:8014374,helmet:`legion`,crest:-1,weapon:`bow`,shield:`none`,wide:.95}),cb=Ce({armor:`chain`,shield:`round`,capeKind:`plain`,weapon:`spatha`,crest:0xf4f0e6}),lb={coat:8014378,mane:1970698,cloth:0xa8231c,trim:0xe0ac3c,armor:`saddle`,extra:`none`},ub=e=>Ce({armor:`robe`,tunic:8000816,trim:0xf2c14a,helmet:`crown`,capeKind:`fur`,cape:9048096,weapon:`spatha`,shield:`none`,hair:[6965802,0x9a8a7a,0xe8e8e8][e],beard:[6965802,0x9a8a7a,0xf4f4f4][e]}),db={grix:Ce({tunic:6958880,trim:0xd9a441,armor:`fur`,armorColor:4863012,helmet:`wolf`,helmetColor:6971994,beard:1708042,weapon:`bigaxe`,shield:`none`,capeKind:`rags`,cape:3811872,wide:1.18}),grix2:Ce({tunic:8003352,trim:0xe0ac3c,armor:`plate`,armorColor:5917248,helmet:`wolf`,helmetColor:3813936,beard:1708042,weapon:`bigaxe`,weaponColor:0xe0c070,shield:`none`,capeKind:`rags`,cape:5904916,wide:1.22}),vercan:Ce({tunic:3107418,trim:0xe0b040,armor:`fur`,armorColor:9067056,helmet:`horned`,helmetColor:0xd8a83a,hair:0xb8662a,beard:0xc06a28,weapon:`bigaxe`,shield:`none`,capeKind:`plain`,cape:3107418,wide:1.2}),hanno:Ce({tunic:6957706,trim:0xf0c040,armor:`scales`,armorColor:0xe0b040,helmet:`cone`,helmetColor:0xf0c040,skin:0xb07a4a,beard:1576972,weapon:`spear`,shield:`round`,shieldColor:6957706,capeKind:`plain`,cape:6957706}),khefru:Ce({tunic:0xf4ecd8,trim:0xf0c040,armor:`scales`,armorColor:0xf0c040,helmet:`nemes`,helmetColor:2052016,skin:0x9a6238,weapon:`staff`,weaponColor:5300479,shield:`none`,capeKind:`plain`,cape:3116954}),rider:Ce({tunic:1578010,trim:0xc9402a,armor:`plate`,armorColor:2499116,helmet:`corinth`,helmetColor:2762288,crest:0xb02018,skin:5917264,weapon:`spatha`,weaponColor:0x9a8aa8,shield:`spiked`,shieldColor:1709084,capeKind:`rags`,cape:5901328}),leonax:Ce({tunic:1916815,trim:0xf0c040,armor:`muscle`,armorColor:0xe0a83a,helmet:`corinth`,helmetColor:0xe0a83a,crest:0xd8302a,weapon:`spear`,shield:`hoplon`,shieldColor:0xb02018,capeKind:`plain`,cape:0xb02018,wide:1.12}),ragnar:Ce({tunic:3824250,trim:0xc0e0ff,armor:`fur`,armorColor:0xd8e4f0,helmet:`horned`,helmetColor:9423088,hair:0xe8f4ff,beard:0xe8f4ff,skin:0x9ac4e0,weapon:`ice`,weaponColor:0x9fe0ff,shield:`none`,capeKind:`fur`,cape:4881064,wide:1.25}),daraxes:Ce({tunic:9051992,trim:0xf0c040,armor:`scales`,armorColor:0xf0c040,helmet:`turban`,helmetColor:0xf4ecd8,crest:0xffffff,skin:0xb8804e,beard:1314314,weapon:`scimitar`,shield:`sun`,shieldColor:9051992,capeKind:`plain`,cape:9051992}),malachar:Ce({tunic:1839646,trim:0xff5a2a,armor:`plate`,armorColor:2893364,helmet:`dragon`,helmetColor:3813440,crest:0xff5a2a,skin:6969960,weapon:`flame`,shield:`none`,capeKind:`rags`,cape:7999508,wide:1.2})},fb={rider:{coat:1315350,mane:2755596,cloth:2756632,trim:0xc9402a,armor:`dark`,extra:`flame`},daraxes:{coat:0xf2ece0,mane:0xd8b040,cloth:6953544,trim:0xf0c040,armor:`gold`,extra:`none`}},pb={Carthage:6957706},mb={Gauls:`stone`},hb=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},gb=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return S(S(hb(n,r),hb(n+1,r),o),S(hb(n,r+1),hb(n+1,r+1),o),s)},_b=(e,t)=>gb(e,t)*.55+gb(e*2.1,t*2.1)*.3+gb(e*4.3,t*4.3)*.15,vb=(e,t=1)=>`rgba(${e>>16&255},${e>>8&255},${e&255},${t})`;function yb(e,t,n){let r=e.bound,i=Math.hypot(Math.max(0,Math.abs(t)-r.x-1),Math.max(0,n-r.z1-1,r.z0-1-n));if(i<=0)return 0;let a=x(i/60,0,1);return a*a*(3-2*a)*(8+26*_b(t*.018+9,n*.018))+Math.min(i,8)*.12*gb(t*.2,n*.2)}var bb=e=>Math.sin(e*.06)*5*x((-e-8)/30,0,1);function xb(e,t){let n=new o3;return n.add(g3(1),e,[0,t?.03:.3,0],[0,0,0],t?[.35,.12,.3]:[1.1,.85,.95]),n.add(g3(2),new U(e).multiplyScalar(.88).getHex(),[t?.6:1.1,t?.02:.05,.3],[0,1,0],t?[.2,.09,.2]:[.6,.5,.55]),n.build(!0)}function Sb(e){let t=new o3,[n,r]=e.grass;for(let e=0;e<5;e++)t.add(g3(e),e%2?n:new U(n).lerp(new U(r),.4).getHex(),[Math.cos(e*1.4)*.38,.22+e%2*.16,Math.sin(e*1.4)*.38],[0,e,0],[.44,.36,.44]);for(let e=0;e<7;e++)t.add(G(6,5),[0xffffff,0xf06060,0xffd24a][e%3],[Math.cos(e*2.2)*.55,.48+e%3*.08,Math.sin(e*2.2)*.55],[0,0,0],.05,{glow:.1});return t.build(!0)}function Cb(e,t){let n=new o3,r=6242857,i=(e,t,n)=>new U(e).lerp(new U(t),n).getHex(),a=t.stars?.7:1,o=e=>new U(e).multiplyScalar(a).getHex();switch(e){case`pine`:case`snowpine`:n.add(q(.6,7),r,[0,1.5,0],[0,0,0],[.32,3.4,.32]);for(let t=0;t<5;t++)n.add(J(9),o(i(2379820,4160058,t/5)),[0,2.9+t*1.45,0],[.05*(t%2?1:-1),t,0],[2.5-t*.44,2.7,2.5-t*.44]),e===`snowpine`&&n.add(J(9),0xf5faff,[0,3.35+t*1.45,0],[.05*(t%2?1:-1),t,0],[2.05-t*.38,2,2.05-t*.38],{rough:.6});break;case`oak`:case`olive`:{let t=e===`olive`,a=t?.72:1;n.add(q(.55,7),r,[0,1.6*a,0],[.05,0,.08],[.42*a,3.6*a,.42*a]);for(let e=0;e<8;e++){let r=e*2.4,s=e?1.5*a:0;n.add(g3(e%5),o(i(t?7176010:3828520,t?0x9aa872:8367685,e%4/4)),[Math.cos(r)*s,(4.1+e%3*.75)*a,Math.sin(r)*s],[0,e,0],[1.65*a,1.35*a,1.65*a])}break}case`cypress`:n.add(q(.7,7),r,[0,.7,0],[0,0,0],[.24,1.6,.24]);for(let e=0;e<4;e++)n.add(g3(e),o(i(2575660,4156730,e/4)),[0,2.4+e*1.7,0],[0,e,0],[1.05-e*.17,1.9,1.05-e*.17]);break;case`poplar`:n.add(q(.7,7),9273968,[0,1.5,0],[0,0,0],[.26,3.4,.26]);for(let e=0;e<5;e++)n.add(g3(e),o(i(t.style===`steppe`?0xb8862e:5668660,t.style===`steppe`?0xe0b048:9416782,e/5)),[Math.sin(e)*.2,3.4+e*1.3,0],[0,e,0],[1.4-e*.18,1.5,1.4-e*.18]);break;case`palm`:for(let e=0;e<7;e++)n.add(q(.85,8),e%2?9071170:7821615,[Math.sin(e*.16)*e*.09,.45+e*.9,0],[0,0,-.1-e*.02],[.27-e*.012,.95,.27-e*.012]);for(let e=0;e<9;e++){let t=e/9*6.283,r=Math.cos(t),i=Math.sin(t);for(let a=0;a<4;a++)n.add(G(6,4),o(a%2?5212725:6265916),[.55+r*(.5+a*.72),7.05-a*a*.17+e%2*.15,i*(.5+a*.72)],[0,-t,-.1-a*.28],[.56,.045,.3-a*.045])}for(let e=0;e<4;e++)n.add(G(7,6),8014370,[.5+Math.cos(e*1.6)*.22,6.5,Math.sin(e*1.6)*.22],[0,0,0],.15);break;case`dead`:n.add(q(.5,6),5917248,[0,1.8,0],[.06,0,.05],[.3,3.8,.3]);for(let e=0;e<7;e++){let t=e*2.1;n.add(J(5),5917248,[Math.cos(t)*.75,2.6+e*.33,Math.sin(t)*.75],[Math.sin(t)*.95,0,-Math.cos(t)*.95],[.1,2-e*.14,.1])}}return n.build(!0)}var wb={forest:{top:4163279,low:0xd4e8e2,sun:0xfff0cf,sunPower:3.1,sunAt:[-.5,.75,-.45],sky:0xbfe0ff,soil:6978108,hemi:1.15,fog:0xc4dcd4,near:60,far:210,ground:[6261306,7839814,5010224],path:0xa98a5c,grass:[5210672,0x9ac255],hill:4944950,rock:9210496,trees:[`pine`,`oak`,`pine`],weather:`leaf`,style:`wood`,stars:!1,cloud:.55},coast:{top:2850774,low:0xf6e7c4,sun:0xfff1d0,sunPower:3.4,sunAt:[.55,.7,-.4],sky:0xcde9ff,soil:0xb59a62,hemi:1.1,fog:0xf0e2c0,near:65,far:220,ground:[0xd2b377,0xdfc68e,0xb9a062],path:0xe6d3a4,grass:[9083464,0xc3c070],hill:12625e3,rock:0xb59a72,trees:[`palm`,`olive`],weather:`none`,style:`sand`,stars:!1,cloud:.35},desert:{top:3833033,low:0xffdca0,sun:0xffe2ab,sunPower:3.7,sunAt:[.6,.55,-.35],sky:0xffe9c4,soil:0xc99a55,hemi:1,fog:0xf7d49a,near:55,far:210,ground:[0xe0b36a,0xecc683,0xcf9d55],path:0xf3d9a0,grass:null,hill:0xdba95f,rock:0xc08a50,trees:[`palm`],weather:`sand`,style:`sand`,stars:!1,cloud:.12},marble:{top:3111128,low:0xe4f0f8,sun:0xfff6e2,sunPower:3.4,sunAt:[-.6,.7,-.35],sky:0xd2eaff,soil:9411174,hemi:1.2,fog:0xd5e6f0,near:65,far:230,ground:[9412440,0xa9b26c,8030796],path:0xded3bc,grass:[8229696,0xc7c878],hill:9345634,rock:0xd2cec4,trees:[`cypress`,`olive`],weather:`none`,style:`marble`,stars:!1,cloud:.5},snow:{top:5932728,low:0xe8f0f8,sun:0xfff2e2,sunPower:2.6,sunAt:[.6,.45,-.5],sky:0xdcebff,soil:0xa4b4c8,hemi:1.35,fog:0xdbe6f0,near:45,far:180,ground:[0xe6eef6,0xf6faff,0xcbd8e6],path:0xb8b2aa,grass:null,hill:0xe2ebf5,rock:8226964,trees:[`snowpine`,`snowpine`,`dead`],weather:`snow`,style:`snow`,stars:!1,cloud:.75},steppe:{top:3494031,low:0xffb066,sun:0xffb46a,sunPower:3.5,sunAt:[.75,.3,.35],sky:0xffcf9e,soil:9071162,hemi:.95,fog:0xf2a868,near:55,far:220,ground:[0xb99445,0xcfae5c,0x9c7a38],path:0xc9a878,grass:[0xb08a30,0xf0cf70],hill:0xa88040,rock:0x9a7a5a,trees:[`dead`,`poplar`],weather:`fly`,style:`steppe`,stars:!1,cloud:.6},rome:{top:3111632,low:0xffe6c0,sun:0xffecc8,sunPower:3.3,sunAt:[-.65,.6,.3],sky:0xcfe6ff,soil:9080912,hemi:1.15,fog:0xf0dfc0,near:65,far:220,ground:[8231490,0x98b056,6850104],path:0xd3bd92,grass:[7311924,0xc2ca64],hill:8361030,rock:0xb0a48c,trees:[`cypress`,`olive`,`poplar`],weather:`fly`,style:`rome`,stars:!1,cloud:.45},night:{top:462122,low:2902656,sun:0x9fc0ff,sunPower:1.9,sunAt:[-.5,.7,.3],sky:8825072,soil:3688042,hemi:1.75,fog:1913184,near:40,far:170,ground:[4151874,5073484,3361082],path:8024927,grass:[3429948,6261344],hill:2900536,rock:5857392,trees:[`cypress`,`olive`,`poplar`],weather:`fly`,style:`rome`,stars:!0,cloud:.3},dark:{top:1838628,low:0xc84c20,sun:0xffb27a,sunPower:3.3,sunAt:[.35,.6,-.6],sky:0xd89a98,soil:5913144,hemi:1.7,fog:8008226,near:45,far:180,ground:[4864564,5916220,3746858],path:8021338,grass:null,hill:3811880,rock:4997704,trees:[`dead`],weather:`ember`,style:`dark`,stars:!0,cloud:.8}},Tb={metal:.95,rough:.25},Eb={metal:.75,rough:.4},e8=(e,t=!1)=>{let n=new ld(e.build(!0),i6(t?{map:u6()}:{}));return n.castShadow=n.receiveShadow=!0,n},t8=(e,t,n,r,i)=>{e.add(p3(.13),6176804,[t,n,r],[0,Math.PI/2,0],[i,i,i*1.3]),e.add(m3(10),3816e3,[t,n,r],[0,0,Math.PI/2],[i*.22,.32,i*.22],Eb);for(let a=0;a<4;a++)e.add(K(),8016432,[t,n,r],[a*Math.PI/4,0,0],[.09,i*1.9,.11])},n8=e=>{let t=new o3;if(e===`coin`)t.add(m3(16),0xffc93a,[0,0,0],[Math.PI/2,0,0],[.24,.06,.24],{...Tb,glow:.35}),t.add(p3(.12),0xffe08a,[0,0,0],[0,0,0],[.22,.22,.5],{...Tb,glow:.35}),t.add(K(),0xfff0b0,[0,0,0],[0,0,Math.PI/4],[.14,.14,.09],{...Tb,glow:.4});else if(e===`gem`)t.add(h3(),0xff2a55,[0,0,0],[0,0,0],[.26,.36,.26],{metal:.3,rough:.05,glow:.9});else{t.add(G(12,8),0xd08a3c,[0,0,0],[0,0,0],[.36,.22,.24],{rough:.8,glow:.15});for(let e=-1;e<=1;e++)t.add(K(),0xf6dca0,[e*.16,.19,0],[0,.4,0],[.05,.05,.28],{glow:.2})}return t.build(!0)},r8=e=>{let t=new o3;if(e===`boulder`)return t.add(G(10,8),7828076,[0,0,0],[0,0,0],.6),t.build(!0);let n=e===`arrow`?1:e===`pilum`?1.6:2.2,r=e===`arrow`?.022:.034;t.add(q(1,6),e===`arrow`?0xc9a06a:8016432,[0,0,0],[Math.PI/2,0,0],[r,n,r]),t.add(J(6),0xdfe6ec,[0,0,n/2+.1],[Math.PI/2,0,0],[r*2.6,.3,r*2.6],Eb);for(let r=0;r<3;r++)t.add(K(),e===`arrow`?0xffffff:0xd9322a,[0,0,-n/2+.12],[0,0,r*Math.PI/3],[.17,.012,.24]);return t.build(!0)},i8={none:0xe8f4ff,fire:0xff8a20,ice:7395583,lightning:0xb0a0ff},a8=new U(5230698),o8=new U(0xf0432f),s8=class{renderer;camera=new o_(58,1,.1,900);yaw=0;pitch=.3;zoom=1;shakeOn=!0;scene=new lc;sun=new p_;hemi=new xg;env=null;world=null;air=wb.forest;actors=new Map;freeHorse=null;horseStep=0;castle=null;scenery=null;fx=new p6;dress;loot;shots;bars;barData;things=new ec;chests=[];pots=[];ram=null;ballistas=[];beacon;shake=0;time=0;look=new V;eye=new V;fresh=!0;slow=0;ratio=1;tier;kingAge=0;constructor(e,t,n=1){this.dress=t,this.tier=n,this.renderer=new T4({antialias:!0,powerPreference:`high-performance`}),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.ratio=Math.min(devicePixelRatio,n>0?1.75:1),e.append(this.renderer.domElement),this.sun.castShadow=!0;let r=this.sun.shadow;r.mapSize.set(n>0?2048:1024,n>0?2048:1024),r.bias=-6e-4,r.normalBias=.035,Object.assign(r.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:140});let i=(e,t)=>{let n=new cf(e,i6(),t);return n.count=0,n.frustumCulled=!1,n.castShadow=!0,n};this.loot={coin:i(n8(`coin`),260),gem:i(n8(`gem`),60),bread:i(n8(`bread`),40)},this.shots={arrow:i(r8(`arrow`),200),pilum:i(r8(`pilum`),40),bolt:i(r8(`bolt`),30),boulder:i(r8(`boulder`),12)},this.barData=new Ed(new Float32Array(480),4);let a=new uh(1,1);a.setAttribute(`d`,this.barData),this.bars=new cf(a,new xh({transparent:!0,depthTest:!1,vertexShader:`attribute vec4 d; varying vec2 q; varying vec4 v; void main(){ q=uv; v=d; vec4 p=viewMatrix*vec4(instanceMatrix[3].xyz,1.); p.xy+=position.xy*vec2(instanceMatrix[0].x,.13); gl_Position=projectionMatrix*p; }`,fragmentShader:`varying vec2 q; varying vec4 v; void main(){ vec2 e=vec2(.03,.18); float b=step(q.x,e.x)+step(1.-e.x,q.x)+step(q.y,e.y)+step(1.-e.y,q.y); vec3 c=q.x<v.a?v.rgb*(.8+.5*q.y):vec3(.1); gl_FragColor=vec4(b>0.?vec3(.05):c,.88);
#include <colorspace_fragment>
}`}),120),this.bars.count=0,this.bars.frustumCulled=!1,this.bars.renderOrder=9;let o=new np(1,1,1,20,1,!0);o.translate(0,.5,0),this.beacon=new ld(o,new xh({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 q; uniform float t; void main(){ float a=pow(1.-q.y,2.2)*(.42+.22*sin(q.y*26.-t*6.)); gl_FragColor=vec4(1.,.78,.25,a); }`})),this.beacon.renderOrder=2,this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){let e=this.renderer.domElement.parentElement,t=e.clientWidth||innerWidth,n=e.clientHeight||innerHeight;this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,n),this.camera.aspect=t/n,this.camera.fov=t>n?56:74,this.camera.updateProjectionMatrix()}load(e,t){this.dress=t,this.kingAge=e.m.king,this.slashColor=i8[e.stats.power??`none`];for(let e of this.actors.values())e.man?.dispose(),e.steed?.dispose(),e.elephant?.dispose();this.actors.clear(),this.freeHorse?.dispose(),this.scene.traverse(e=>{(e.isMesh||e.isPoints)&&!Object.values(this.loot).includes(e)&&!Object.values(this.shots).includes(e)&&e!==this.bars&&e!==this.beacon&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>{let t=e.map;t&&t.image&&t.image.width>900&&t.dispose(),e.dispose()}))}),this.world=e;let n=this.air=wb[e.m.theme];this.scene=new lc,this.scene.fog=new cc(n.fog,n.near,n.far),this.scene.background=new U(n.fog),this.sun.color.set(n.sun),this.sun.intensity=n.sunPower,this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.soil),this.hemi.intensity=n.hemi,this.scene.add(this.sun,this.sun.target,this.hemi),this.scenery=function(e,t,n){let r=new ec,i=new D(11+e.m.name.length*7),a=[],o=(e.bound.z0+e.bound.z1)/2,s=new V(...t.sunAt).normalize(),c=new xh({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new U(t.top)},low:{value:new U(t.low)},sun:{value:s},sunC:{value:new U(t.sun)},t:{value:0},cloud:{value:t.cloud},stars:{value:+!!t.stars}},vertexShader:`varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 d; uniform vec3 top, low, sun, sunC; uniform float t, cloud, stars;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fb(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*n(p); p=p*2.07+3.1; a*=.5; } return v; }
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.0); vec3 c=mix(low, top, pow(clamp(y*1.7,0.,1.),.62));
        float s=max(dot(v,sun),0.); c+=sunC*(pow(s,900.)*4.+pow(s,24.)*.32+pow(s,5.)*.12);
        if(stars>.5){ vec2 q=v.xz/(v.y+.35)*46.; float r=h(floor(q)); float tw=.6+.4*sin(t*2.+r*60.); c+=step(.975,r)*smoothstep(.45,.0,length(fract(q)-.5))*tw*smoothstep(.05,.3,y); }
        vec2 p=v.xz/(v.y+.16)*1.25+t*.006; float k=smoothstep(1.-cloud*.72, 1.12-cloud*.35, fb(p)+.28*fb(p*2.6+7.)); vec3 cl=mix(mix(low,vec3(1.),.65), sunC, .3+.3*s)*(stars>.5?.42:1.05); c=mix(c, cl, k*smoothstep(.015,.2,v.y)*.85);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),l=new ld(new fh(420,32,20),c);l.renderOrder=-10,l.frustumCulled=!1,r.add(l),a.push((e,t)=>{c.uniforms.t.value=e,l.position.set(t.x,0,t.z)});let u=n>0?2048:1024,d=u/360,f=a6(u,n=>{let r=e=>(e+180)*d,a=e=>(e-o+180)*d;n.fillStyle=vb(t.ground[0]),n.fillRect(0,0,u,u);for(let e=0;e<2600;e++){let e=i.range(-180,180),s=o+i.range(-180,180),c=i.range(2,9),l=_b(e*.05,s*.05),u=n.createRadialGradient(r(e),a(s),0,r(e),a(s),c*d),f=l>.5?t.ground[1]:t.ground[2];u.addColorStop(0,vb(f,.4)),u.addColorStop(1,vb(f,0)),n.fillStyle=u,n.fillRect(r(e-c),a(s-c),c*2*d,c*2*d)}let s=(e,t,i,o,s)=>{let c=n.createRadialGradient(r(e),a(t),0,r(e),a(t),i*d);c.addColorStop(0,vb(o,s)),c.addColorStop(.6,vb(o,s*.7)),c.addColorStop(1,vb(o,0)),n.fillStyle=c,n.fillRect(r(e-i),a(t-i),i*2*d,i*2*d)},c=e.m.rings[0].z0;for(let e=c-130;e<c+4;e+=.8)s(bb(e-c)+i.range(-.8,.8),e,i.range(2.6,4.4),t.path,.35),i.chance(.5)&&s(bb(e-c)+(i.chance(.5)?1.1:-1.1),e,.7,t.ground[2],.35);e.m.rings.forEach((e,o)=>{n.fillStyle=vb(t.path,.92),n.fillRect(r(-e.hw),a(e.z0),e.hw*2*d,(e.z1-e.z0)*d);for(let t=e.z0;t<e.z1;t+=1.5)for(let o=-e.hw+Math.round((t-e.z0)/1.5)%2*.75;o<e.hw;o+=1.5)n.fillStyle=vb(i.chance(.5)?0:0xffffff,i.range(.02,.11)),n.fillRect(r(o)+.6,a(t)+.6,1.5*d-1.2,1.5*d-1.2);for(let n=0;n<60;n++)s(i.range(-e.hw+3,e.hw-3),i.range(e.z0+3,e.z1-3),i.range(1,3.4),o%2?t.ground[2]:t.ground[0],.3);for(let[t,i,o,s]of[[-e.hw,e.z0,-e.hw+3,e.z0],[e.hw,e.z0,e.hw-3,e.z0]]){let s=n.createLinearGradient(r(t),0,r(o),0);s.addColorStop(0,`rgba(20,12,8,.5)`),s.addColorStop(1,`rgba(20,12,8,0)`),n.fillStyle=s,n.fillRect(Math.min(r(t),r(o)),a(i),3*d,(e.z1-e.z0)*d)}})});f.wrapS=f.wrapT=fn,f.anisotropy=8;let p=a6(256,(e,t)=>{let n=e.createImageData(t,t);for(let e=0;e<t*t;e++){let r=e%t,i=Math.floor(e/t),a=128+(hb(r,i)-.5)*70+(hb(Math.floor(r/4),Math.floor(i/4))-.5)*60+(hb(Math.floor(r/13),Math.floor(i/13))-.5)*36;n.data.set([a,a,a,255],e*4)}e.putImageData(n,0,0)});p.colorSpace=``;let m=new Ch({map:f,roughness:.96});m.onBeforeCompile=e=>{e.uniforms.grain={value:p},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D grain;`).replace(`#include <map_fragment>`,`#include <map_fragment>
float gr = texture2D(grain, vMapUv * 95.0).r * texture2D(grain, vMapUv * 23.0).r * 4.0; diffuseColor.rgb *= mix(1.0, gr, 0.42);`)};let h=new uh(360,360,120,120);h.rotateX(-Math.PI/2);let g=h.attributes.position,_=h.attributes.uv;for(let t=0;t<g.count;t++){let n=g.getX(t),r=g.getZ(t)+o;g.setY(t,yb(e,n,r)),g.setZ(t,r),_.setXY(t,(n+180)/360,1-(r-o+180)/360)}h.computeVertexNormals();let v=new ld(h,m);v.receiveShadow=!0,r.add(v);let y=new o3,b=new U(t.fog);for(let e=0;e<26;e++){let n=e/26*Math.PI*2+i.range(-.08,.08),r=i.range(185,245),a=i.range(36,88);y.add(g3(e%5),new U(t.hill).lerp(b,.62).getHex(),[Math.sin(n)*r,-6,o+Math.cos(n)*r],[0,i.range(0,6),0],[i.range(36,62),a,i.range(36,62)]),a>62&&t.style!==`sand`&&y.add(g3(e%5),0xf4f7fb,[Math.sin(n)*r,a*.5-6,o+Math.cos(n)*r],[0,0,0],[20,a*.36,20])}let x=new ld(y.build(!0),i6());x.material.fog=!1,r.add(x);let S={},C=(t,n,r,a)=>{(S[t]??=[]).push(new wo().compose(new V(n,yb(e,n,r)-.1,r),new to().setFromEuler(new ss(0,i.range(0,6.3),0)),new V(a,a*i.range(.85,1.2),a)))},w=t.style===`sand`||t.style===`dark`?90:n>0?230:140;for(let n=0;n<w*3&&(S.n?.length??0)<w;n++){let n=i.range(-125,125),r=i.range(e.bound.z0-60,e.bound.z1+70),a=e.bound;Math.abs(n)<a.x+2&&r>a.z0-2&&r<a.z1+2||Math.abs(n)<14&&r<a.z0||_b(n*.03+4,r*.03)<.36||(C(i.pick(t.trees),n,r,i.range(.85,1.5)),(S.n??=[]).push(new wo))}delete S.n;for(let t=0;t<70;t++)C(`rock`,(i.chance(.5)?1:-1)*i.range(e.bound.x,e.bound.x+45),i.range(e.bound.z0-20,e.bound.z1+20),i.range(.6,3.2));for(let n=0;n<90;n++){let r=i.range(-e.bound.x,e.bound.x),a=i.range(e.bound.z0,e.bound.z1);e.zone(r,a)||e.zone(r+3,a)||e.zone(r-3,a)||Math.abs(r-bb(a))<6||C(t.grass&&n%3?`bush`:`pebble`,r,a,i.range(.5,1))}for(let[e,n]of Object.entries(S)){let i=new cf(e===`rock`?xb(t.rock,0):e===`pebble`?xb(t.rock,1):e===`bush`?Sb(t):Cb(e,t),i6(),n.length);n.forEach((e,t)=>i.setMatrixAt(t,e)),i.castShadow=e!==`pebble`,i.receiveShadow=!0,r.add(i)}if(t.grass){let o=n>0?15e3:6500,s=new ou;s.setAttribute(`position`,new gl(new Float32Array([-.05,0,0,.05,0,0,.02,.62,.05,.05,0,.06,.13,0,0,.2,.42,.08,-.14,0,-.04,-.06,0,-.06,-.2,.5,-.05]),3));let c=new cf(s,new xh({side:2,fog:!0,uniforms:{...vh.clone(W.fog),t:{value:0},lo:{value:new U(t.grass[0])},hi:{value:new U(t.grass[1])},light:{value:t.stars?.55:1}},vertexShader:`varying float h; varying float r; uniform float t;
#include <fog_pars_vertex>
        void main(){ h=position.y/.62; vec4 p=instanceMatrix*vec4(position,1.); r=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*437.5); float s=sin(t*1.7+p.x*.35+p.z*.27)+.5*sin(t*3.9+p.x*1.3); p.x+=s*.11*h*h; p.z+=s*.06*h*h; vec4 mvPosition=viewMatrix*modelMatrix*p; gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`varying float h; varying float r; uniform vec3 lo, hi; uniform float light;
#include <common>
#include <fog_pars_fragment>
        void main(){ gl_FragColor=vec4(mix(lo*.75,hi,h*(.55+.45*r))*light,1.);
#include <colorspace_fragment>
#include <fog_fragment>
}`}),o),l=new wo,u=new to,d=new ss,f=new V,p=new V,m=0;for(let t=0;t<o*4&&m<o;t++){let t=i.range(-78,78),n=i.range(e.bound.z0-14,e.bound.z1+14),r=e.m.rings[0].z0;if(e.zone(t,n)||e.zone(t+1.5,n)||e.zone(t-1.5,n)||e.zone(t,n+1.6)||Math.abs(t-bb(n-r))<3.4+gb(t,n)*2&&n<r||_b(t*.07,n*.07)<.4)continue;let a=i.range(.6,1.35);l.compose(f.set(t,yb(e,t,n),n),u.setFromEuler(d.set(0,i.range(0,6.3),0)),p.set(a,a,a)),c.setMatrixAt(m++,l)}c.count=m,c.frustumCulled=!1,r.add(c),a.push(e=>{c.material.uniforms.t.value=e})}return{group:r,tick:(e,t)=>{for(let n of a)n(e,t)}}}(e,n,this.tier),this.scene.add(this.scenery.group),this.env?.dispose(),this.env=this.makeEnv(n),this.scene.environment=this.env.texture,this.scene.environmentIntensity=n.stars?.5:.7,this.castle=function(e,t,n,r){let i=r===void 0?o6[t]:{...o6[t],flag:r},a=new ec,o=new o3,s=new o3,c=new o3,l=new D(21),u=[],d=[],f=[],p=d6(i.flag,i.mark,t===`rome`);d.push(p);let m=new uh(1,1,10,5);m.translate(.5,0,0);let h=(e,t,n,r,o,s=0)=>{let l=new ld(m,p);l.position.set(e,t,n),l.scale.set(r,o,1),l.rotation.y=s,a.add(l),c.add(q(1,6),i.wood,[e,t-.6,n],[0,0,0],[.05,o+1.6,.05]),c.add(G(8,6),i.trim,[e,t+o/2+.25,n],[0,0,0],.11,{metal:.9,rough:.3})},g=(e,t,n)=>{c.add(J(6),4860952,[e,t-.3,n],[Math.PI,0,0],[.09,.6,.09]),c.add(G(6,5),0xffa030,[e,t+.05,n],[0,0,0],[.1,.16,.1],{glow:3}),u.push(new V(e,t+.1,n))},_=(e,t,n,r,a)=>{let o=Math.sin(a),s=Math.cos(a);c.add(K(),i.flag,[e,t,n],[0,a,0],[1.5,r,.05]),c.add(K(),i.trim,[e,t+r/2,n],[0,a,0],[1.8,.12,.12],{metal:.8,rough:.35}),c.add(K(),i.mark,[e+o*.035,t+.15,n+s*.035],[0,a,Math.PI/4],[.6,.6,.03]),c.add(K(),i.flag,[e+o*.05,t+.15,n+s*.05],[0,a,Math.PI/4],[.36,.36,.03]),c.add(J(4),i.flag,[e,t-r/2-.3,n],[Math.PI,Math.PI/4+a,0],[.95,.6,.06])},v=(e,n)=>{let r=e.x1-e.x0,a=e.z1-e.z0,u=r>a,d=u?r:a,f=(e.x0+e.x1)/2,p=(e.z0+e.z1)/2;if(i.logs){let e=Math.round(d/.62);for(let r=0;r<e;r++){let a=-d/2+(r+.5)*(d/e),o=P+.9+l.range(-.25,.35),m=new U(i.wall).multiplyScalar(l.range(.78,1.12)).getHex(),h=u?f+a:f+n*.75,g=u?p+n*.75:p+a;s.add(q(.94,7),m,[h,o/2,g],[0,r,0],[.36,o,.36]),s.add(J(7),i.trim,[h,o+.32,g],[0,r,0],[.34,.66,.34]),t===`snow`&&c.add(J(7),0xf6faff,[h,o+.4,g],[0,0,0],[.3,.56,.3])}s.add(K(),i.dark,[f,P-.12,p],[0,0,0],u?[d,.24,2.1]:[2.1,.24,d]),s.add(K(),i.dark,[f+(u?0:-n*.2),P*.5,p+(u?-n*.2:0)],[0,0,0],u?[d,P,1.3]:[1.3,P,d]);return}o.add(K(),i.wall,[f,P/2,p],[0,0,0],[r,P,a]),o.add(K(),i.dark,[f,.45,p],[0,0,0],[r+.35,.9,a+.35]),o.add(K(),i.dark,[f,P-.1,p],[0,0,0],[r+.3,.3,a+.3]);let m=Math.floor(d/1.9);for(let e=0;e<m;e++){let r=-d/2+(e+.5)*(d/m),a=u?f+r:f+n*.95,s=u?p+n*.95:p+r;o.add(K(),i.wall,[a,P+.55,s],[0,0,0],u?[1.1,1.1,.5]:[.5,1.1,1.1]),(t===`sand`||t===`steppe`)&&o.add(J(4),i.wall,[a,P+1.3,s],[0,Math.PI/4,0],[.6,.5,.6])}for(let e=1;e<d/11;e++){let t=-d/2+e*11,r=u?f+t:f+n*1.35,a=u?p+n*1.35:p+t;Math.abs(r)>9&&o.add(K(),i.dark,[r,P/2-.2,a],[0,0,0],u?[1.2,P-.4,.7]:[.7,P-.4,1.2])}},y=(e,n,r,a,l)=>{if(i.logs){for(let t=0;t<4;t++)s.add(q(.9,7),i.wall,[e+(t%2?r:-r)*.8,a/2,n+(t>1?r:-r)*.8],[0,0,0],[.32,a,.32]);s.add(K(),i.dark,[e,a*.3,n],[0,0,0],[r*1.7,a*.6,r*1.7]),s.add(K(),i.wall,[e,a*.66,n],[0,0,0],[r*2.3,.3,r*2.3]);for(let t of[1,-1])s.add(K(),i.trim,[e+t*r*1.1,a*.66+.6,n],[0,0,0],[.12,1,r*2.3]),s.add(K(),i.trim,[e,a*.66+.6,n+t*r*1.1],[0,0,0],[r*2.3,1,.12]);s.add(J(4),i.roof,[e,a+.9,n],[0,Math.PI/4,0],[r*2,2.2,r*2]),t===`snow`&&c.add(J(4),0xf6faff,[e,a+1.15,n],[0,Math.PI/4,0],[r*1.8,1.95,r*1.8]);return}let u=i.round?q(.92,18):K(),d=i.round?r:r*1.8;if(o.add(u,i.wall,[e,a/2,n],[0,0,0],[d,a,d]),o.add(u,i.dark,[e,.6,n],[0,0,0],[d*1.1,1.2,d*1.1]),o.add(i.round?q(1,18):K(),i.wall,[e,a+.35,n],[0,0,0],[d*1.12,.9,d*1.12]),o.add(i.round?q(1.12,18):K(),i.dark,[e,a-.3,n],[0,0,0],[d*1.02,.5,d*1.02]),l===`roof`&&i.round)c.add(J(18),i.roof,[e,a+2.6,n],[0,0,0],[d*1.32,3.8,d*1.32],{rough:.75}),c.add(G(8,6),i.trim,[e,a+4.6,n],[0,0,0],.2,{metal:.9,rough:.3});else for(let t=0;t<8;t++){let s=t/8*Math.PI*2,c=i.round?r*1.02:r*.92,l=i.round?Math.cos(s)*c:[1,1,1,0,-1,-1,-1,0][t]*c,u=i.round?Math.sin(s)*c:[-1,0,1,1,1,0,-1,-1][t]*c;o.add(K(),i.wall,[e+l,a+1.2,n+u],[0,i.round?-s:0,0],[.62,.95,.62])}for(let t=0;t<2;t++)for(let o of[0,Math.PI/2,Math.PI,-Math.PI/2])c.add(K(),1840402,[e+Math.sin(o)*(i.round?r*.97:r*.89),a*(.45+t*.25),n+Math.cos(o)*(i.round?r*.97:r*.89)],[0,o,0],[.24,.95,.12])},b=e.boxes.filter(e=>!e.low&&e.h===5.5);e.m.rings.forEach((e,t)=>{let r=b.slice(t*5,t*5+5),l=t>0?1.15:1;v(r[0],-1),v(r[1],-1),v(r[2],-1),v(r[3],1),v(r[4],1);for(let t of[1,-1])y(t*e.hw,e.z0,2.3*l,9*l,`roof`),y(t*e.hw,e.z1,2.3*l,8.4*l,`roof`),y(t*5.9,e.z0,1.75,8.6*l,`open`),h(t*5.9,11.4*l,e.z0,2.6,1.5,n?Math.PI:0),i.logs||_(t*10,3.5,e.z0-1.45,2.6,Math.PI),g(t*4.1,3.1,e.z0-1.9),g(t*4.1,3.1,e.z0+1.9);let u=i.logs?s:o;u.add(K(),i.dark,[0,P+.35,e.z0],[0,0,0],[9,1.5,2.6]),u.add(K(),i.wall,[0,P+1.3,e.z0],[0,0,0],[9.4,.5,3]);for(let t=-2;t<=2;t++)u.add(K(),i.wall,[t*1.7,P+1.95,e.z0-1.1],[0,0,0],[.9,.9,.5]);c.add(v3(`sign`,[[-1,.5],[1,.5],[.8,-.3],[0,-.8],[-.8,-.3]],.12),i.trim,[0,P+.55,e.z0-1.42],[0,0,0],.95,{metal:.85,rough:.35}),c.add(v3(`sign2`,[[-.7,.34],[.7,.34],[.55,-.2],[0,-.55],[-.55,-.2]],.14),i.flag,[0,P+.55,e.z0-1.46],[0,0,0],.95);let d=[1,-1].map(t=>{let n=new o3;for(let e=0;e<6;e++)n.add(K(),new U(i.wood).multiplyScalar(e%2?.86:1.06).getHex(),[-t*(.33+e*.655),2.45,0],[0,0,0],[.63,4.9,.32]);for(let e of[.7,2.45,4.2]){n.add(K(),3816e3,[-t*4/2,e,0],[0,0,0],[3.9,.32,.44],{metal:.7,rough:.45});for(let r=0;r<6;r++)n.add(G(6,5),6974066,[-t*(.33+r*.655),e,-.24],[0,0,0],.08,{metal:.8,rough:.35})}n.add(p3(.18),i.trim,[-t*3.5,2.3,-.32],[0,0,0],.24,{metal:.9,rough:.3});let r=new ld(n.build(!0),i6({map:u6()}));r.castShadow=r.receiveShadow=!0;let o=new ec;return o.position.set(t*4,0,e.z0),o.add(r),a.add(o),o});f.push({leaves:d,fall:0})});let x=e.m.rings[e.m.rings.length-1],S=x.z1-6,C=x.z1-12;if(i.logs){s.add(K(),i.wall,[0,2.6,S],[0,0,0],[20,5.2,12]);for(let e=0;e<=10;e++)e!==5&&s.add(q(.9,7),i.trim,[-10+e*2,2.8,C],[0,0,0],[.26,5.6,.26]);for(let e of[1,-1]){s.add(K(),i.roof,[0,7.6,S+e*3.3],[e*.72,0,0],[22,.4,9.4]),t===`snow`&&c.add(K(),0xf6faff,[0,7.9,S+e*3.3],[e*.72,0,0],[21.6,.3,9]);for(let t of[1,-1])s.add(K(),i.trim,[e*10.6,10.9,S+t*.9],[t*.72+Math.PI,0,0],[.4,.4,4])}for(let e of[1,-1])c.add(G(10,8),i.trim,[e*3,4.2,C-.25],[0,0,0],[.7,.7,.15])}else if(t===`marble`||t===`rome`){for(let e=0;e<3;e++)o.add(K(),i.wall,[0,.3+e*.5,S],[0,0,0],[21.5-e,.5,12.6-e*.2]);o.add(K(),i.dark,[0,4.8,S+1],[0,0,0],[17,7,9]);for(let e=0;e<7;e++){let t=-9+e*3;c.add(q(.86,14),0xf6f1e6,[t,4.8,C+.7],[0,0,0],[.62,6.8,.62],{rough:.55}),c.add(K(),0xf6f1e6,[t,8.25,C+.7],[0,0,0],[1.5,.4,1.5]),c.add(K(),0xf6f1e6,[t,1.55,C+.7],[0,0,0],[1.5,.35,1.5])}o.add(K(),i.wall,[0,8.95,S],[0,0,0],[21,1.1,12.6]),c.add(K(),i.trim,[0,8.95,C-.35],[0,0,0],[18,.35,.08],{metal:.9,rough:.3}),c.add(v3(`gable`,[[-10.8,0],[10.8,0],[0,3.6]],12.4,0),i.wall,[0,9.5,S],[0,0,0]);for(let e of[1,-1])c.add(K(),i.roof,[e*5.5,11.5,S],[0,0,-e*.322],[11.7,.35,13.2],{rough:.8});c.add(p3(.12),i.trim,[0,10.9,C-.3],[0,0,0],[1.1,1.1,1],{metal:.9,rough:.3})}else if(t===`sand`){for(let e=0;e<5;e++)o.add(K(),e%2?i.dark:i.wall,[0,1.3+e*2.5,S],[0,0,0],[20-e*3.4,2.6,12-e*1.9]);c.add(J(4),i.trim,[0,14.6,S],[0,Math.PI/4,0],[2.6,3,2.6],{metal:.9,rough:.3});for(let e of[1,-1])o.add(J(4),i.wall,[e*6,5,C-.6],[0,Math.PI/4,0],[.8,10,.8]),c.add(J(4),i.trim,[e*6,9.6,C-.6],[0,Math.PI/4,0],[.24,1.1,.24],{metal:.9,rough:.3})}else{o.add(K(),i.wall,[0,5,S],[0,0,0],[20,10,12]),o.add(K(),i.dark,[0,.8,S],[0,0,0],[20.6,1.6,12.6]),o.add(K(),i.wall,[0,12,S+1],[0,0,0],[10,6,8]);for(let e=0;e<9;e++)o.add(K(),i.wall,[-9.3+e*2.33,10.5,C+.3],[0,0,0],[1.2,1.1,.6]);for(let e of[1,-1])y(e*9.5,C+.6,1.9,13,`roof`),_(e*5.4,5.6,C-.1,4.6,Math.PI)}c.add(K(),2759186,[0,2.3,C-.05],[0,0,0],[3.4,4.6,.2]),i.logs||c.add(m3(20),2759186,[0,4.5,C-.05],[Math.PI/2,0,0],[1.7,.2,1.7]);for(let e of[1,-1])g(e*2.6,3.2,C-.5),c.add(K(),i.trim,[e*1.85,2.4,C-.12],[0,0,0],[.3,4.8,.3],{metal:.6,rough:.5});let w=(e,t)=>{for(let n of[1,-1])for(let r=e.z0+5;r<e.z1-4;r+=5.2){let a=n*(e.hw-2.9),o=l.int(4);if(!(t&&Math.abs(a)<13&&r>e.z1-16)){if(o===0)s.add(K(),i.wood,[a,.55,r],[0,.2,0],[1.1,1.1,1.1]),s.add(K(),i.dark,[a,1.5,r+.1],[0,.6,0],[.8,.8,.8]),s.add(K(),i.wood,[a+n*.2,.45,r+1.2],[0,0,0],[.9,.9,.9]);else if(o===1)for(let e=0;e<3;e++){let t=a+(e===1?.5:-.3)*n,i=r+e*.85;s.add(q(1,12),8014374,[t,.6,i],[0,0,0],[.42,1.2,.42]);for(let e of[.25,.95])c.add(p3(.08),4473930,[t,e,i],[Math.PI/2,0,0],[.43,.43,.5],{metal:.7,rough:.4})}else o===2&&i.logs?(c.add(J(7),0xcbb68a,[a-n*.2,1.7,r],[0,0,0],[2,3.4,2]),c.add(J(4),2759186,[a-n*1.55,.85,r],[0,0,0],[.5,1.7,.5])):o===3&&(c.add(q(1,14),0xd9b24e,[a,.6,r],[0,0,Math.PI/2],[.7,1.4,.7]),c.add(q(1,14),0xc49c3c,[a,.6,r+1.5],[Math.PI/2,0,.4],[.62,1.2,.62]))}}};e.m.rings.forEach((t,n)=>w(t,n===e.m.rings.length-1));for(let t of e.boxes)if(t.low){let e=Math.round((t.x1-t.x0)/.7),n=(t.z0+t.z1)/2;s.add(q(1,7),7029798,[(t.x0+t.x1)/2,.62,n],[0,0,Math.PI/2],[.13,t.x1-t.x0,.13]);for(let r=0;r<=e;r++){let i=t.x0+r/e*(t.x1-t.x0),a=r%2?1:-1;s.add(q(.85,6),9069112,[i,.6,n],[a*.75,0,0],[.09,1.9,.09]),s.add(J(6),0xd8b98a,[i,1.42,n+a*.76],[a*.75,0,0],[.085,.42,.085])}}for(let[e,t]of[[o,l6()],[s,u6()],[c,null]]){if(!e.parts.length)continue;let n=new ld(e.build(!0),i6(t?{map:t}:{}));n.castShadow=n.receiveShadow=!0,a.add(n)}let T=new ec,E=new o3;E.add(q(.8,10),9069112,[0,4,0],[0,0,0],[.12,8,.12]),E.add(G(10,8),0xe0ac3c,[0,8.1,0],[0,0,0],.22,{metal:.9,rough:.3}),E.add(m3(16),i.dark,[0,.12,0],[0,0,0],[1.1,.24,1.1]);let O=new ld(E.build(!0),i6());O.castShadow=!0,T.add(O);let k=d6(i.flag,i.mark,t===`rome`);d.push(k);let A=new ld(m,k);return A.scale.set(3.4,2.1,1),A.position.y=6.7,A.rotation.y=Math.PI,T.add(A),T.position.set(n?5:0,0,x.z1-17),n&&(T.position.z=x.z1-14),a.add(T),{group:a,gates:f,flames:u,flags:d,pole:T,cloth:A,tick:e=>{for(let t of d)t.uniforms.t.value=e}}}(e,e.m.type===`raid`?mb[e.m.empire]??n.style:`rome`,e.m.type!==`raid`,e.m.type===`raid`?pb[e.m.empire]:void 0),this.scene.add(this.castle.group),this.fx=new p6,this.things=new ec,this.scene.add(this.fx.group,this.things,...Object.values(this.loot),...Object.values(this.shots),this.bars,this.beacon),this.chests=e.chests.map(e=>{let t=function(){let e=new ec,t=new o3,n=new o3;t.add(K(),9062946,[0,.36,0],[0,0,0],[1.25,.72,.82]),t.add(K(),0xffc83a,[0,.7,0],[0,0,0],[1.08,.08,.66],{...Tb,glow:.6});for(let e of[-.5,0,.5])t.add(K(),0xe0ac3c,[e,.36,0],[0,0,0],[.12,.76,.87],Tb);n.add(q(1,16),0x9a5628,[0,0,.41],[0,0,Math.PI/2],[.42,1.25,.42]);for(let e of[-.5,0,.5])n.add(q(1,16),0xe0ac3c,[e,0,.41],[0,0,Math.PI/2],[.45,.12,.45],Tb);n.add(K(),0xffd75a,[0,-.02,.86],[0,0,0],[.26,.3,.1],{...Tb,glow:.3});let r=new ec;return r.add(e8(n)),r.position.set(0,.72,-.41),e.add(e8(t),r),{group:e,lid:r}}();return t.group.position.set(e.x,0,e.z),t.group.rotation.y=e.x>0?-Math.PI/2:Math.PI/2,this.things.add(t.group),t}),this.pots=e.pots.map(e=>{let t=function(){let e=new o3;e.add(G(14,10),0xc0451f,[0,.62,0],[0,0,0],[.46,.6,.46],{rough:.6}),e.add(q(.8,12),0xa53a1a,[0,1.2,0],[0,0,0],[.24,.32,.24]),e.add(p3(.2),2759186,[0,.74,0],[Math.PI/2,0,0],[.45,.45,.6]),e.add(G(8,6),0xff9a20,[0,1.36,0],[0,0,0],[.16,.2,.16],{glow:3});for(let t of[1,-1])e.add(p3(.16),0xa53a1a,[.38*t,1,0],[0,0,0],[.16,.22,.2]);return e8(e)}();return t.position.set(e.x,0,e.z),this.things.add(t),t}),this.ram=e.ram?function(){let e=new o3,t=new o3;for(let t of[1,-1])for(let n of[-1.7,1.7])e.add(q(.9,8),7029798,[t*1.1,1.7,n],[0,0,t*.2],[.15,3.4,.15]),t8(e,t*1.45,.6,n,.6);for(let t of[1,-1])e.add(K(),8016432,[t*1.15,.8,0],[0,0,0],[.2,.25,4.6]),e.add(K(),0x9a2a20,[t*.85,3.35,0],[0,0,-t*.72],[2.2,.14,5]);e.add(K(),0xe0ac3c,[0,4.05,0],[0,0,0],[.24,.2,5.1],Tb),t.add(q(.95,12),6176804,[0,0,0],[Math.PI/2,0,0],[.36,5.6,.36]),t.add(G(12,9),9276050,[0,.03,2.95],[0,0,0],[.5,.52,.62],Eb);for(let e of[1,-1])t.add(p3(.24,4.4),0xe0ac3c,[.48*e,.1,2.8],[0,Math.PI/2,0],[.32,.32,.4],Tb),t.add(G(6,5),0xff7020,[.24*e,.22,3.42],[0,0,0],.08,{glow:2});for(let e of[-1.5,0,1.5])t.add(p3(.12),3816e3,[0,0,e],[0,0,0],[.38,.38,.7],Eb);let n=new ec,r=e8(t,!0);return r.position.y=1.65,n.add(e8(e,!0),r),{group:n,beam:r}}():null,this.ram&&this.things.add(this.ram.group),this.ballistas=e.ballistas.map(e=>{let t=function(){let e=new o3,t=new o3;for(let t=0;t<3;t++){let n=t/3*Math.PI*2+.5;e.add(q(.8,8),7029798,[Math.sin(n)*.5,.6,Math.cos(n)*.5],[-.65*Math.cos(n),0,.65*Math.sin(n)],[.09,1.5,.09])}e.add(m3(12),0xe0ac3c,[0,1.2,0],[0,0,0],[.26,.12,.26],Tb),t.add(K(),8016432,[0,.1,.1],[0,0,0],[.24,.22,2.6]),t.add(K(),0xe0ac3c,[0,.23,.1],[0,0,0],[.08,.05,2.5],Tb);for(let e of[1,-1])t.add(K(),0xa8231c,[e*.42,.25,.95],[0,0,0],[.26,.85,.26]),t.add(q(.6,8),9069112,[+e,.25,.72],[0,.35*e,-Math.PI/2*e],[.08,1.2,.08]),t.add(q(1,5),0xefe6d0,[e*.76,.25,0],[Math.PI/2,0,0],[.014,.01,.014]),t.add(K(),0xefe6d0,[e*.76,.25,.02],[0,.82*e,0],[.02,.02,1.95]);t.add(J(6),0xdfe6ec,[0,.32,1.55],[Math.PI/2,0,0],[.09,.4,.09],Eb),t.add(q(1,6),6176804,[0,.32,.5],[Math.PI/2,0,0],[.045,2,.045]);let n=new ec,r=e8(t);return r.position.y=1.35,n.add(e8(e),r),{group:n,head:r}}();return t.group.position.set(e.x,0,e.z),this.things.add(t.group),t}),this.freeHorse=new w6(t.horse),this.scene.add(this.freeHorse.root),this.yaw=e.hero.yaw,this.pitch=.28,this.fresh=!0,this.shake=0,this.sync(.016),this.renderer.compile(this.scene,this.camera)}makeEnv(e){let t=new lc,n=new fh(10,24,16),r=n.attributes.position,i=new Float32Array(r.count*3),a=new U(e.top),o=new U(e.low),s=new U(e.soil),c=new U;for(let e=0;e<r.count;e++){let t=r.getY(e)/10;t>0?c.copy(o).lerp(a,t**.6):c.copy(s).multiplyScalar(.6),i.set([c.r,c.g,c.b],e*3)}n.setAttribute(`color`,new gl(i,3)),t.add(new ld(n,new vu({vertexColors:!0,side:1})));let l=new ld(new fh(1.5,12,8),new vu({color:new U(e.sun).multiplyScalar(14)}));l.position.set(...e.sunAt).normalize().multiplyScalar(8),t.add(l);let u=new a0(this.renderer),d=u.fromScene(t,.02);return u.dispose(),t.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),d}actor(e){let t=this.actors.get(e.id);if(t)return t;let n=e.empire,r=new ec;t={u:e,root:r,man:null,steed:null,elephant:null,engine:null,step:Math.random()*6,px:e.x,pz:e.z,speed:0,scale:1};let i=e.side===1;if(e.kind===`elephant`||e.boss?.body===`elephant`){let[i,a,o]=ab[n]??ab.Carthage;t.elephant=new T6(i,a,o),r.add(t.elephant.root),t.man=new C6(e.boss?db[e.boss.id]??ib(n,`spear`,0):ib(n,`spear`,e.id)),t.man.root.position.set(0,3.6,-.1),t.elephant.bones[0].add(t.man.root),t.man.root.position.set(0,1.35,-.1),t.scale=e.boss?e.boss.scale:1}else if(e.kind===`siege`)t.engine=function(e){let t=new o3,n=new o3;for(let n of[1,-1]){t.add(K(),7029798,[n*.95,.85,0],[0,0,0],[.26,.32,4.2]),t.add(K(),8016432,[n*.95,1.9,.5],[.3,0,0],[.24,2.3,.28]),t.add(K(),8016432,[n*.95,1.7,1.2],[-.5,0,0],[.2,2.2,.22]);for(let e of[-1.5,1.5])t8(t,n*1.3,.62,e,.62);t.add(K(),e,[n*1.1,1.45,.4],[0,0,0],[.05,.9,1])}t.add(q(1,10),6176804,[0,2.9,.95],[0,0,Math.PI/2],[.17,2.2,.17]),t.add(q(1,10),0xcbb68a,[0,1.05,0],[0,0,Math.PI/2],[.26,1.7,.26]),n.add(q(.8,8),9069112,[0,1.65,0],[0,0,0],[.15,3.3,.15]),n.add(G(12,8),6176804,[0,3.35,-.12],[0,0,0],[.5,.34,.5]),n.add(G(10,8),7828076,[0,3.45,-.3],[0,0,0],.4);let r=new ec,i=e8(n,!0);return i.position.set(0,1.05,0),r.add(e8(t,!0),i),{group:r,arm:i}}(6955040),t.engine.group.rotation.y=Math.PI,r.add(t.engine.group),t.man=new C6(ib(n,`sword`,e.id)),t.man.root.position.set(2.1,0,.6),r.add(t.man.root);else if(e.kind===`eagle`)r.add(function(){let e=new o3;e.add(m3(20),0xe6d8bc,[0,.4,0],[0,0,0],[1.1,.8,1.1]),e.add(q(.8,10),8002074,[0,2.4,0],[0,0,0],[.11,3.6,.11]),e.add(m3(18),0xf2c14a,[0,3.1,.1],[Math.PI/2,0,0],[.4,.08,.4],Tb),e.add(K(),0xa8171c,[0,2.3,.1],[0,0,0],[1,.9,.05]),e.add(G(12,9),0xf2c14a,[0,4.55,0],[.4,0,0],[.26,.42,.26],{...Tb,glow:.25}),e.add(G(10,8),0xf2c14a,[0,5.02,.12],[0,0,0],.17,{...Tb,glow:.25}),e.add(J(6),0xffe08a,[0,4.99,.33],[Math.PI/2,0,0],[.07,.2,.07],Tb);for(let t of[1,-1])for(let n=0;n<7;n++)e.add(G(7,5),n%2?0xf2c14a:0xd89a2a,[t*(.3+n*.17),4.75+n*.12,-.04],[0,0,t*-.35],[.1,.62-n*.05,.05],{...Tb,glow:.25});return e8(e)}());else{let a=e.kind===`hero`?this.dress.look:e.kind===`king`?ub(this.kingAge):e.kind===`legion`?ob:e.kind===`archer`?sb:e.kind===`rider`?cb:e.boss?db[e.boss.id]??ib(n,`brute`,0):ib(n,e.kind,e.id);t.man=new C6(a),r.add(t.man.root),(e.kind===`rider`||e.kind===`horseman`||e.boss?.body===`rider`)&&(t.steed=new w6(i?e.boss&&fb[e.boss.id]||(e=>({coat:e===`Dark`?1841180:e===`Persia`?0xd8c8a8:4861724,mane:e===`Dark`?4198416:1708042,cloth:nb[e]?.tunic??4473924,trim:nb[e]?.trim??0xaaaaaa,armor:e===`Dark`?`dark`:e===`Persia`?`gold`:`none`,extra:e===`Dark`?`flame`:`none`}))(n):lb),r.add(t.steed.root)),t.scale=e.boss?e.boss.scale:e.kind===`brute`?1.3:e.kind===`king`?1.08:1}return r.scale.setScalar(t.scale),r.position.set(e.x,e.y,e.z),r.rotation.y=e.yaw,this.scene.add(r),this.actors.set(e.id,t),t}poseOf(e,t){let n=this.world,r={act:`stand`,t:e.at,dur:Math.max(.01,e.dur),speed:t.speed,step:t.step,mounted:!!t.steed,guard:!1,big:e.kind===`brute`||!!e.boss},i=(t,n=e.at,i=r.dur)=>{r.act=t,r.t=n,r.dur=i};if(e===n.hero)return r.mounted=n.mounted,n.at?i(`block`):e.act===`windup`?i(n.combo===3?`swing3`:n.combo===2?`swing2`:`swing1`):e.act===`throw`||e.act===`roll`||e.act===`down`||e.act===`dead`||e.act===`cheer`?i(e.act):e.act===`stagger`?i(`hit`):e.blocking?i(`block`):n.furyT>7.3&&i(`roar`),r;let a=e.kind===`archer`||e.kind===`bow`;switch(e.act){case`windup`:i(a?`aim`:`wind`);break;case`recover`:a?i(`loose`):e.boss&&e.at>.55?i(`hit`,.2):e.at<.5&&i(r.big?`chop`:e.id%2?`swing1`:`swing2`,e.at+.1,.5);break;case`special`:{let t=e.at/e.dur;e.move===`slam`?i(`wind`):e.move===`spin`?t<.5?i(`wind`):i(`spin`,(t-.5)*2,1):e.move===`leap`?i(t<.25?`wind`:`leap`):e.move===`charge`?e.at<e.dur-.55&&i(`roar`):i(`roar`);break}case`stagger`:i(`hit`);break;case`down`:case`dead`:case`cheer`:i(e.act);break;default:(e.kind===`shield`||e.kind===`legion`&&n.order===`wall`&&t.speed<1)&&(r.act=`block`),e.kind===`king`&&this.kingAge===2&&t.speed<.3&&(r.act=`sit`)}return r}sync(e){let t=this.fx,n=this.world,r=n.hero,i=new Set;for(let a of n.units){i.add(a.id);let o=this.actor(a),s=Math.hypot(a.x-o.px,a.z-o.pz),c=e>0?Math.min(30,s/e):0;o.speed=S(o.speed,c,1-Math.exp(-14*e)),o.px=a.x,o.pz=a.z;let l=!!o.steed||a===r&&n.mounted;o.step+=s*(a.kind===`elephant`||o.elephant?1.1:l?.85:2.15/o.scale),o.root.position.set(a.x,a.y,a.z),o.root.rotation.y=a.yaw;let u=E(a.x,a.z,r.x,r.z)<75;if(o.root.visible=u||a.kind===`elephant`,!u&&!o.elephant)continue;let d=Math.min(1,a.flash*7)*(a.boss||o.elephant?.3:.8),f=a===r&&n.furyT>0;for(let e of[o.man,o.steed,o.elephant])if(e){let t=e.mat.flash.value;f?t.set(1,.62,.12,.4+.2*Math.sin(this.time*14)):a.cold>0&&d<.1?t.set(.25,.7,1,.45):a===r&&n.invuln>.4&&a.act!==`roll`?t.set(.6,.8,1,.3+.3*Math.sin(this.time*26)):t.set(1,a.side===0?.1:.85,a.side===0?.05:.75,d)}if(a.burn>0&&Math.random()<e*16&&t.fire(a.x,a.y+.8+Math.random(),a.z,.5),o.man){let t=this.poseOf(a,o);o.elephant&&(t.mounted=!1),a.kind===`siege`&&(t.speed=o.speed,t.mounted=!1),o.man.pose(t,e),o.steed?o.man.root.position.y=.62:a===r&&(o.man.root.position.y=n.mounted?.62:0)}if(o.steed&&o.steed.pose(o.speed,o.step,0,e,a.act===`dead`?a.at:0),o.elephant){let t=a.at/Math.max(.01,a.dur),n=a.act===`special`,r=a.act===`windup`||n&&(a.move===`slam`||a.move===`spin`||a.move===`leap`)?`stomp`:n&&a.move===`charge`?`charge`:n?`roar`:`walk`;o.elephant.pose(o.speed,o.step,r,t,e,a.act===`dead`?a.at:0)}if(o.engine){let e=a.act===`recover`?Math.min(1,a.at*9)*(1-x((a.at-.35)*2.2,0,1)):0;o.engine.arm.rotation.x=-1.15+e*1.5,a.act===`dead`&&(o.engine.group.rotation.z=Math.min(.5,a.at),o.engine.group.position.y=-a.at*.8)}}for(let[e,t]of this.actors)i.has(e)||(t.u.kind!==`boss`&&this.fx.puff(t.u.x,.4,t.u.z,5,0xd8cfc0,.6),t.man?.dispose(),t.steed?.dispose(),t.elephant?.dispose(),t.root.removeFromParent(),this.actors.delete(e));let a=n.horse,o=this.freeHorse;o.root.position.set(a.x,n.mounted?r.y:0,a.z),o.root.rotation.y=a.yaw,this.horseStep+=a.speed*e*.85,o.pose(a.speed,this.horseStep,n.mounted?r.y:0,e),o.mat.flash.value.set(1,.62,.12,n.mounted&&n.furyT>0?.35:0)}redress(e){this.dress=e,(this.world&&this.actors.get(this.world.hero.id))?.man?.dress(e.look),this.freeHorse?.dress(e.horse)}react(e){let t=this.fx,n=this.world,r=n.hero,i=new U(this.air.path).lerp(new U(0xffffff),.25).getHex(),a=E(e.x,e.z,r.x,r.z),o=e=>{this.shake=Math.min(1.2,Math.max(this.shake,e*x(1.4-a/26,0,1)))};switch(e.k){case`swing`:if(e.x===r.x&&e.z===r.z){let i=1.25+r.y+ +!!n.mounted;t.slash(r.x,i,r.z,r.yaw,e.n||1,n.mounted?3.3:e.n===3?2.9:2.5,n.furyT>0?0xffa030:this.slashColor)}else t.slash(e.x,e.y,e.z,this.closest(e.x,e.z),1,e.n===3?3.4:2.4,0xff9a80);break;case`hit`:e.s===`n`?(t.spark(e.x,e.y,e.z,7,0xffe0a0),t.flash(e.x,e.y,e.z,.9,0xfff0c0)):o(.12);break;case`heavy`:o(.34),t.flash(e.x,e.y,e.z,2,0xffd890),t.puff(e.x,.2,e.z,5,i,.5);break;case`block`:t.spark(e.x,e.y,e.z,10,0xffd070,5),t.flash(e.x,e.y,e.z,.8,0xffffff),a<2&&o(.15);break;case`parry`:t.spark(e.x,e.y,e.z,26,0xa8e0ff,10),t.flash(e.x,e.y,e.z,3,0xc0ecff),t.wave(e.x,e.z,3.4,9492735),o(.3);break;case`guardbreak`:t.spark(e.x,1.2,e.z,16,0xffa060,8);break;case`hurt`:o(.32),t.flash(e.x,1.2,e.z,1.1,0xff5030);break;case`kill`:t.puff(e.x,e.y*.6,e.z,6,i,.6),e.n===1&&t.spark(e.x,e.y,e.z,8,0xffc850,5);break;case`bossdown`:o(1),t.boom(e.x,e.z,4),t.spark(e.x,2,e.z,60,0xffd24a,13);break;case`boom`:o(.8),t.boom(e.x,e.z,e.n>3?e.n:1.8);break;case`slam`:if(o(e.s===`arrows`?.16:.6),e.n>0&&(t.wave(e.x,e.z,e.n*1.25,e.s===`arrows`?0xffc080:0xffe0b0,.4),t.puff(e.x,.2,e.z,Math.round(e.n*3.4),i,e.s===`arrows`?.5:.95,e.n*1.7),e.s===`arrows`))for(let n=0;n<7;n++)t.light.add({x:e.x+(Math.random()-.5)*4,y:6+Math.random()*3,z:e.z+(Math.random()-.5)*4,vy:-40,size:.3,life:.2,drag:0},0xffd8a0);break;case`zap`:{let[n,r,i]=e.s.split(`,`).map(Number);for(let a=0;a<=14;a++){let o=a/14,s=a%14?.35:0;t.light.add({x:S(e.x,n,o)+(Math.random()-.5)*s,y:S(e.y,r,o)+(Math.random()-.5)*s,z:S(e.z,i,o)+(Math.random()-.5)*s,size:.5,life:.22,drag:0},0x9fd4ff)}t.flash(n,r,i,1.6,0xc0e4ff);break}case`gatehit`:t.puff((Math.random()-.5)*5,1.5,e.z-Math.sign(e.z-r.z||1)*.8,3,0xb09070,.5),t.spark((Math.random()-.5)*4,1.8,e.z-.8,4,0xffd090,4),e.n>30&&o(.45);break;case`gatebreak`:o(1.1);for(let n=-1;n<=1;n++)t.puff(n*2.4,1.5,e.z,12,0xa08868,1.5,6);t.spark(0,2.5,e.z,40,0xffc070,11);break;case`trample`:o(.22),t.puff(e.x,.3,e.z,6,i,.7),t.spark(e.x,1,e.z,8,0xffe0a0);break;case`roll`:t.puff(e.x,.1,e.z,5,i,.45);break;case`land`:t.puff(e.x,.1,e.z,9,i,.7),o(.12);break;case`mount`:t.puff(e.x,.1,e.z,6,i,.5);break;case`coin`:t.spark(e.x,e.y,e.z,4,0xffd24a,3);break;case`gem`:t.spark(e.x,e.y,e.z,9,0xff6a90,4);break;case`bread`:t.spark(e.x,e.y,e.z,12,9502608,3),t.wave(r.x,r.z,2.2,8454032);break;case`chest`:t.spark(e.x,1,e.z,40,0xffd24a,9),t.flash(e.x,1,e.z,4,0xffe090);break;case`fury`:o(.8),t.boom(r.x,r.z,5),t.wave(r.x,r.z,9,0xffa020,.6);break;case`boon`:o(.3),t.wave(r.x,r.z,8,0xffd24a,.8),t.spark(r.x,1.2,r.z,50,0xffd24a,9),t.flash(r.x,1.5,r.z,3,0xffe8a0);break;case`order`:t.wave(r.x,r.z,7,e.s===`charge`?0xff6040:e.s===`wall`?6332671:7397504,.6);break;case`respawn`:t.wave(r.x,r.z,6,9490687,.7),t.spark(r.x,1,r.z,30,0xb0e0ff,7);break;case`bossin`:o(.7),t.puff(e.x,.3,e.z,16,i,1.3,5);break;case`roar`:e.n||(o(.6),t.wave(e.x,e.z,9,0xff5030,.6));break;case`bolt`:t.flash(e.x,e.y,e.z,1,0xffe0a0),t.puff(e.x,.3,e.z,4,i,.5);break;case`won`:for(let e=0;e<5;e++)t.spark(r.x+(Math.random()-.5)*8,4+Math.random()*3,r.z+(Math.random()-.5)*8,30,[0xffd24a,0xff6040,6340863][e%3],9)}}slashColor=i8.none;closest(e,t){let n=9,r=0;for(let i of this.world.units){let a=E(i.x,i.z,e,t);a<n&&(n=a,r=i.yaw)}return r}render(e){let t=this.world;if(!t)return;this.time+=e;let n=t.hero,r=this.fx,i=this.time;this.sync(e),t.chests.forEach((t,n)=>{let i=this.chests[n].lid;i.rotation.x=S(i.rotation.x,t.open?-1.9:0,1-Math.exp(-8*e)),!t.open&&Math.random()<e*5&&r.light.add({x:t.x+(Math.random()-.5)*1.4,y:.7+Math.random()*.8,z:t.z+(Math.random()-.5)*1.4,vy:.5,size:.22,life:.7},0xffe080)}),t.pots.forEach((t,i)=>{this.pots[i].visible=t.alive,t.alive&&Math.random()<e*14&&E(t.x,t.z,n.x,n.z)<40&&r.fire(t.x,1.4,t.z,.3)}),this.ram&&t.ram&&(this.ram.group.position.set(t.ram.x,0,t.ram.z),this.ram.group.visible=E(t.ram.x,t.ram.z,this.camera.position.x,this.camera.position.z)>3.4,this.ram.beam.position.z=t.ram.hit>0?1.5*(t.ram.hit/.35):t.ram.moving?0:-x(t.ram.t/1.7,0,1)*1.1,t.ram.moving&&Math.random()<e*8&&r.puff(t.ram.x+1.2,.1,t.ram.z-1.7,1,0xc0a888,.5)),t.ballistas.forEach((e,t)=>{this.ballistas[t].head.rotation.set(-e.pitch,e.yaw,0,`YXZ`)}),this.castle.tick(i),t.gates.forEach((n,r)=>{let a=this.castle.gates[r],o=n.side===0&&n.hp>0&&t.units.some(e=>e.side===0&&e.act!==`dead`&&Math.abs(e.x)<5&&Math.abs(e.z-n.z)<6)&&!t.units.some(e=>e.side===1&&e.act!==`dead`&&Math.abs(e.x)<6&&Math.abs(e.z-n.z)<6);a.fall=n.hp<=0?Math.min(1,a.fall+e*2.6):0,a.leaves.forEach((t,r)=>{let s=r?-1:1;t.rotation.y=S(t.rotation.y,o?s*1.35:(n.shake>0?Math.sin(i*70)*.02:0)+(n.hp>0?s*.035*(1-n.hp/n.maxHp):0),1-Math.exp(-10*e)),t.rotation.x=a.fall*a.fall*1.5,t.position.y=a.fall*.12})});let a=this.castle;if(t.flag){let e=t.flag.up;e>.5&&!a.pole.userData.ours&&(a.pole.userData.ours=!0,a.cloth.material=d6(0xa8171c,0xf2c14a,!0),a.flags.push(a.cloth.material)),a.cloth.position.y=e<.5?6.7-e*2*5:1.7+(e-.5)*2*5}for(let t of a.flames)Math.random()<e*9&&E(t.x,t.z,n.x,n.z)<45&&r.fire(t.x,t.y,t.z,.42);if(t.mounted&&t.horse.speed>7&&n.y<.1&&Math.random()<e*22&&r.puff(n.x-Math.sin(n.yaw)*1.1,.1,n.z-Math.cos(n.yaw)*1.1,1,this.air.path,.55),t.furyT>0)for(let e=0;e<2;e++)r.fire(n.x+(Math.random()-.5)*.8,.4+Math.random()*1.5+(t.mounted?.8:0),n.z+(Math.random()-.5)*.8,.55);this.weather(e),r.dangers(t.dangers),this.instances();let o=t.goal(),s=this.beacon,c=E(o.x,o.z,n.x,n.z);s.visible=o.show&&c>9&&!(t.boss&&t.alive(t.boss))&&(t.m.type===`raid`||c>30),s.position.set(o.x,0,o.z),s.scale.set(1.1,16,1.1),s.material.uniforms.t.value=i,this.moveCamera(e),this.scenery.tick(i,this.camera.position);let l=this.air.sunAt,u=Math.hypot(...l),d=n.x+Math.sin(this.yaw)*9,f=n.z+Math.cos(this.yaw)*9;this.sun.target.position.set(Math.round(d*4)/4,0,Math.round(f*4)/4),this.sun.position.copy(this.sun.target.position).add(new V(l[0],l[1],l[2]).multiplyScalar(70/u)),r.tick(e,this.renderer.domElement.height*.5/Math.tan(this.camera.fov*Math.PI/360)),this.renderer.render(this.scene,this.camera),this.slow=S(this.slow,e,.02),this.slow>1/38&&this.ratio>.75&&this.time>3&&(this.ratio=Math.max(.75,this.ratio-.25),this.slow=.016,this.resize())}weather(e){let t=this.air.weather,n=this.world.hero;if(t===`none`)return;let r={snow:70,sand:26,ember:26,leaf:5,fly:5}[t]*e;for(let e=Math.floor(r+Math.random());e>0;e--){let e=n.x+Math.sin(this.yaw)*8+(Math.random()-.5)*38,r=n.z+Math.cos(this.yaw)*8+(Math.random()-.5)*38;t===`snow`?this.fx.dust.add({x:e,y:9,z:r,vx:1.2,vz:.4,vy:-2.6,size:.11,life:3.4,drag:0},0xffffff):t===`sand`?this.fx.dust.add({x:e,y:.4+Math.random()*2,z:r,vx:8,vy:0,size:1.7,grow:1,life:1.5,drag:.2,r:.93,g:.77,b:.5},0xeac684):t===`ember`?this.fx.light.add({x:e,y:Math.random()*2,z:r,vx:.8,vy:1.6+Math.random(),size:.13,life:3,drag:0},0xff7020):t===`leaf`?this.fx.dust.add({x:e,y:7,z:r,vx:1.6,vz:.8,vy:-1.3,size:.17,life:4.5,drag:0},Math.random()<.5?0x9ac050:0xd8b040):this.fx.light.add({x:e,y:.5+Math.random()*2,z:r,vx:Math.random()-.5,vy:.3,vz:Math.random()-.5,size:.17,life:2.6,drag:0},this.air.stars?0xd8ff70:0xfff0b0)}}instances(){let e=this.world,t=new wo,n=new to,r=new ss,i=new V,a=new V(1,1,1),o={coin:0,gem:0,bread:0},s={arrow:0,pilum:0,bolt:0,boulder:0};for(let s of e.loot){let e=this.loot[s.kind];if(o[s.kind]>=e.instanceMatrix.count)continue;let c=s.kind===`coin`&&s.value>=5?1.35:1;e.setMatrixAt(o[s.kind]++,t.compose(i.set(s.x,s.y+.12*Math.sin(this.time*3+s.id),s.z),n.setFromEuler(r.set(0,this.time*3.4+s.id,0)),a.setScalar(c*(s.age>55?(60-s.age)/5:1))))}a.setScalar(1);for(let o of e.shots){let e=this.shots[o.kind];s[o.kind]>=e.instanceMatrix.count||(e.setMatrixAt(s[o.kind]++,t.compose(i.set(o.x,o.y,o.z),n.setFromEuler(r.set(-Math.atan2(o.vy,Math.hypot(o.vx,o.vz)),Math.atan2(o.vx,o.vz),0,`YXZ`)),a)),!o.stuck&&o.side===0&&o.kind!==`arrow`&&Math.random()<.7&&this.fx.light.add({x:o.x,y:o.y,z:o.z,size:.3,life:.2},o.kind===`bolt`?0xffc060:0xfff0c0),o.kind===`boulder`&&this.fx.fire(o.x,o.y,o.z,.9))}r.order=`XYZ`;for(let e of[`coin`,`gem`,`bread`])this.loot[e].count=o[e],this.loot[e].instanceMatrix.needsUpdate=!0;for(let e of[`arrow`,`pilum`,`bolt`,`boulder`])this.shots[e].count=s[e],this.shots[e].instanceMatrix.needsUpdate=!0;let c=0;for(let n of e.units){if(c>=120||n.hp<=0||n.hp>=n.maxHp*(n.side===0&&n!==e.king?.6:.99)||n===e.hero||n.boss||n.act===`dead`)continue;let r=n.kind===`elephant`?2.4:n.kind===`brute`||n.kind===`king`||n.kind===`siege`?1.5:.95,i=n.kind===`elephant`?6.4:n.kind===`siege`?4.6:n.kind===`horseman`||n.kind===`rider`?3.1:n.kind===`brute`?3:n.kind===`eagle`?6:2.4,a=n.side===0?a8:o8;this.bars.setMatrixAt(c,t.makeScale(r,1,1).setPosition(n.x,n.y+i,n.z)),this.barData.setXYZW(c++,a.r,a.g,a.b,x(n.hp/n.maxHp,0,1))}this.bars.count=c,this.bars.instanceMatrix.needsUpdate=!0,this.barData.needsUpdate=!0}moveCamera(e){let t=this.world,n=t.hero,r=t.boss&&t.alive(t.boss)?t.boss:null,i=(t.at?4.4:t.mounted?8.6:6.4)*this.zoom*(r&&r.boss.body!==`man`?1.25:1),a=(t.at?2.5:t.mounted?2.7:1.95)+(r?.25:0),o=t.at?0:.55,s=n.x-Math.cos(this.yaw)*o,c=n.z+Math.sin(this.yaw)*o,l=a+n.y*.6,u=Math.cos(this.pitch),d=-Math.sin(this.yaw)*u,f=Math.sin(this.pitch),p=-Math.cos(this.yaw)*u,m=i;for(let e=.6;e<i;e+=.3){let t=s+d*e,n=l+f*e,r=c+p*e;if(n<.35||this.solid(t,n,r)){m=Math.max(1.6,e-.45);break}}let h=this.fresh?1:1-Math.exp(-16*e);if(this.look.set(S(this.look.x,s,h),S(this.look.y,l,h*.7+(this.fresh?.3:0)),S(this.look.z,c,h)),this.dist=this.fresh||m<this.dist?m:S(this.dist,m,1-Math.exp(-4*e)),this.fresh=!1,this.eye.set(this.look.x+d*this.dist,this.look.y+f*this.dist,this.look.z+p*this.dist),this.camera.position.copy(this.eye),this.shakeOn&&this.shake>.01){let e=this.shake*this.shake*.5;this.camera.position.x+=(Math.random()-.5)*e,this.camera.position.y+=(Math.random()-.5)*e,this.camera.position.z+=(Math.random()-.5)*e}this.shake*=Math.exp(-6*e);for(let e of this.actors.values())e.u!==n&&!e.elephant&&E(e.u.x,e.u.z,this.eye.x,this.eye.z)<1.9&&(e.root.visible=!1);this.camera.lookAt(this.look.x-d,this.look.y-f*.55+.1,this.look.z-p)}dist=6;solid(e,t,n){let r=this.world;for(let i of r.boxes)if(!i.low&&t<i.h+.5&&e>i.x0-.45&&e<i.x1+.45&&n>i.z0-.45&&n<i.z1+.45)return!0;for(let i of r.gates)if(Math.abs(n-i.z)<1.8&&(i.hp>0&&t<5.5&&Math.abs(e)<4||t>4.7&&t<8.1&&Math.abs(e)<5))return!0;return!1}follow(e,t){let n=this.world,r=n.hero,i=Math.hypot(r.vx,r.vz);if(i<2||n.at)return;let a=w(this.yaw,Math.atan2(r.vx,r.vz));Math.abs(a)>2.5||(this.yaw+=a*(1-Math.exp(-t*e))*Math.min(1,i/7))}project(e,t,n){let r=new V(e,t,n).project(this.camera);return{x:r.x*.5+.5,y:.5-r.y*.5,front:r.z<1}}},c8={metal:.9,rough:.3},l8={wide:[[1.7,3.3,5.6],[0,1.15,-2.6]],king:[[1.35,2,-1.9],[0,1.85,-5]],hero:[[-1.1,1.75,-2.2],[.05,1.25,.8]],crown:[[2.7,1.75,-1.1],[0,1.2,-2.95]],hail:[[-.9,1.5,.6],[.25,1.95,-4]]},u8=class{renderer;scene=new lc;camera=new o_(40,1,.1,80);fx=new p6;flag=d6(0xa8171c,0xf2c14a,!0);king;hero;men=[];shot=`wide`;shotT=0;time=0;crowned=!1;party=!1;armed=!1;kingLook=ub(0);heroLook;constructor(e,t){this.renderer=e;let n=new a0(e),r=this.scene;r.environment=n.fromScene(new E4,.04).texture,n.dispose(),r.environmentIntensity=.42,r.background=new U(2363403),r.fog=new cc(2363403,12,34);let i=new p_(0xffe0a8,2.6);i.position.set(6,9,5),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.bias=-6e-4,i.shadow.normalBias=.03,Object.assign(i.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});let a=new u_(0xff9a4a,50,16);a.position.set(0,4.4,-5);let o=new u_(9087231,26,18);o.position.set(-4,3,3),r.add(i,i.target,a,o),i.target.position.set(0,.5,-2);let s=new o3;s.add(K(),0xb8a888,[0,-.1,0],[0,0,0],[14,.2,22],{rough:.45});for(let e=-6;e<=6;e+=2)for(let t=-8;t<=8;t+=2)(e+t)%4==0&&s.add(K(),0x9a7a60,[e,-.005,t],[0,0,0],[1.96,.03,1.96],{rough:.4});s.add(K(),9049112,[0,.02,1.6],[0,0,0],[1.9,.03,12],{rough:.9});for(let e of[-.9,.9])s.add(K(),0xe0ac3c,[e,.03,1.6],[0,0,0],[.07,.03,12],c8);for(let e=0;e<3;e++)s.add(K(),0xe4d8c0,[0,.1+e*.2,-5.6-e*.24],[0,0,0],[5.4-e*.7,.2,3.2-e*.4],{rough:.5}),s.add(K(),9049112,[0,.21+e*.2,-4.86-e*.4+.42],[0,0,0],[1.9,.015,.8],{rough:.9});s.add(K(),8000792,[0,.96,-5.6],[0,0,0],[.96,.18,.86],{rough:.8}),s.add(K(),0xe0ac3c,[0,.74,-5.6],[0,0,0],[1.1,.3,.96],c8),s.add(K(),0xe0ac3c,[0,1.8,-6.08],[-.06,0,0],[1.24,2.1,.16],c8),s.add(K(),8000792,[0,1.74,-5.97],[-.06,0,0],[.94,1.6,.08],{rough:.8}),s.add(p3(.12),0xf2c14a,[0,3.02,-6.12],[0,0,0],[.42,.42,.6],c8),s.add(G(12,8),0xf2c14a,[0,3.02,-6.12],[0,0,0],[.22,.22,.12],c8);for(let e of[-.6,.6])s.add(K(),0xe0ac3c,[e,1.28,-5.55],[0,0,0],[.14,.12,.9],c8),s.add(G(10,8),0xf2c14a,[e,1.3,-5.06],[0,0,0],[.12,.12,.12],c8),s.add(J(8),0xf2c14a,[e,3.05,-6.1],[0,0,0],[.1,.4,.1],c8);s.add(K(),6965816,[0,4,9],[0,0,0],[14,8,.4],{rough:.9}),s.add(K(),4860952,[0,2.2,8.76],[0,0,0],[3.4,4.4,.1],{rough:.7});for(let e of[-1.8,0,1.8])s.add(K(),0xe0ac3c,[e,2.3,8.7],[0,0,0],[.16,4.6,.1],c8);s.add(K(),9071184,[0,4,-8.6],[0,0,0],[14,8,.4],{rough:.9});for(let e of[-7,7]){s.add(K(),9071184,[e,4,0],[0,0,0],[.4,8,18],{rough:.9});for(let t of[-5.5,-2,1.5,5])s.add(K(),0xffe6b0,[e-Math.sign(e)*.22,4.2,t],[0,0,0],[.05,2.6,1],{glow:1.4})}for(let e of[-4.4,4.4])for(let t of[-7.2,-3.75,-.25,3.25,6.75])s.add(q(.86,18),0xe8dcc4,[e,3,t],[0,0,0],[.42,6,.42],{rough:.55}),s.add(m3(18),0xe0ac3c,[e,.14,t],[0,0,0],[.56,.28,.56],c8),s.add(m3(18),0xe0ac3c,[e,5.8,t],[0,0,0],[.55,.28,.55],c8);for(let[e,t]of d8)s.add(q(1,10),4863012,[e,.7,t],[0,0,0],[.07,1.4,.07],c8),s.add(J(10),0xb8862c,[e,1.45,t],[Math.PI,0,0],[.34,.4,.34],c8);let c=new ld(s.build(!0),i6());c.receiveShadow=!0,c.castShadow=!0,r.add(c);for(let e of[-4.1,-1.3,1.5]){let t=new uh(2.6,5,10,8);t.translate(1.3,0,0);let n=new ld(t,this.flag);n.position.set(e,4.9,-8.3),r.add(n)}this.heroLook=t.look;let l=e=>{let t=new C6(e);return r.add(t.root),{man:t,act:`stand`,t:Math.random()}};this.king=l(this.kingLook),this.hero=l(this.heroLook),this.king.man.root.scale.setScalar(1.06);for(let e of[-2.6,-.4,1.8,4])for(let t of[-2.5,2.5]){if(t>0&&e<-1)continue;let n=l(ob);n.man.root.position.set(t,0,e),n.man.root.rotation.y=t<0?1.2:-1.2,this.men.push(n)}r.add(this.fx.group)}cast(e,t){this.crowned=this.party=this.armed=!1,this.kingLook=e===2?{...ub(2),weapon:`none`}:ub(e),this.heroLook=t.look,this.dress()}dress(){this.king.man.dress(this.crowned?{...this.kingLook,helmet:`none`,weapon:`none`}:this.kingLook);let e={...this.heroLook,shield:`none`,weapon:this.armed?this.heroLook.weapon:`none`};this.hero.man.dress(this.crowned?{...e,helmet:`crown`,helmetColor:0xf2c14a}:e)}show(e){e.shot!==this.shot&&(this.shotT=0),this.shot=e.shot,this.party=e.shot===`hail`;let t=e.shot===`hail`,n=e.shot===`crown`,r=this.king,i=this.hero,a=(e,t)=>{e.act!==t&&(e.act=t,e.t=0)};r.man.root.position.set(t?1.35:0,t?.6:n?0:.6,t?-4.9:n?-3.55:-5.42),r.man.root.rotation.y=t?-.5:0,a(r,t||n?`stand`:`sit`),i.man.root.position.set(0,t?.6:0,t?-4.5:n?-2.3:.8),i.man.root.rotation.y=t?0:Math.PI,a(i,e.kneel?`kneel`:e.cheer?`cheer`:`stand`),this.armed!==!!e.cheer&&(this.armed=!!e.cheer,this.dress());for(let t of this.men)a(t,e.cheer?`cheer`:`stand`);e.crown&&!this.crowned&&(this.crowned=!0,this.dress(),this.fx.flash(0,1.6,-2.3,3.4,0xffe6a0),this.fx.spark(0,1.6,-2.3,70,0xffd24a,6),this.fx.wave(0,-2.3,4,0xffd070,.9))}render(e){this.time+=e,this.shotT+=e;for(let[t,n]of[this.king,this.hero,...this.men].entries())n.t+=e,n.man.pose({act:n.act,t:n.act===`cheer`?n.t+t*.13:n.t,dur:9,speed:0,step:0,mounted:!1,guard:!1,big:!1},e);for(let[t,n]of d8)Math.random()<e*24&&this.fx.fire(t,1.55,n,.42);this.party&&Math.random()<e*14&&this.fx.spark((Math.random()-.5)*6,4.4,-4+Math.random()*3.5,5,[0xffd24a,0xff6a4a,0xfff0c0][Math.floor(Math.random()*3)],2.2),this.flag.uniforms.t.value=this.time;let t=this.renderer.domElement,n=t.clientWidth,r=t.clientHeight,[i,a]=l8[this.shot],o=1-Math.min(1,this.shotT/9)*.07,s=n/r<1.2?1.5:1;this.camera.aspect=n/r,this.camera.updateProjectionMatrix(),this.camera.position.set(a[0]+(i[0]-a[0])*o*s,a[1]+(i[1]-a[1])*o*s,a[2]+(i[2]-a[2])*o*s),this.camera.lookAt(...a),this.fx.tick(e,t.height*.5/Math.tan(this.camera.fov*Math.PI/360)),this.renderer.render(this.scene,this.camera)}},d8=[[-1.9,-4],[1.9,-4]],f8=e=>document.getElementById(e),p8=f8(`ui`),Q=function(){try{return b(localStorage.getItem(g))}catch{return h()}}(),m8=new e,h8=()=>et(Q.worn,Q.owned),g8=new s8(f8(`game`),h8(),+!new URLSearchParams(location.search).has(`low`)),_8=new ht(f8(`pad`));_8.onPause=()=>bx(),matchMedia(`(orientation: portrait) and (max-width: 900px)`).addEventListener(`change`,e=>{e.matches&&bx()});var v8=new vt(_8,()=>bx());p8.append(v8.el,L(`div.turnme`,null,tt(`<rect x="14" y="4" width="20" height="36" rx="3" fill="none" stroke="#f2c14a" stroke-width="3"/><path d="M38 30a18 18 0 0 1-12 13l4-6m-4 6 7 1" fill="none" stroke="#fff" stroke-width="3"/>`),`Turn your device to the side`));var y8=`menu`,$,b8=null,x8=null,S8=ae[0],C8=null,w8=null,T8=null,E8=null,ex=0,tx=0,nx=0,rx=0,ix=0,ax=0,ox=0,sx=0,cx=0;function lx(e){x8?.remove(),x8=e,e&&p8.append(e)}var ux=e=>()=>{m8.wake(),m8.fx(`click`),e()};function dx(){(function(e){try{localStorage.setItem(g,JSON.stringify(e))}catch{}})(Q),m8.sound=Q.sound,m8.music=Q.music,m8.volumes(),_8.sens=Q.sens,g8.shakeOn=Q.shake}function fx(e){y8=e,T8=null,_8.active=e===`play`,_8.clear(),v8.el.classList.toggle(`on`,e===`play`||e===`pause`||e===`boon`||e===`end`&&!x8),e!==`play`&&document.exitPointerLock?.()}function px(){fx(`menu`),E8?.check();let e=ae.filter(e=>e.type===`raid`&&Q.stars[e.id]),t=e[Math.floor(Math.random()*e.length)]??ae[0];$=new ye(t,{hero:{...d(),maxHp:300+t.level*100,dmg:14+t.level*3},army:{legion:12,archers:4,riders:2,level:2},seed:5}),b8=new ue,ox=0;for(let e=0;e<660;e++)$.step(1/60,b8.think($,1/60)),$.events.length=0;g8.load($,h8()),m8.setMood(`camp`),mx()}function mx(){var e;lx((e={king:Q.king,play:ux(hx),settings:ux(()=>vx(mx)),versions:ux(()=>lx(function(e){let t=/\/v\d+\.\d+\//.test(location.pathname),n=t?`../`:`./`;return bt(L(`h2`,null,`Versions`),L(`div.versions`,null,t?L(`a`,{href:`../`},`New`,L(`span`,null,`The newest version`),``):null,L(`a`,{href:`./`,"aria-current":`true`},`v1.0`,L(`span`,null,`You play this one`),``),...[{version:`0.2`,date:`2026-12-28`,title:`The map, ten battles, all bosses, and the armory`},{version:`0.1`,date:`2026-12-28`,title:`The first raid: the bandit fort`}].map(e=>L(`a`,{href:`${n}v${e.version}/`},`v${e.version}`,L(`span`,null,e.title),e.date))),L(`div.btns.center`,null,yt(`Back`,e)))}(ux(mx))))},L(`div.page.title`,null,L(`div.in`,null,L(`h1.logo`,null,`Roman Raider`,L(`small`,null,e.king?`Hail to the king! Protect your kingdom forever.`:`Serve your king. Raid the empires. Win the crown.`)),yt(`Play`,e.play,`go`),L(`div.btns`,null,yt(`Settings`,e.settings,`btn2.quiet`)),L(`button.ver`,{type:`button`,onclick:e.versions},`Version 1.0`)))))}function hx(){let e=sn(Q);e?function(e){fx(`hall`),m8.setMood(`hall`),(w8??=new u8(g8.renderer,h8())).cast(e.age,h8());let t=w8;lx(function(e,t){let n=0,r=!1,i=L(`b`),a=L(`p`),o=L(`div.talk`,null,i,a,L(`i`,null,`▶`)),s=()=>{r||(r=!0,t.end())},c=()=>{let r=e.beats[n];i.textContent=ln[r.who],a.textContent=r.text,o.className=`talk ${r.who}`,o.offsetWidth,o.classList.add(`in`),t.beat(r)},l=L(`button.page.story`,{type:`button`,"aria-label":`Next`,onclick:()=>{r||(t.click(),++n<e.beats.length?c():s())}},L(`div.film`),o,L(`div.film`));return c(),L(`div.page.stage`,null,l,L(`button.btn2.quiet.skip`,{type:`button`,onclick:()=>{t.click(),s()}},`Skip`))}(e,{click:ux(()=>void 0),end:()=>{(function(e,t){for(let n of rn.slice(0,rn.indexOf(e)+1))t.seen.includes(an(n))||t.seen.push(an(n));e.id!==`crown`||t.king||(t.king=!0,t.worn.helmet=`crown`,t.owned.includes(`crown`)||t.owned.push(`crown`))})(e,Q),dx(),hx()},beat:e=>{t.show(e),e.cheer&&m8.fx(`cheer`),e.crown&&e.shot===`crown`&&m8.fx(`win`)}})),T8=`throne`}(e):(fx(`hall`),E8?.check(),m8.setMood(`camp`),lx(function(e){let t=ce(e.won),n=ae.map((n,r)=>{let i=se(n.id,e.won),a=e.won[n.id]??0,[o,s]=wt[n.id];return L(`button.place${n===t?`.next`:``}${i?``:`.shut`}${n.type===`raid`?``:`.home`}`,{type:`button`,disabled:!i,style:`left:${o/10}%;top:${s/5.6}%`,"aria-label":i?n.name:`Not open yet`,onclick:()=>e.pick(n)},L(`i`,null,ct(i?n.type===`raid`?`castle`:`shield`:`lock`)),L(`b`,null,`${r+1}`),L(`span`,null,i?n.name:`?`),a?xt(a):null)});return L(`div.page.map`,null,L(`div.chart`,null,function(){let e=ae.map(e=>wt[e.id]),t=e.map(([t,n],r)=>r?`Q${(t+e[r-1][0])/2+(r%2?26:-26)} ${(n+e[r-1][1])/2-24} ${t} ${n}`:`M${t} ${n}`).join(``);return tt(`<defs><radialGradient id="ld" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#f4dfae"/><stop offset="1" stop-color="#d9b678"/></radialGradient><radialGradient id="se" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#9fc9c6"/><stop offset="1" stop-color="#6fa3ac"/></radialGradient></defs>
    <rect width="1000" height="560" fill="url(#se)"/>
    <g fill="none" stroke="#4f8894" stroke-width="16" opacity=".25" stroke-linejoin="round"><use href="#eu"/><use href="#af"/></g>
    <g fill="url(#ld)" stroke="#7a5228" stroke-width="3" stroke-linejoin="round">
      <path id="eu" d="M-5 118C24 112 40 122 62 132 84 140 108 126 122 112 134 92 160 84 186 88 214 92 238 78 268 72 292 66 304 48 330 44 340 24 352 10 362-5H1005V565H886C872 520 862 470 846 424 838 398 812 386 782 388 748 392 722 384 700 372 676 362 664 348 668 326 674 308 690 298 706 290 690 282 664 286 644 278 632 272 620 280 616 294 622 312 626 334 618 356 614 376 602 386 590 380 576 372 570 350 560 332 546 308 528 286 510 268 494 252 478 240 460 236 446 234 440 244 446 258 458 280 484 298 504 316 516 328 512 342 500 336 494 352 490 368 476 376 466 372 470 356 468 340 446 320 420 298 398 272 384 252 366 240 344 246 320 256 296 258 280 270 262 286 260 312 244 334 226 358 190 372 156 366 120 360 96 374 66 352 44 334 52 296 48 262 56 240 92 240 124 236 150 226 146 196 126 176 104 160 62 160 34 152 14 148 4 146-5 146Z"/>
      <path id="af" d="M-5 446C60 424 126 436 186 424 254 412 318 402 368 402 396 402 406 418 400 434 412 456 452 462 494 464 546 468 566 446 606 452 664 462 722 474 792 466 842 462 868 492 886 565H-5Z"/>
      <path d="M418 384c16-8 38-8 50-4-2 12-10 20-22 22-14-2-24-8-28-18zM330 300c10-6 16 4 14 18s-10 28-16 22-8-30 2-40zM640 412c18-6 40-4 52 0-14 8-40 10-52 0zM770 420c12-8 28-8 36-4-8 10-24 14-36 4z"/>
      <path d="M150 20c14-14 34-18 48-8s8 26-4 40-34 18-46 10-10-30 2-42z"/>
    </g>
    ${[[250,120],[276,134],[300,118],[170,140],[196,124],[540,150],[566,164],[590,146],[640,96],[460,120],[486,108],[664,210],[96,300],[120,316]].map(([e,t])=>Tt(e,t)).join(``)}
    ${Et(330,198,1,!0)}${Et(410,210,.9,!0)}${Et(436,198,.75,!0)}${Et(560,236,.8)}${Et(800,230,1.1)}${Et(836,246,.9)}${Et(700,80,1)}${Et(790,92,1.2)}${Et(480,36,1,!0)}${Et(520,50,.8,!0)}${Et(160,500,1)}${Et(200,516,.8)}${Et(860,180,1)}
    ${nn(690,520,1.1)}${nn(664,528,.7)}${nn(800,530,.8)}
    ${[[100,400],[300,370],[540,400],[620,430],[730,430],[20,60],[70,210],[256,30],[560,300],[430,330]].map(([e,t])=>en(e,t)).join(``)}${tn(250,384)}${tn(532,432)}
    <path d="${t}" fill="none" stroke="#9c1a16" stroke-width="3.500" stroke-dasharray="3 10" stroke-linecap="round" opacity=".8"/>
    <g transform="translate(930 90)" stroke="#6a4520" stroke-width="1.500"><circle r="30" fill="#f4dfae"/><path d="M0-40 7 0 0 40-7 0z" fill="#9c1a16"/><path d="M-40 0 0-7 40 0 0 7z" fill="#e0ac3c"/></g>
    <rect x="6" y="6" width="988" height="548" fill="none" stroke="#7a4a20" stroke-width="6"/><rect x="14" y="14" width="972" height="532" fill="none" stroke="#e0ac3c" stroke-width="2"/>`,`0 0 1000 560`,`land`)}(),...n),L(`div.bar1`,null,L(`button.btn2.quiet`,{type:`button`,onclick:e.back},`Back`),L(`div.rank`,null,ct(e.reign?`crown`:`eagle`),e.rank),L(`div.gold`,null,ct(`coin`),String(e.gold))),L(`div.bar2`,null,e.reign&&e.best?L(`div.best`,null,`Record: ${e.best} ${e.best===1?`wave`:`waves`}`):null,L(`button.btn2${e.news?`.new`:``}`,{type:`button`,onclick:e.armory},`Armory`),t&&se(t.id,e.won)?L(`button.go`,{type:`button`,onclick:()=>e.pick(t)},`Next battle`):null,e.reign?L(`button.go`,{type:`button`,onclick:e.reign},`Defend your kingdom`):null))}({rank:cn(Q),best:Q.best[Q.hard?`hard`:`normal`],reign:Q.king?ux(()=>_x(k(Math.floor(Math.random()*4)))):null,won:Q.stars,gold:Q.gold,news:pt(Q).length>0,pick:e=>ux(()=>_x(e))(),armory:ux(()=>gx()),back:ux(px)})))}function gx(){fx(`hall`),(C8??=new eb(g8.renderer,h8())).dress(h8()),lx(function(e,t,n){let r=n.first??`weapon`,a=c(r,e.worn,e.owned),o=L(`div.gold`),s=L(`div.tabs`,{role:`tablist`}),l=L(`div.wares`),d=L(`div.about`),h=L(`div.power`),g=()=>u(e.worn,e.owned);function _(){o.replaceChildren(ct(`coin`),String(e.gold));let h=pt(e);s.replaceChildren(...[...re,`army`].map(e=>L(`button.tab${h.some(t=>t.slot===e)?`.new`:``}`,{type:`button`,role:`tab`,"aria-selected":String(e===r),"aria-label":lt[e][0],onclick:()=>v(e)},ct(lt[e][1])))),r===`army`?(l.className=`wares troops`,l.replaceChildren(...Object.keys(f).map(r=>{let i=f[r],a=m(e.army,r),o=p(e.army,r);return L(`div.troop`,null,ct(dt[r]),L(`div`,null,L(`h3`,null,`${i.name}: ${e.army[r]}`),L(`p`,null,i.text),L(`div.pips`,{"aria-hidden":`true`},...i.prices.map((e,t)=>L(t<o?`i.on`:`i`)))),a===null?L(`button.btn2`,{type:`button`,disabled:!0},`Full`):L(`button.btn2`,{type:`button`,disabled:e.gold<a,"aria-label":`${i.name} for ${a} gold`,onclick:()=>{e.gold<a||(e.gold-=a,e.army[r]+=i.add,n.keep(),n.sound(`horn`),t.cheer(`cape`),_())}},ct(`coin`),String(a)))})),d.replaceChildren(L(`div`,null,L(`h3`,null,`${e.army.legion+e.army.archers+e.army.riders} soldiers follow you`),L(`p`,null,`New soldiers join you in the next battle.`))),b(g(),g())):function(){var o;let s=r,f=c(s,e.worn,e.owned),p=l.scrollTop;l.className=`wares`,l.replaceChildren(...i.filter(t=>t.slot===s&&(t.need!==`king`||e.king)).map(r=>{let i=y(r),o=ft(r,e);return L(`button.ware${r===a?`.on`:``}${o?``:`.shut`}`,{type:`button`,"aria-label":r.name,"aria-pressed":String(r===a),onclick:()=>{a=r,n.sound(`click`),t.dress(et(e.worn,e.owned,r)),_()}},L(`img`,{src:t.picture(r),alt:``,draggable:!1}),L(`span`,null,r.name),r===f?L(`em.worn`,null,`Worn`):i?L(`em`,null,`Yours`):o?L(`em.price${r.price>e.gold?`.poor`:``}`,null,ct(`coin`),String(r.price)):L(`em`,null,ct(`lock`)))})),l.scrollTop=p;let m=y(a),h=ft(a,e),v=g(),C=u({...e.worn,[a.slot]:a.id},[...e.owned,a.id]),w=a===f?L(`button.btn2`,{type:`button`,disabled:!0},`You wear it`):m?L(`button.go`,{type:`button`,onclick:x},`Wear it`):h?L(`button.go`,{type:`button`,disabled:e.gold<a.price,onclick:S},e.gold<a.price?`You need ${a.price-e.gold} more gold`:`Buy for ${a.price}`):L(`p.need`,null,`Win “${oe(a.need).name}” first.`);d.replaceChildren(L(`div`,null,L(`h3`,null,a.name),L(`p`,null,a.power?ut[a.power]:(o=a,[o.dmg?`Strength ${o.dmg}`:``,o.hp?`Life +${o.hp}`:``,o.guard?`Block ${o.guard}`:``,o.fury?`Fury fills ${Math.round(o.fury*100)}% faster`:``,o.speed?`Speed ${o.speed}`:``,o.trample?`Ride over enemies: +${o.trample}`:``].filter(Boolean).join(` · `)||(o.slot===`color`?`For your crest, tunic, and shield`:`Good and simple`)))),w),b(v,C)}()}function v(i){r=i,n.sound(`click`),i!==`army`&&(a=c(i,e.worn,e.owned),e.seen.push(...pt(e).filter(e=>e.slot===i).map(e=>e.id)),n.keep()),t.focus(i),t.dress(et(e.worn,e.owned)),_(),l.scrollTop=0}let y=t=>e.owned.includes(t.id)||t.price===0&&ft(t,e);function b(e,t){let n=(e,t,n,r,i)=>L(`div`,{title:t,"aria-label":`${t} ${Math.round(r*10)/10}`},ct(e),L(`div.meter`,null,L(`i${r>n?`.up`:r<n?`.down`:``}`,{style:`width:${Math.min(100,Math.max(n,r)/i*100)}%`}),L(`b`,{style:`width:${Math.min(100,Math.min(n,r)/i*100)}%`})));h.replaceChildren(n(`heart`,`Life`,e.maxHp,t.maxHp,290),n(`sword`,`Strength`,e.dmg,t.dmg,46),n(`shield`,`Block`,e.guard,t.guard,160),n(`horse`,`Speed`,e.horseSpeed-9,t.horseSpeed-9,8),n(`fury`,`Fury`,e.furyGain,t.furyGain,1.9))}function x(){e.worn[a.slot]=a.id,n.keep(),n.sound(`equip`),t.dress(et(e.worn,e.owned)),t.cheer(a.slot),_()}function S(){e.gold<a.price||y(a)||!ft(a,e)||(e.gold-=a.price,e.owned.push(a.id),n.sound(`buy`),x())}let C=L(`div.fitting`),w=-1,T=0;C.addEventListener(`pointerdown`,e=>{w=e.pointerId,T=e.clientX;try{C.setPointerCapture(e.pointerId)}catch{}}),C.addEventListener(`pointermove`,e=>{e.pointerId===w&&(t.turn((e.clientX-T)*.011),T=e.clientX)});for(let e of[`pointerup`,`pointercancel`])C.addEventListener(e,()=>{w=-1});let E=L(`div.page.armory`,null,C,L(`div.shop`,null,L(`div.head`,null,L(`button.btn2.quiet`,{type:`button`,onclick:n.back},`Back`),L(`h2`,null,`Armory`),o),s,l,d,h));return v(r),E}(Q,C8,{back:ux(hx),keep:dx,sound:e=>{m8.wake(),m8.fx(e)}})),T8=`shop`}function _x(e){lx(function(e,t,n){return bt(L(`h2`,null,e.name),L(`p`,null,`“${e.words}”`),t?xt(t):null,e.type===`endless`?null:St(e),L(`div.btns.center`,null,yt(`Back`,n.back,`btn2.quiet`),yt(e.type===`raid`?`Attack!`:`To the walls!`,n.go,`go`)))}(e,Q.stars[e.id]??0,{back:ux(hx),go:ux(()=>yx(e))}))}function vx(e){lx(function(e,t){let n=(n,r,i,a)=>{let o=L(`input`,{type:`range`,min:r,max:i,step:.05,"aria-label":a});return o.value=String(e[n]),o.addEventListener(`input`,()=>{e[n]=Number(o.value),t.change()}),o},r=(e,n,r)=>{let i=L(`div.seg`),a=()=>i.replaceChildren(...e.map(([e,i])=>L(`button`,{type:`button`,"aria-pressed":String(n()===i),onclick:()=>{r(i),t.change(),a()}},e)));return a(),i},i=!1,a=L(`button.btn2.quiet`,{type:`button`,onclick:()=>{i?t.wipe():(i=!0,a.textContent=`Really delete everything?`)}},`Delete progress`);return bt(L(`h2`,null,`Settings`),L(`div.set`,null,`Battles`,r([[`Normal`,!1],[`Hard`,!0]],()=>e.hard,t=>{e.hard=t}),`Sound`,n(`sound`,0,1,`Sound`),`Music`,n(`music`,0,1,`Music`),`Camera speed`,n(`sens`,.3,2.5,`Camera speed`),`Shaking`,r([[`On`,!0],[`Off`,!1]],()=>e.shake,t=>{e.shake=t})),L(`dl.keyshelp`,null,...[[`W A S D, mouse`,`Move and look`],[`Left click or J`,`Sword`],[`Right click, Shift or K`,`Shield`],[`Space`,`Roll, or jump on the horse`],[`F`,`Throw a spear`],[`R`,`Fury of Rome`],[`E`,`Horse, or a machine`],[`Q or 1, 2, 3`,`Orders for your army`]].flatMap(([e,t])=>[L(`dt`,null,e),L(`dd`,null,t)])),L(`div.btns.center`,null,a,yt(`Done`,t.back)))}(Q,{change:dx,back:ux(e),wipe:()=>{Object.assign(Q,h()),dx(),m8.fx(`no`),px()}}))}function yx(e){if(S8=e,b8=null,$=new ye(e,{hero:u(Q.worn,Q.owned),army:{...Q.army},hard:Q.hard,seed:Date.now()}),g8.load($,h8()),Sx={gold:0,kills:0,best:Q.best[$.hard?`hard`:`normal`]},lx(null),v8.reset(),fx(`play`),m8.setMood(`battle`),m8.fx(`horn`),_8.order=`follow`,ax=ix=0,ex=tx=0,rx=cx=0,e.type===`endless`?!Q.best.normal&&!Q.best.hard:!Q.stars[e.id])for(let[t,n]of e5[e.id]??[])v8.tell(t,n)}function bx(){y8===`play`&&($.phase===`play`?(fx(`pause`),m8.fx(`click`),xx()):Tx())}function xx(){var e;lx((e={go:ux(()=>{lx(null),fx(`play`)}),again:ux(()=>{S8.type===`endless`&&Cx(),yx(S8)}),settings:ux(()=>vx(xx)),quit:ux(()=>{S8.type===`endless`?wx():hx()})},bt(L(`h2`,null,`Pause`),L(`div.btns.center`,null,yt(`Go on`,e.go,`go`)),L(`div.btns.center`,null,yt(`Start again`,e.again,`btn2.quiet`),yt(`Settings`,e.settings,`btn2.quiet`),yt(`Leave the battle`,e.quit,`btn2.quiet`)))))}var Sx={gold:0,kills:0,best:0};function Cx(){let e=$.hard?`hard`:`normal`,t=$.wave+ +!$.waveOn,n=te(t,$.hard),r=t>Sx.best,i=$.gold+n;return Q.best[e]=Math.max(Q.best[e],t),Q.gold+=i-Sx.gold,Q.kills+=$.kills-Sx.kills,Sx.gold=i,Sx.kills=$.kills,dx(),{waves:t,gift:n,best:Q.best[e],record:r}}function wx(){let{waves:e,gift:t,best:n,record:r}=Cx();lx(function(e,t,n,r,i,a){return bt(L(`h2`,null,e.phase===`lost`?e.king.hp<=0?`The eagle has fallen`:`The king has fallen`:`Your reign is over`),L(`div.waves`,null,L(`b`,null,String(t)),t===1?`wave beaten`:`waves beaten`),i&&t>0?L(`p.unlock`,null,`New record!`):L(`p`,null,`Your record is ${r}. Stand up and defend your kingdom again!`),L(`div.facts`,null,`Enemies beaten`,L(`b`,null,String(e.kills)),`Time`,L(`b`,null,`${Math.floor(e.t/60)}:${String(Math.floor(e.t%60)).padStart(2,`0`)}`),`Gold found`,L(`b`,null,String(e.gold)),`Gift of Rome`,L(`b`,null,String(n)),L(`span.sum`,null,`Your gold`),L(`b.sum`,null,`+${e.gold+n}`)),L(`div.btns.center`,null,yt(`Armory`,a.armory,`btn2.quiet`),yt(`Map`,a.next,`btn2.quiet`),yt(`Defend again`,a.again,`go`)))}($,e,t,n,r,{next:ux(hx),armory:ux(gx),again:ux(()=>yx(k(Math.floor(Math.random()*4))))})),fx(`end`),r&&e>0&&m8.fx(`record`)}function Tx(){if(S8.type===`endless`){wx();return}let e=$.phase===`won`,t=e?N(S8,!!Q.stars[S8.id],$.hard):0,n=pt(Q);Q.gold+=e?$.gold+t:Math.floor($.gold/2),Q.kills+=$.kills,e&&(Q.stars[S8.id]=Math.max(Q.stars[S8.id]??0,$.stars()),S8.type===`raid`&&Q.castles++),dx();let r=pt(Q).filter(e=>!n.includes(e));lx(function(e,t,n,r){let i=e.phase===`won`,a=`${Math.floor(e.t/60)}:${String(Math.floor(e.t%60)).padStart(2,`0`)}`;return bt(L(`h2`,null,i?`Victory!`:`The battle is lost`),i?xt(e.stars(),!0):L(`p`,null,`Rome was not built in a day. You keep half of the gold that you found.`),i?St(e.m,e):null,L(`div.facts`,null,`Enemies beaten`,L(`b`,null,String(e.kills)),`Time`,L(`b`,null,a),`Gold found`,L(`b`,null,String(i?e.gold:Math.floor(e.gold/2))),...i?[`Reward of the king`,L(`b`,null,String(t))]:[],L(`span.sum`,null,`Your gold`),L(`b.sum`,null,`+${i?e.gold+t:Math.floor(e.gold/2)}`)),n.length?L(`p.unlock`,null,`New in the armory: ${n.join(`, `)}`):null,L(`div.btns.center`,null,yt(i?`Play again`:`Try again`,r.again,`btn2.quiet`),yt(`Armory`,r.armory,`btn2.quiet`),yt(`Go on`,r.next,`go`)))}($,t,r.map(e=>e.name),{next:ux(hx),armory:ux(gx),again:ux(()=>yx(S8))})),fx(`end`)}var Ex=[{touch:`Put your left thumb on the screen and walk to your horse.`,keys:`Walk with W, A, S, D. Look around with the mouse.`,done:e=>E(e.hero.x,e.hero.z,0,-76)>2.5||e.mounted},{touch:`Touch the horse button to ride.`,keys:`Press E near the horse to ride.`,done:e=>e.mounted},{touch:`Gallop right into the bandits!`,keys:`Gallop right into the bandits!`,done:e=>e.kills>0||e.hero.z>-40},{touch:`Tap the sword. Three quick blows make a strong one.`,keys:`Click to swing the sword. Three quick blows make a strong one.`,done:e=>e.kills>2},{touch:`Hold the shield. Block just before a blow lands for a perfect block.`,keys:`Hold the right mouse button to block. Block just before a blow lands for a perfect block.`,done:e=>e.hero.blocking},{touch:`Touch the flag to give an order: follow, charge, or shield wall.`,keys:`Press Q to give an order: follow, charge, or shield wall.`,done:e=>e.order!==`follow`},{touch:`Break the gate with your sword. Your men help you!`,keys:`Break the gate with your sword. Your men help you!`,done:e=>e.broken>0}],e5={gauls:[[`Stay near the battering ram. It rolls only when no enemy is close to it.`],[`A soldier with a big shield? Your third blow breaks his guard!`]],night:[[`The big bows beside the gate are yours. Go near one and touch its button.`,`The big bows beside the gate are yours. Go near one and press E.`],[`Hit the red pots when enemies stand near them. Boom!`]],carthage:[[`Elephants stamp on the red circle. Leave it quickly, and then hit back!`]],egypt:[[`Archers stand on the walls. Throw your spears at them!`]],siege:[[`Destroy the catapults first. Their rocks break the gate.`]],sparta:[[`Spartans hide behind big shields. Ride into them, or use your third blow.`]],vikings:[[`Ragnar is slow. Roll away when he jumps, and then hit him.`]],persia:[[`Fight on your horse. The shah is too fast for your feet.`]],forever:[[`The golden eagle stands in your castle. When it falls, your reign ends.`],[`After each wave you choose a gift from Rome.`]],dark:[[`Keep your fury for Malachar. When it burns, nobody can hurt you.`]]},t5={gatebreak:`gatebreak`,bossdown:`boom`,reinforce:`horn`,waveclear:`cheer`,wave:`horn`,flag:`horn`,won:`win`,lost:`lose`,respawn:`horn`,trample:`heavy`,dismount:`land`};function n5(e){if(g8.react(e),y8===`menu`)return;v8.react(e,$);let t=x((E(e.x,e.z,$.hero.x,$.hero.z)-6)/45,0,1);e.k===`waveclear`&&S8.type===`endless`&&Cx(),e.k===`coin`&&sx++,(e.k!==`hit`||e.s!==`n`)&&e.k!==`roar`&&m8.fx(t5[e.k]??e.k,t,e.k===`coin`?sx:e.k===`order`?e.s===`charge`?1:e.s===`wall`?2:0:e.n),e.k===`roar`&&m8.fx(`roar`,e.n?.55:0),(e.k===`heavy`||e.k===`trample`)&&(ex=Math.max(ex,.045)),e.k===`parry`&&(ex=.1),e.k===`bossdown`&&(tx=1.1,m8.setMood(`battle`),m8.fx(`cheer`)),e.k===`bossin`&&m8.setMood(`boss`),(e.k===`won`||e.k===`lost`)&&m8.setMood(`win`),e.k===`order`&&(_8.order=$.order)}var r5=performance.now();function i5(e){requestAnimationFrame(i5);let t=Math.min(.1,(e-r5)/1e3);if(r5=e,t<=0)return;let n=t;if(ex>0?(ex-=t,n*=.05):tx>0&&(tx-=t,n*=.3),y8===`menu`)ox+=t,g8.yaw=Math.PI*.2+ox*.07,g8.pitch=.24,g8.zoom=1.75,a5(n,()=>b8.think($,1/60)),($.phaseT>5||$.t>170)&&px();else if(y8===`play`||y8===`end`&&!x8){g8.zoom=1,g8.yaw-=_8.dx,g8.pitch=x(g8.pitch+_8.dy,$.at?-.3:-.12,1.15),_8.dx=_8.dy=0,_8.idle>(_8.touch?.7:3)&&g8.follow(t,$.mounted?2.1:1.1);let e=_8.read(t,g8.yaw,$.at?x(.32-g8.pitch,-.12,.45):g8.pitch);a5(n,()=>{if(b8)return b8.think($,1/60);let t={...e};return Object.assign(e,{dodge:!1,pilum:!1,fury:!1,use:!1,order:null}),t}),function(e){if(S8.id!==`bandits`||(Q.stars.bandits??0)>0||ix>=Ex.length)return;let t=Ex[ix];t.done($)?(ix++,ax=0):(ax-=e)<=0&&!v8.telling&&(v8.tell(t.touch,t.keys),ax=13)}(t),$.mounted&&$.hero.y<.05&&(nx+=$.horse.speed*n*.42)>1&&(nx=0,m8.fx(`hoof`)),v8.update($,g8,t),$.offer&&!x8&&(cx+=t)>1.2&&(cx=0,fx(`boon`),lx(function(e,t,n,r){let i=5-t%5;return L(`div.page.veil.boons`,null,L(`div.gifts`,null,L(`h2`,null,`Wave ${t} beaten!`),L(`p`,null,i===1?`A chief leads the next wave. Choose a gift from Rome.`:`Choose a gift from Rome.`),L(`div.cards`,null,...e.map((e,t)=>L(`button.card`,{type:`button`,style:`animation-delay:${.1+t*.1}s`,onclick:()=>r(e.id)},L(`i`,null,ct(Ct[e.id])),L(`b`,null,e.name),L(`span`,null,e.text),n[e.id]?L(`em`,null,`You have ${n[e.id]}`):null)))))}($.offer,$.wave+1,$.taken,e=>{$.take(e),m8.fx(`click`),lx(null),fx(`play`)}))),$.phase!==`play`&&(rx+=t)>($.phase===`won`?3.4:2.2)&&!x8&&Tx()}y8===`hall`?T8===`shop`?C8.render(t,.56):T8===`throne`&&w8.render(t):y8!==`pause`&&g8.render(n)}function a5(e,t){let n=Math.max(1,Math.ceil(e/(1/45)));for(let r=0;r<n;r++)$.step(e/n,t());for(let e of $.events)n5(e);$.events.length=0}for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>m8.wake(),{capture:!0});document.addEventListener(`visibilitychange`,()=>{document.hidden?(S8.type===`endless`&&(y8===`play`||y8===`pause`||y8===`boon`)&&Cx(),bx(),m8.pause(!0)):m8.pause(!1)}),document.addEventListener(`gesturestart`,e=>e.preventDefault()),dx(),px(),requestAnimationFrame(e=>{r5=e,i5(e),f8(`loading`).classList.add(`off`)}),`serviceWorker`in navigator&&(E8=function(e,t){let n=navigator.serviceWorker,r=!!n.controller,i=!1,a=()=>{i&&!t()&&(i=!1,location.reload())};return n.addEventListener(`controllerchange`,()=>{r?(i=!0,a()):r=!0}),n.register(e,{updateViaCache:`none`}).then(e=>{let t=()=>{document.hidden||e.update().catch(()=>void 0)};document.addEventListener(`visibilitychange`,t),setInterval(t,12e5)}).catch(()=>void 0),{check:a}}(`./sw.js`,()=>y8!==`menu`&&!(y8===`hall`&&!T8))),window.game={world:()=>$,state:()=>y8,start:e=>yx(e===`forever`?k():ae.find(t=>t.id===e)),robot:e=>{b8=e?new ue:null},win:()=>{let e=new ue;for(;$.phase===`play`&&$.t<1500;)$.offer&&$.take($.offer[0].id),$.lives<2&&($.lives=2),$.step(1/60,e.think($,1/60)),$.events.length=0},save:Q};