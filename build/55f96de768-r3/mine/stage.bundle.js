import{$ as He,A as Qe,C as et,F as tt,G as ot,H as at,I as rt,J as it,K as st,L as he,M as nt,N as ae,O as lt,P as Ce,Q as ct,R as ft,S as kt,T as dt,U as D,V as me,W as re,Y as yt,Z as ht,_ as mt,aa as je,b as Oe,ba as wt,c as Pe,ca as pt,da as xt,ea as Ze,f as de,i as oe,j as Ne,l as Ye,n as Fe,o as We,p as Ue,q as ye,v as $e,x as Je}from"./shared.bundle.js?v=ark-skin-1";var{sin:m,cos:Gt,abs:W,min:A,max:se,PI:X}=Math,ut=40,F=(e,t=0,a=1)=>A(a,se(t,e)),Kt=e=>e*e*(3-2*e),R=(e,t,a=.35)=>Kt(F((e-t)/a)),L=(e,t,a)=>e>=t&&e<a,Mt=-10*D,n={type(e,t){e.rx=-1.05+m(t*17)*.12,e.lx=-1.05-m(t*17)*.12,e.rz=.22,e.lz=-.22,e.hx=.3,e.look=0},face(e,t,a=1.05){e.yaw=Math.sign(t-e.x)*a,e.look=.15},click(e,t,a){let o=(t-a+.22)/.44;o>0&&o<1&&(e.rx=-1.5-m(o*X)*.55,e.twist=m(o*X)*.25)},reach(e){e.rx=-1.35,e.hx=.25},wave:re.waveHard,cheer:re.cheer,dance:re.dance,nod(e,t){e.hx=m(t*8)*.22},refuse(e,t){e.hy=m(t*9)*.5,e.look=0},shrug(e,t){e.rx=e.lx=-.75,e.rz=-.75,e.lz=.75,e.hz=m(t*2)*.12+.12},sad(e){e.hx=.5,e.lean=.16,e.look=0,e.rx=e.lx=-.12},proud(e){e.rx=e.lx=-.95,e.rz=.85,e.lz=-.85,e.hx=-.12},ear(e,t){e.rx=-2.3,e.rz=.42,e.hz=-.1,e.hx=m(t*3)*.06},talk(e,t){n.ear(e,t),e.lx=-.7+m(t*5)*.35,e.lz=.3,e.hx=m(t*6)*.12},read(e,t){e.rx=e.lx=-1.2,e.rz=.3,e.lz=-.3,e.hx=.3,e.hy=m(t*3)*.16,e.look=0},sit(e,t){e.y=Mt,e.rl=-1.45,e.ll=-1.5,e.rx=e.lx=-.35,e.hz=m(t*1.6)*.07},nap(e,t){n.sit(e,t),e.hx=.42,e.hz=.28,e.lean=.08+m(t*1.5)*.025,e.closed=!0,e.look=0},beckon(e,t){e.rx=-1.5-W(m(t*6))*.9}},De=(e,t,a,o,r,s,x)=>{let u=t[a];o>r&&(u.x=s,u.z=x,u.warp=!0),u.show=o<r?1-R(o,r-.3,.3):R(o,r+.12,.3),e.once(`out${a}`,o,r-.25,()=>e.puff(u.x,u.z)),e.once(`in${a}`,o,r+.12,()=>e.puff(s,x))},Le=(e,t)=>{t%1.1<.75&&e.over("SleepyyTeddy","bang")},ie=(e,t,a)=>{Object.assign(e.XdodaX,{x:-2.5,z:.2}),Object.assign(e.Cluft,{x:2.5,z:.2}),Object.assign(e.HogSqueezer1ST,{x:4.9,z:-1.3}),t.prop("chest",0,-.1),n.face(e.XdodaX,0,.75),n.face(e.Cluft,0,.75),e.HogSqueezer1ST.yaw=-.5,a&&t.icon("lock",0,3.1,0,1)},I=(e,t=!1,a=null)=>{Object.assign(e.Drastic_MC,{x:-3.1,z:.3,yaw:.5}),Object.assign(e.KcinXavi,{x:3.1,z:.3,yaw:-.5}),t&&a.prop("bed",-3.3,-1.5)},ge=e=>{Object.assign(e.frangona,{x:-2.9,yaw:.35}),Object.assign(e.SleepyyTeddy,{x:2.9,yaw:-.35})},we=e=>{Object.assign(e.Skibze,{x:-2.9,yaw:.6}),Object.assign(e.Badrinio,{x:2.9,yaw:-.6})},bt=(e,t,a,o)=>{let r=F((t-.45)/.95);return t>.2&&r<1&&e.item("letter",a+(o-a)*r,2.3+m(r*X)*1.9,.7,r*X*4),r===1},zt=(e,t)=>{Object.assign(e.Zaynom,{x:-2.4,z:.4,yaw:.6}),Object.assign(e["8xR"],{x:1.9,z:.6,yaw:-.2}),t.prop("jukebox",-.4,-.1)},St=e=>{Object.assign(e.Veamoth,{x:0,z:.7}),Object.assign(e.RetakeEden,{x:2.6,z:.1,yaw:-.15}),Object.assign(e.stupdity503,{x:-2.6,z:.1,yaw:.15})},Ae={chests:{at:[42,47],cast:["XdodaX","Cluft","HogSqueezer1ST"],scenes:{"/cprivate"(e,t,a,o){ie(e,o,t>.5);let r=e.XdodaX,s=e.HogSqueezer1ST;if(t<0)return n.type(r,a);n.click(r,t,.4),o.once("lock",t,.5,()=>o.sparkle(0,3,"gold")),t>.9&&(n.proud(r),r.yaw=.4),t>.7&&(s.x=1.5,s.z=1,s.yaw=-.9,e.Cluft.x=3.6,e.Cluft.z=-.6),L(t,1.8,2.6)&&(n.reach(s),o.shake("chest",a)),t>2.6&&n.refuse(s,a),t>2.6&&n.shrug(s,a)},"/cmodify +"(e,t,a,o){ie(e,o,t<.55);let r=e.XdodaX,s=e.Cluft;if(t<0)return n.type(r,a);n.click(r,t,.4),o.once("key",t,.55,()=>o.sparkle(0,3,"gold")),L(t,.55,1.5)&&o.icon("key",0,3.1,0,.6),t>.9&&(s.x=1.55,n.face(s,0,.8)),t>1.3&&n.reach(s),o.lid(R(t,1.5)),t>1.6&&o.item("diamond",0,2.1+R(t,1.6,.6)*.9,0,a*2),t>2.2&&(n.cheer(s,a),n.nod(r,a))},"/cmodify -"(e,t,a,o){ie(e,o,t>.6);let r=e.XdodaX,s=e.Cluft;if(s.x=1.6,t<0){n.type(r,a),n.reach(s),o.lid(1);return}n.click(r,t,.4),o.lid(1-R(t,.45,.15)),o.once("shut",t,.6,()=>o.sparkle(0,2,"snow")),t<.6&&n.reach(s),t>.6&&(s.x=2.9,s.y=t<.95?m((t-.6)/.35*X)*.5:0),t>1.3&&(n.sad(s),r.yaw=.5,n.proud(r))},"/cremove"(e,t,a,o){ie(e,o,t<.5);let r=e.XdodaX,s=e.Cluft,x=e.HogSqueezer1ST;if(t<0)return n.type(r,a);n.click(r,t,.4),L(t,.5,1.1)&&o.icon("lock",(t-.5)*1.4,3.1-(t-.5)**2*7,.6,1,(t-.5)*4),o.lid(R(t,.9)),t>.9&&(s.x=1.7,x.x=3.5,x.z=.2),t>1.5&&(n.cheer(s,a),n.cheer(x,a),n.wave(r,a),r.yaw=.2)},"/cinfo"(e,t,a,o){ie(e,o,!0);let r=e.Cluft,s=e.XdodaX;if(r.x=1.9,t<0)return n.type(r,a);n.click(r,t,.4),t>.6&&(r.hx=-.25,r.look=0,o.label("XdodaX",0,4.95)),t>1.3&&(s.yaw=.2,n.wave(s,a))}}},travel:{at:[67,51],cast:["Drastic_MC","KcinXavi"],scenes:{"/tpa"(e,t,a,o){I(e);let r=e.Drastic_MC,s=e.KcinXavi;if(t<0)return n.type(r,a);n.wave(r,a),t>.5&&o.over("KcinXavi","question"),t>1&&(s.hz=.25),t>1.9&&n.nod(s,a)},"/tpahere"(e,t,a,o){I(e);let r=e.Drastic_MC,s=e.KcinXavi;if(t<0)return n.type(r,a);n.beckon(r,a),t>.5&&o.over("KcinXavi","question"),t>.8&&(s.rx=-1.5,s.rz=.85,s.hz=.2)},"/tpaccept"(e,t,a,o){I(e);let r=e.KcinXavi,s=e.Drastic_MC;if(t<0){n.type(r,a),n.wave(s,a);return}r.x=1.7,s.yaw=.5,De(o,e,"Drastic_MC",t,.7,-1.1,.3),t>1.4&&(n.cheer(r,a),n.cheer(s,a))},"/tpacancel"(e,t,a){I(e);let o=e.Drastic_MC,r=e.KcinXavi;if(t<0){n.type(o,a),r.hz=.2;return}n.refuse(o,a),o.rz=-.9-m(a*9)*.3,o.lz=.9-m(a*9)*.3,o.rx=o.lx=-.9,t>1&&n.shrug(r,a)},"/sethome"(e,t,a,o){I(e,t>.4,o);let r=e.Drastic_MC;if(t<0)return n.type(r,a);r.x=-1.6,n.face(r,-3.3,.8),o.grow("bed",R(t,.4,.3)),o.once("bed",t,.5,()=>o.sparkle(-3.3,1.6,"gold")),t>.5&&o.icon("house",-3.3,3.5+m(a*3)*.08,-1,1.05),t>1&&(r.yaw=.1,n.cheer(r,a))},"/home"(e,t,a,o){I(e,!0,o);let r=e.Drastic_MC;if(r.x=.9,t<0){n.type(r,a);return}r.yaw=.2,De(o,e,"Drastic_MC",t,.7,-3.2,.1),t>1.2&&(n.sit(r,a),r.y=Mt+.78,r.z=-.35,r.yaw=.15,r.rx=r.lx=.3,o.every("h",.8,()=>o.float("heart",r.x,3.6))),t>1.4&&n.wave(e.KcinXavi,a)},"/back"(e,t,a,o){I(e,!0,o);let r=e.Drastic_MC,s=e.KcinXavi;if(r.x=-1.5,t<0)return n.type(r,a);De(o,e,"Drastic_MC",t,.7,.9,.3),L(t,.9,1.4)&&(s.y=m((t-.9)/.5*X)*.7,s.rz=-1.6,s.lz=1.6),t>1.4&&(r.yaw=.3,n.wave(r,a))}}},calls:{at:[82,54],cast:["frangona","SleepyyTeddy"],scenes:phoneScenes()},messages:{at:[101,54.6],cast:["Skibze","Badrinio"],scenes:textPhoneScenes()},records:{at:[37,54],cast:["Zaynom","8xR"],scenes:{"/cdisc create"(e,t,a,o){zt(e,o);let r=e.Zaynom;if(t<.8&&o.hold("Zaynom","disc"),t<0){n.type(r,a);return}if(t<.8&&(r.rx=-1.5,r.yaw=.9),L(t,.5,1)&&o.item("disc",-1.2+R(t,.5,.5)*.8,2.6-R(t,.7,.3)*.9,.3,a*8),t>1){o.every("n",.32,()=>o.float("note",-.4+(Math.random()-.5)*1.4,2.2));for(let[s,x]of["Zaynom","8xR"].entries())n.dance(e[x],a+s*.6)}},"/cdisc player gui"(e,t,a,o){zt(e,o);let r=e.Zaynom;if(o.hold("Zaynom","disc"),t<0)return n.type(r,a);t<1.5?(r.rx=-1.2,r.hz=.25,r.hx=.2,r.lx=-2.7,r.lz=-.3+m(a*10)*.08,o.over("Zaynom","question")):(n.nod(r,a),r.rx=-1.4,o.over("Zaynom","bulb"))}}},emotes:{at:[53.5,52.5],cast:["Veamoth","RetakeEden","stupdity503"],scenes:{"/sit"(e,t,a,o){if(St(e),t<0)return n.type(e.Veamoth,a);["Veamoth","RetakeEden","stupdity503"].forEach((r,s)=>{let x=.15+s*.5;t>x&&(n.sit(e[r],a+s),o.once(r,t,x+.15,()=>o.sparkle(e[r].x,.3,"snow")))}),t>2.2&&(e.Veamoth.rx=-.3,e.Veamoth.rz=-2.5+m(a*8)*.25)},B(e,t,a){St(e),!(t<0)&&(re.spin(e.stupdity503,t%4.6),t>.4&&n.dance(e.Veamoth,a),t>1&&n.cheer(e.RetakeEden,a))}}},"video-call":{at:[82,54],cast:["video:frangona","video:SleepyyTeddy"],scenes:videoScenes()},"handyphone-map":{at:[65,54],cast:["Fibolino"],scenes:mapScenes()}},V=(e,t,a)=>{let o=He(e,t,a);return o.magFilter=o.minFilter=Oe,o},T=(e,t=e)=>V(8,8,a=>{a.fillStyle=t,a.fillRect(0,0,8,8),a.fillStyle=e,a.fillRect(1,1,6,6)}),pe=(e,t,a)=>V(14,14,o=>{o.fillStyle=e,o.fillRect(0,0,14,14),o.fillStyle=t;for(let r of[4,9])o.fillRect(0,r,14,1);for(let[r,s]of[[3,2],[9,6],[5,11],[11,12],[7,1]])o.fillRect(r,s,2,1);o.fillStyle=a,o.fillRect(0,0,14,1),o.fillRect(0,13,14,1),o.fillRect(0,0,1,14),o.fillRect(13,0,1,14)});function z(e,t,a,o,r=0,s=0,x=0){let u=new $e(e,t,a).translate(r,s+t/2,x),g=u.attributes.normal,b=[];for(let M=0;M<g.count;M+=1)b.push(1,.66,g.getY(M)>.5?1:g.getY(M)<-.5?.5:g.getZ(M)>.5?.95:.7);return u.setAttribute("lit",new Ye(b,3)),new ye(u,[o].flat().length>1?o.map(M=>ae(M)):ae(o))}var ne=(...e)=>{let t=new oe;return t.add(...e),t.scale.setScalar(D),t},Vt={chest(){let e=pe("#a5722c","#7d521c","#2f2010"),t=T("#d8d8d8","#8d8d8d"),a=new oe,o=T("#1c130a");a.position.set(0,10,-7),a.add(z(14,5,14,e,0,0,7),z(2,4,1,t,0,-2,14.5));let r=ne(z(14,10,14,[e,e,o,e,e,e]),a);return r.userData.lid=a,r},bed(){let e=T("#b3262b","#8f1a20"),t=T("#e9edf2","#c3cad6"),a=pe("#6b4a2b","#553920","#3e2916");return ne(z(15,3,25,a,0,2),z(16,4,17,e,0,5,4.5),z(16,4,9,t,0,5,-8.5),z(12,2,6,t,0,9,-9),...[[-6,-11],[6,-11],[-6,11],[6,11]].map(([o,r])=>z(3,2,3,a,o,0,r)))},mailbox(){let e=T("#c2282e","#8f1a20"),t=new oe;t.position.set(5.6,18,0),t.add(z(1,6,1,T("#f2c94c")),z(1,3,4,T("#f2c94c"),0,4,1.5));let a=V(10,10,r=>{r.fillStyle="#c2282e",r.fillRect(0,0,10,10),r.fillStyle="#4b0d11",r.fillRect(2,3,6,2),r.fillStyle="#fff",r.fillRect(3,6,4,2)}),o=ne(z(3,13,3,pe("#6b4a2b","#553920","#3e2916")),z(10,10,14,[e,e,e,e,a,e],0,13),t);return o.userData.flag=t,o},jukebox(){let e=pe("#7a4b30","#5d3722","#3f2416"),t=V(16,16,o=>{o.fillStyle="#3f2416",o.fillRect(0,0,16,16),o.fillStyle="#8a583a",o.fillRect(1,1,14,14),o.fillStyle="#1a0f09",o.fillRect(3,7,10,2)}),a=V(16,16,o=>{o.fillStyle="#3f2416",o.fillRect(0,0,16,16),o.fillStyle="#7a4b30",o.fillRect(1,1,14,14),o.fillStyle="#2a1710",o.fillRect(3,4,10,8),o.fillStyle="#c98b56";for(let r of[4,7,10])o.fillRect(r,5,1,6)});return ne(z(16,16,16,[e,e,t,e,a,e]))}},Et=V(16,16,e=>{for(let t=0;t<16;t+=1)for(let a=0;a<16;a+=1){let o=Math.hypot(a-7.5,t-7.5);o<7.6&&(e.fillStyle=o<1?"#111":o<3.2?"#ff5a4e":(a+t)%5?"#24242c":"#3d3d49",e.fillRect(a,t,1,1))}}),Rt={phone:phoneMesh,earpiece:()=>phoneMesh(true),letter:()=>{let e=V(12,8,t=>{t.fillStyle="#fff8e2",t.fillRect(0,0,12,8),t.fillStyle="#cdbf98";for(let a=0;a<6;a+=1)t.fillRect(a,a*.7,1,1),t.fillRect(11-a,a*.7,1,1);t.fillStyle="#d3242d",t.fillRect(5,4,2,2)});return z(8,5.4,.6,e)},disc:()=>z(8,8,.6,[T("#24242c"),T("#24242c"),T("#24242c"),T("#24242c"),Et,Et]),diamond:()=>z(5,5,5,T("#5ff0e4","#2aa9b0"))},G="#101010",_t={heart:[pt,{k:"#3a0610",r:"#ff2b3d",w:"#ffd9dc"}],zed:[xt,{w:"#eef3ff",k:"#27346f"}],lock:[["..kkkkk..",".kssssSk.",".kskkksk.",".ksk.ksk.","kkkkkkkkk","kyyyyyyyk","kyyykyyok","kyyykyyok","kyyyyyook","kkkkkkkkk"],{k:G,s:"#d5dbe4",S:"#f5f7fa",y:"#ffce3d",o:"#d99516"}],key:[[".kkkk.......","kyyyykkkkkkk","kykkyyyyyyyk","kykkyykkykyk","kyyyyk.kykyk",".kkkk...k.k."],{k:G,y:"#ffd75e"}],question:[[".kkkkk.","kyyyyyk","kykkkyk","kkk.kyk","..kkyyk","..kyykk","..kkkk.","..kyyk.","..kkkk."],{k:G,y:"#ffe27a"}],bang:[["kkkk","kyyk","kyyk","kyyk","kyyk","kkkk","kyyk","kkkk"],{k:G,y:"#ffe27a"}],"text-bubble":[[".kkkkkkk.","kwwwwwwwk","kwkkkwwwk","kwwwwwwwk",".kkkkkkk.",".kwk.....",".kk......"],{k:G,w:"#8adaef"}],note:[["..kkkkk","..kccck","..kckkk","..kck..","kkkck..","kccck..","kccck..","kkkkk.."],{k:G,c:"#6df0ff"}],house:[["....kkk....","...krrrk...","..krrrrrk..",".krrrrrrrk.","krrrrrrrrrk","kkwwwwwwwkk",".kwwkkkwwk.",".kwwkbkwwk.",".kwwkbkwwk.",".kkkkkkkkk."],{k:G,r:"#e0383f",w:"#f4e6c4",b:"#8a5a30"}],bulb:[["..kkkk..",".kyyyyk.","kywyyyyk","kyyyyyyk","kyyyyyyk",".kyyyyk.","..kssk..","..kssk..","...kk..."],{k:G,y:"#ffe14d",w:"#fffbe0",s:"#b9c1cc"}]},Tt={gold:[1,.82,.4],snow:[.75,.85,1],purple:[.78,.35,1]},U=new Map,xe={id:"",cmd:"",u:-1,live:!1},B=null,ue=()=>new Promise(e=>{setTimeout(e,12)});async function Pt(){let e=Object.values(Ae).flatMap(i=>i.cast),[t,a,o,...r]=await Promise.all([at,rt,it,...e.map(i=>yt(stageSkinName(i)))].map(st));await Promise.race([document.fonts.load('32px "Mine"'),new Promise(i=>{setTimeout(i,1500)})]).catch(()=>{});let s=document.createElement("canvas");s.className="screen-stage",s.setAttribute("aria-hidden","true");let x=new et({canvas:s,antialias:!0});x.outputColorSpace=Pe;let u=new Ne,g=new Qe(ut,1.6,.5,600),b={time:4,last:0};await ue();let M=new ot(i=>{for(let l=76;l<87;l+=1)for(let f=50;f<58;f+=1)tt[i.get(l,i.top(l,f),f)][0]==="present"&&i.set(l,i.top(l,f),f,"air")}),Ct=ae(he(t,{mips:4}));g.position.set(66,60,130),g.lookAt(66,50,0);for(let i=0;i<132;i+=12)await ue(),u.add(lt(new ye(Ce(M.mesh(i,A(132,i+12),42,90)),Ct))),x.render(u,g);await ue();let{sky:qe,stars:Ie,moon:ve,clouds:Ht}=ct(a,o),$=new dt(240),jt=ft();u.add(qe,Ie,ve,Ht,$.points,...kt(M,jt));let ze=Object.fromEntries(Object.entries(_t).map(([i,[l,f]])=>[i,{map:wt(l,f),ratio:l[0].length/l.length}]));Object.assign(ze,phoneSprites(),textPhoneSprites(),extrasPhoneSprites());for(let{map:i}of Object.values(ze))i.magFilter=Oe;let Zt=He(64,64,i=>{let l=i.createRadialGradient(32,32,4,32,32,31);l.addColorStop(0,"rgb(8 12 40 / .62)"),l.addColorStop(.55,"rgb(8 12 40 / .34)"),l.addColorStop(1,"rgb(8 12 40 / 0)"),i.fillStyle=l,i.fillRect(0,0,64,64)}),Dt=new Je(2.5,2.1).rotateX(-X/2),Lt={bufferOf:Ce,blockMaterial:ae,pixelTexture:he},At=()=>{let i=new We(new Fe({transparent:!0,depthWrite:!1}));return i.visible=!1,i.renderOrder=5,i},j={};e.forEach((i,l)=>{let f=mt(r[l],Lt),h=new ye(Dt,new Ue({map:Zt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),v=[f.mat.uniforms.map.value,i==="SleepyyTeddy"?he(ht(r[l])):null];j[i]={...f,shadow:h,eyes:v,tag:je(stageSkinName(i)),held:{},pose:null,phase:l*1.37,hx:0,hy:0}});let Ge=Object.fromEntries(Object.entries(Ae).map(([i,l])=>{let f=new oe,[h,v]=l.at,O=(k,w)=>M.ground(Math.floor(h+k),Math.floor(v+w))+1;for(let k of l.cast)f.add(j[k].root,j[k].shadow,j[k].tag);let y=Array.from({length:22},At);return f.add(...y),[i,{...l,X:h,Z:v,root:f,ground:O,base:O(0,0),pool:y,floats:[],props:{},items:{},labels:{},done:new Set,timers:{},cmd:""}]})),c=null,S=null,E=!1,_=!1,le=!1,Z=.025,Se=480,Ee=300,J={},Re={prop(i,l,f){let h=c.props[i]||=Te(Vt[i]());h.visible=!0,h.scale.setScalar(D),h.position.set(c.X+l,c.ground(l,f),c.Z+f)},grow(i,l){c.props[i]?.scale.setScalar(D*se(.001,l*(1+m(l*X)*.25)))},shake(i,l){c.props[i].position.x+=m(l*60)*.05},lid(i){c.props.chest.userData.lid.rotation.x=-i*1.25},flag(i){c.props.mailbox.userData.flag.rotation.x=(1-i)*X/2},item(i,l,f,h,v){let O=c.items[i]||=Te(ne(Rt[i]()));O.visible=!0,O.position.set(c.X+l,c.base+f,c.Z+h),O.rotation.set(0,v,0)},hold(i,l){let f=j[i],h=f.held[l]||=(()=>{let v=Rt[l]();return v.position.set(0,-12,3.4),v.rotation.x=X/2,f.r.add(v),v})();h.visible=!0},icon(i,l,f,h=0,v=1,O=0){let y=c.pool.find(k=>!k.visible);y&&(y.visible=!0,y.material.map=ze[i].map,y.material.opacity=1,y.material.rotation=O,y.position.set(c.X+l,c.base+f,c.Z+h+.6),y.scale.set(v*ze[i].ratio,v,1))},over(i,l){Re.icon(l,J[i].x,me+1.1+Z*10+m(b.time*4)*.07,J[i].z,.95)},label(i,l,f){let h=c.labels[i]||=Te(je(i));h.visible=!0,h.position.set(c.X+l,c.base+f,c.Z+.6)},float(i,l,f){E||c.floats.push({name:i,x:l,y:f,age:0,r:Math.random()})},every(i,l,f){b.time-(c.timers[i]??-9)>=l&&(c.timers[i]=b.time,f())},once(i,l,f,h){l>=f&&!c.done.has(i)&&(c.done.add(i),!E&&l<f+.3&&h())},sparkle(i,l,f){$.burst(new de(c.X+i,c.base+l,c.Z+.5),16,4,Tt[f],.3,6)},puff(i,l){for(let f=0;f<4;f+=1)$.burst(new de(c.X+i,c.base+.5+f*.9,c.Z+l),11,2.6,Tt.purple,.34,0)}},Te=i=>(c.root.add(i),i);function Bt(i,l){let f=b.time;Z=(g.position.z-c.Z)*2*Math.tan(ut/2*X/180)/Ee;for(let y of[c.props,c.items,c.labels])for(let k of Object.values(y))k.visible=!1;for(let y of c.pool)y.visible=!1;c.props.chest&&(c.props.chest.userData.lid.rotation.x=0);for(let y of c.cast){for(let k of Object.values(j[y].held))k.visible=!1;J[y]={...Ze,show:1,warp:!1,closed:!1}}c.scenes[c.cmd](J,l,f,Re);let h=y=>E?1:1-Math.exp(-i*y),v=Se>400;for(let y of c.cast){let k=j[y],w=J[y],q=!k.pose,d=k.pose||={...w},P=w.x-d.x,N=w.z-d.z,C=Math.hypot(P,N),H=E||q||w.warp?C:A(C,i*5.2),ee=H>.001&&H<C;if(C&&(d.x+=P/C*H,d.z+=N/C*H),ee){let p=m(f*13)*.75;w.yaw=Math.atan2(P,N),w.rx=p,w.lx=-p,w.rl=-p,w.ll=p,w.lean=0,w.y=W(p)*.08}if(!E){let p=m(f*1.7+k.phase)*.035;w.rz-=p,w.lz+=p}for(let p in Ze)if(!(p==="x"||p==="z"))if(p==="spin"||p==="yaw"){let _e=w[p]-d[p];d[p]+=Math.atan2(m(_e),Gt(_e))*h(p==="spin"?24:12)}else d[p]+=(w[p]-d[p])*h(p==="y"||p==="rl"||p==="ll"?20:13);d.show=w.show,k.root.visible=k.shadow.visible=d.show>.02,k.tag.visible=k.root.visible&&(v||c.cast.indexOf(y)<2),k.eyes[1]&&(k.mat.uniforms.map.value=k.eyes[w.closed?1:0]);let te=c.ground(d.x,d.z);k.floor=k.floor===void 0||E||w.warp||q?te:k.floor+(te-k.floor)*h(12),k.root.position.set(c.X+d.x,k.floor+d.y,c.Z+d.z),k.root.rotation.set(0,d.yaw+d.spin,d.roll+d.sway,"YXZ"),k.root.scale.set(D*se(.01,d.show),D*(1.5-d.show*.5),D*se(.01,d.show)),k.torso.rotation.set(d.lean,d.twist,0),k.r.rotation.set(d.rx,0,d.rz),k.l.rotation.set(d.lx,0,d.lz),k.rl.rotation.x=d.rl,k.ll.rotation.x=d.ll;let Y=F(Math.atan2(g.position.x-c.X-d.x,g.position.z-c.Z-d.z)-d.yaw,-1,1);k.hy+=(Y*d.look-k.hy)*h(8),k.head.rotation.set(F(d.hx,-1,.8),F(k.hy+d.hy,-1.2,1.2),d.hz,"YXZ"),k.shadow.position.set(c.X+d.x,k.floor+.03,c.Z+d.z),k.shadow.material.opacity=F(1-se(0,d.y)*.5,.2,1)*d.show;let Ve=Z*19;k.tag.scale.set(Ve*k.tag.userData.ratio,Ve,1),k.tag.position.set(c.X+d.x,k.floor+d.y+me+.5,c.Z+d.z+.2)}let O=[];for(let y of c.cast){let k=j[y],{tag:w}=k;if(!w.visible)continue;let q=w.position.clone().setY(k.floor+A(0,k.pose.y)+me+.5).project(g),d=w.scale.x/Z/2+2,P=w.scale.y/Z+2,N=q.x*Se/2,C=q.y*Ee/2,H=0;for(let ee=!0,te=0;ee&&te<6;te+=1){ee=!1;for(let Y of O)W(N-Y.X)<d+Y.half&&W(C+H-Y.Y)<P&&(H=Y.Y+P+.5-C,ee=!0)}O.push({X:N,Y:C+H,half:d}),k.lift=k.lift===void 0||E?H:k.lift+(H-k.lift)*h(9),w.position.y+=k.lift*Z}for(let y of Object.values(c.labels))y.scale.set(Z*22*y.userData.ratio,Z*22,1);c.floats=c.floats.filter(y=>(y.age+=i)<2);for(let y of c.floats){let k=y.age/2;Re.icon(y.name,y.x+m(y.age*3+y.r*6)*.2+(y.name==="zed"?k:0),y.y+k*1.9,.4,(y.name==="zed"?.4+k*.35:.6)*A(1,y.age*6));let w=c.pool.findLast(q=>q.visible);w&&(w.material.opacity=A(1,(1-k)*2.2))}}function Q(i,l){let f=b.time;if(!c.root.parent){for(let h of Object.values(Ge))u.remove(h.root);u.add(c.root)}g.position.set(c.X+(E?0:m(f*.35)*.22),c.base+3.5,c.Z+11.4),g.lookAt(c.X,c.base+2.15,c.Z),g.updateMatrixWorld(),Bt(i,l),$.step(i),qe.position.copy(g.position),Ie.position.copy(g.position),ve.position.copy(g.position).add(new de(60,80,-330)),ve.lookAt(g.position),nt.flicker.value=E?1:1+m(f*9)*.018+m(f*23.7)*.014,x.render(u,g)}function ce(i){let l=i.clientWidth,f=i.clientHeight,h=A(devicePixelRatio||1,1.75);!l||!f||(Se=l,Ee=f,(s.width!==Math.round(l*h)||s.height!==Math.round(f*h))&&(x.setPixelRatio(h),x.setSize(l,f,!1),$.scale.value=f*h,g.aspect=l/f,g.updateProjectionMatrix()))}function Xe(i,l){c=Ge[i],c.cmd=l,c.done.clear()}let Ke=i=>{let l=i.querySelector(".screen-still");l.width=s.width,l.height=s.height,l.getContext("2d").drawImage(s,0,0)};function fe(){S&&(Q(0,Me()),Ke(S),S=null,s.remove())}let Me=()=>xe.live?b.time-xe.from:-1;function qt(i){if(le=!1,!S||_||document.hidden)return;if(i-b.last<12)return ke();let l=A(.05,(i-b.last)/1e3||0);b.last=i,b.time+=l,ce(S),Q(l,Me()),ke()}let ke=()=>{!le&&S&&!_&&(le=!0,requestAnimationFrame(qt))};return document.addEventListener("visibilitychange",()=>{b.last=performance.now(),ke()}),s.addEventListener("webglcontextlost",()=>{S=null,s.remove(),document.documentElement.classList.remove("has-stage")}),{picture:(i,l,f,h)=>{fe(),E=!0,ce(i),Xe(l,f),Q(0,h),Ke(i),E=!1},show(i,l,f,h){S!==i&&(fe(),S=i,i.querySelector(".screen-still").after(s)),Xe(l,f),xe.from=b.time,xe.live=h,le||(b.last=performance.now()),_=!1,ke()},freeze(){_=!0},leave(i){S===i&&fe()},resize(){S&&_&&(ce(S),Q(0,Me()))},moment(i,l,f,h){_=!0,S!==i&&(fe(),S=i,i.querySelector(".screen-still").after(s)),ce(i),Xe(l,f),E=!0,Q(0,h),E=!1}}}function be(e,t){let a=Object.keys(Ae[e]?.scenes??{});return t.startsWith("/cmodify")?t.includes(" -")?"/cmodify -":"/cmodify +":a.filter(o=>t===o||t.startsWith(`${o} `)).sort((o,r)=>r.length-o.length)[0]}window.MineStage={add(e,t,a){let o=document.createElement("canvas");o.className="screen-still",o.setAttribute("aria-hidden","true"),e.prepend(o),U.set(e,{id:t,first:a})},type(e,t){Xt(e,t,!1)},go(e,t){Xt(e,t,!0)},picture(e,t){K=()=>B.picture(e,U.get(e).id,be(U.get(e).id,t),2.4),B&&K()},freeze(){K=null,B?.freeze()},leave(e){Be===e&&(K=Be=null),B?.leave(e)},get theatre(){return B},sceneOf:be};var K=null,Be=null;function Xt(e,t,a){let{id:o}=U.get(e);Be=e,K=()=>B.show(e,o,be(o,t),a),B&&K()}var Nt=()=>Pt().then(async e=>{for(let[t,{id:a,first:o}]of U)await ue(),e.picture(t,a,be(a,o),2.4);B=e,document.documentElement.classList.add("has-stage"),K?.(),addEventListener("resize",()=>e.resize())}).catch(e=>console.error("The village could not be built, so the screens only show text:",e)),Ot=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(Ot.disconnect(),Nt())},{rootMargin:"120px"});addEventListener("DOMContentLoaded",()=>{for(let e of U.keys())Ot.observe(e)});

// HandyPhone illustrations use the same village, item meshes and pixel sprites as the other topics.
// The enlarged phones show the relevant controls, not a capture of any player's screen.
function phoneMesh(heldToEar = false) {
  const rim = T("#344355", "#131621");
  const face = V(7, 12, ctx => {
    ctx.fillStyle = "#15202c"; ctx.fillRect(0, 0, 7, 12);
    ctx.fillStyle = "#58d6cd"; ctx.fillRect(1, 1, 5, 9);
    ctx.fillStyle = "#e3faff"; ctx.fillRect(2, 2, 3, 2); ctx.fillRect(3, 10, 1, 1);
    ctx.fillStyle = "#164a60"; ctx.fillRect(2, 5, 3, 4);
  });
  return z(4.5, 7, 1, [rim, rim, rim, rim, face, face], 0, heldToEar ? -8 : -3);
}
function phoneSprites() {
  const variants = ["home", "number", "dial", "answer", "decline", "end"];
  return Object.fromEntries(variants.map(page => {
    const map = V(29, 49, ctx => {
      const white = "#ecf7ff", dark = "#101720", blue = "#64c9ed", green = "#2fb75a", red = "#ef4558", gold = "#ffd75e";
      function rect(x, y, w, h, color) {
        ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
      }
      function tile(x, y, w, h, color) {
        rect(x + 1, y, w - 2, h, color); rect(x, y + 1, w, h - 2, color);
      }
      function icon(x, y, pixels, color) {
        pixels.forEach((line, j) => [...line].forEach((ch, i) => { if (ch === "#") rect(x+i, y+j, 1, 1, color); }));
      }
      function contact() {
        tile(11, 10, 7, 7, white); tile(8, 18, 13, 5, white);
      }
      function digits() {
        const glyphs = [[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[0,0,3,0,0],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7]];
        rect(1, 24, 27, 9, dark);
        glyphs.forEach((glyph,i) => glyph.forEach((bits,j) => {
          for(let bit=2; bit>=0; bit--) if (bits & (1 << bit)) rect(3 + i*4 - bit,26+j,1,1,white);
        }));
      }
      tile(0, 0, 29, 49, dark); tile(1, 1, 27, 47, "#748394");
      tile(2, 2, 25, 45, "#172331"); tile(3, 5, 23, 38, "#234a65");
      rect(11, 2, 7, 1, "#98b1c0"); rect(11, 44, 7, 1, white);
      const handset = ["##.....","###....","##.....",".#.....","..#..#.","...####","....##."];
      const down = [".#####.","##...##","##...##"];
      if (page === "home") {
        rect(3, 23, 23, 20, "#255870"); rect(3, 32, 23, 11, "#246f75");
        tile(6, 9, 7, 7, blue); tile(16, 9, 7, 7, gold);
        tile(6, 19, 7, 7, "#b192eb"); tile(16, 19, 7, 7, "#eb7f95");
        icon(7, 11, ["#####","#...#","###..",".#..."], white);
        icon(17, 10, [".###.",".###.",".....","#####","#####"], dark);
        icon(7, 20, [".###.","#...#","#.#.#","#...#",".###."], white);
        icon(17, 20, [".#.#.","#####","#####",".###.","..#.."], white);
        tile(8, 28, 13, 13, white); tile(9, 29, 11, 11, green); icon(11, 31, handset, white);
      } else if (page === "number") {
        contact(); digits();
        icon(9, 34, ["...#####...","..#.....#..",".#..###..#.","#...###...#",".#..###..#.","..#.....#..","...#####..."], gold);
      } else if (page === "dial") {
        for (let i=0; i<10; i++) {
          const x = i === 9 ? 12 : 5+i%3*7;
          tile(x, 8+Math.floor(i/3)*6, 5, 5, white);
        }
        icon(19, 26, ["..###",".#..#","#...#",".#..#","..###"], blue);
        tile(4, 33, 21, 9, green); icon(11, 34, handset, white);
      } else {
        contact();
        if (page === "end") {
          for (const [i, h] of [2,4,7,3,5,2,4].entries()) rect(8+i*2, 28-Math.floor(h/2), 1, h, "#76fcab");
          tile(9, 32, 11, 10, red); icon(11, 35, down, white);
        } else {
          for (const x of [10,14,18]) rect(x, 25, 1, 2, white);
          tile(page === "answer" ? 15 : 3, 29, 11, 13, gold);
          tile(4, 30, 9, 11, red); icon(5, 34, down, white);
          tile(16, 30, 9, 11, green); icon(17, 32, handset, white);
        }
      }
    });
    return ["phone-" + page, {map, ratio: 29/49}];
  }));
}
function phoneScenes() {
  const a="frangona", b="SleepyyTeddy";
  function look(person, t) { n.read(person, t); person.rz = .14; }
  function listen(player, t, speaking = false) {
    (speaking ? n.talk : n.ear)(player, t);
    player.rz = .15;
  }
  function draw(page, actor, outcome) {
    return (cast, t, time, fx) => {
      ge(cast);
      const from=cast[a], to=cast[b];
      const opening = t<0 && page==="home";
      if (!opening) fx.icon("phone-" + page, 0, 1.96, 0, 3.35);
      if (page==="home" || page==="number") {
        const player = cast[actor];
        if (opening) n.reach(player);
        else { fx.hold(actor,"phone"); look(player,time); }
        if (page==="home") n.wave(to,time);
        else n.nod(from,time);
        return;
      }
      if (page==="dial") {
        fx.hold(a,t<0 ? "phone" : "earpiece");
        if (t<0) { look(from,time); n.nap(to,time); return; }
        listen(from,time); Le(fx,time);
        if (t<1.5) n.nap(to,time); else { fx.hold(b,"phone"); look(to,time); }
        return;
      }
      if (t<0) {
        fx.hold(a,page==="end" ? "phone" : "earpiece"); fx.hold(b,page==="end" ? "earpiece" : "phone");
        if (page==="end") { look(from,time); listen(to,time,true); }
        else { listen(from,time); look(to,time); Le(fx,time); }
        return;
      }
      outcome(from,to,t,time,fx);
    };
  }
  return {
    Z: draw("home",a),
    "My number": draw("number",b),
    Call: draw("dial",a),
    Answer: draw("answer",b,(from,to,t,time,fx)=>{
      fx.hold(a,"earpiece"); fx.hold(b,"earpiece");
      const turn=t%2.4<1.2;
      listen(to,time,turn); listen(from,time,!turn);
      from.yaw=.3; to.yaw=-.3;
    }),
    Decline: draw("decline",b,(from,to,t,time,fx)=>{
      if (t<.9) { fx.hold(b,"phone"); look(to,time); n.refuse(to,time); }
      else { n.nap(to,time); fx.every("z",.9,()=>fx.float("zed",to.x+.5,3.2)); }
      if (t<.7) { fx.hold(a,"earpiece"); listen(from,time); } else n.sad(from);
    }),
    "Hang up": draw("end",a,(from,to,t,time,fx)=>{
      if (t<.5) { fx.hold(a,"phone"); from.rx=-1; } else n.wave(from,time);
      if (t<.9) { fx.hold(b,"earpiece"); listen(to,time); } else n.wave(to,time+.3);
    })
  };
}

// The phone illustration is schematic, not a capture of an actual conversation.
// Draw the same housing and palette as the call guide, with screen-specific pixel art.
function textPhoneSprites() {
  const variants = ["apps", "new", "sent", "reply"];
  const stencil = {
    chat:["#####","#...#","#...#","#####",".#..."],
    plus:["..#..","..#..","#####","..#..","..#.."],
    plane:["......#","...####","#######","..####.","..###..","..#.#..","....#.."],
    person:[".###.",".###.",".....","#####","#####"],
    handset:["##.....","###....","##.....",".#.....","..#..#.","...####","....##."],
    arrow:["..#..","...#.","#####","...#.","..#.."]
  };
  return Object.fromEntries(variants.map(page => {
    const map = V(29, 49, ctx => {
      const white = "#ecf7ff", dark = "#101720", blue = "#64c9ed", green = "#2fb75a", gold = "#ffd75e";
      function rect(x, y, w, h, color) {
        ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
      }
      function tile(x, y, w, h, color) {
        rect(x + 1, y, w - 2, h, color); rect(x, y + 1, w, h - 2, color);
      }
      function icon(x, y, name, color) {
        stencil[name].forEach((line, j) => [...line].forEach((ch, i) => { if (ch === "#") rect(x+i, y+j, 1, 1, color); }));
      }
      function digits(x,y) {
        const glyphs = [[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7]];
        glyphs.forEach((glyph,i) => glyph.forEach((bits,j) => {
          for(let bit=2; bit>=0; bit--) if (bits & (1 << bit)) rect(x+i*4+2-bit,y+j,1,1,white);
        }));
      }
      tile(0, 0, 29, 49, dark); tile(1, 1, 27, 47, "#748394");
      tile(2, 2, 25, 45, "#172331"); tile(3, 5, 23, 38, "#234a65");
      rect(11, 2, 7, 1, "#98b1c0"); rect(11, 44, 7, 1, white);
      if (page==="apps") {
        rect(3, 23, 23, 20, "#255870"); rect(3, 32, 23, 11, "#246f75");
        tile(4, 7, 11, 11, gold); tile(5, 8, 9, 9, blue); icon(7, 10, "chat", dark);
        tile(16, 9, 7, 7, gold); icon(17, 10, "person", dark);
        tile(6, 20, 7, 7, "#b192eb"); tile(16, 20, 7, 7, "#eb7f95");
        tile(7, 21, 5, 5, white); rect(9, 22, 1, 3, "#6e529f");
        tile(17, 21, 5, 5, white); rect(18, 23, 3, 1, "#a14b65");
        tile(10, 31, 9, 9, green); icon(11, 32, "handset", white);
        return;
      }
      rect(3, 5, 23, 9, "#183246");
      icon(6, 7, "chat", blue); rect(13, 8, 9, 1, white); rect(13, 10, 6, 1, "#85b7cc");
      if (page==="new") {
        // Example input contains six digits without a separator.
        tile(4, 16, 21, 10, dark); icon(12, 18, "plus", gold);
        rect(3, 27, 23, 7, dark); digits(3,28);
        tile(6, 35, 17, 7, blue); icon(12, 36, "arrow", dark);
        return;
      }
      tile(8, 16, 16, 8, "#47afce"); rect(22, 23, 2, 2, "#47afce");
      rect(10, 18, 11, 1, dark); rect(10, 21, 6, 1, dark);
      if (page==="reply") {
        tile(5, 27, 14, 7, white); rect(5, 33, 2, 2, white);
        rect(7, 29, 9, 1, dark); rect(7, 31, 6, 1, dark);
      }
      tile(4, 36, 13, 6, "#172331"); rect(6, 39, 8, 1, "#7f9aa9");
      tile(17, 35, 8, 8, page==="sent" ? gold : blue);
      icon(18, 35, "plane", dark);
    });
    return ["text-phone-"+page, {map, ratio:29/49}];
  }));
}
function textPhoneScenes() {
  const sender="Skibze", friend="Badrinio";
  function holding(fx,cast,name,t,typing=false) {
    const player=cast[name];
    fx.hold(name,"phone");
    (typing?n.type:n.read)(player,t);
    player.rz=.15;
  }
  function step(page,actor) {
    return (cast,t,time,fx) => {
      we(cast);
      const other = actor===sender ? friend : sender;
      if (page==="apps"&&t<0) {
        n.reach(cast[actor]); n.wave(cast[other],time); return;
      }
      const x = actor===sender ? -2.9 : 2.9;
      const progress=F((t-.35)/.9);
      fx.icon("text-phone-"+page,0,1.96,0,3.35);
      holding(fx,cast,actor,time,t<.5&&page!=="apps");
      if (page==="new") { n.nod(cast[other],time); return; }
      if (page==="apps") { n.wave(cast[other],time); return; }
      if (t>=.35&&t<1.25) {
        fx.icon("text-bubble",x*(1-2*progress),2.7+m(progress*X)*1.5,.1,.6);
      }
      if (t>=1.25) {
        holding(fx,cast,other,time+.8);
        fx.over(other,"text-bubble");
        cast[other].hz=-.14;
      }
    };
  }
  return { Z:step("apps",sender), "+ Chat":step("new",sender), Send:step("sent",sender), Reply:step("reply",friend) };
}

// Supplementary HandyPhone scenes; these are schematic illustrations, not player footage.
function extrasPhoneSprites() {
  const views = ["video", "back", "avatar", "selfie", "grid", "route", "share"];
  const variants = Object.fromEntries(views.map(page => {
    const map = V(29, 49, ctx => {
      const white="#ecf7ff", dark="#101720", blue="#64c9ed", green="#2fb75a", gold="#ffd75e", red="#ef4558";
      function rect(x,y,w,h,c) { ctx.fillStyle=c; ctx.fillRect(x,y,w,h); }
      function tile(x,y,w,h,c) { rect(x+1,y,w-2,h,c); rect(x,y+1,w,h-2,c); }
      function pixels(x,y,mask,c) {
        mask.forEach((row,j) => [...row].forEach((bit,i) => { if (bit==="#") rect(x+i,y+j,1,1,c); }));
      }
      function landscape() {
        rect(4,8,21,23,"#42728e"); rect(4,23,21,8,"#cedcf5");
        rect(17,10,3,3,"#fdf0ce");
        for(const [x,y] of [[7,13],[19,15],[12,18]]) {
          rect(x+1,y+6,2,4,"#695744");
          for(let i=0;i<3;i++) { rect(x-i+1,y+i*2,2+i*2,2,"#306961"); rect(x-i+1,y+i*2,1,1,"#bed8e8"); }
        }
      }
      function character(x,y,whole=false) {
        rect(x-2,y+5,12,9,"#273743"); rect(x,y+1,8,8,"#f0bb8d");
        rect(x,y,8,3,"#bd4050"); rect(x-1,y+2,10,1,white);
        rect(x+1,y+4,2,1,dark); rect(x+5,y+4,2,1,dark);
        rect(x+1,y+9,6,2,"#603239");
        if(whole) { rect(x,y+14,3,4,dark); rect(x+5,y+14,3,4,dark); }
      }
      tile(0,0,29,49,dark); tile(1,1,27,47,"#748394");
      tile(2,2,25,45,"#172331"); tile(3,5,23,38,"#234a65");
      rect(11,2,7,1,"#98b1c0"); rect(11,44,7,1,white);
      if (page==="grid" || page==="route") {
        rect(4,8,21,26,"#162c3c");
        for(let x=5;x<25;x+=4) rect(x,8,1,26,"#33546a");
        for(let y=9;y<34;y+=4) rect(4,y,21,1,"#33546a");
        pixels(8,23,["..#..",".###.","#####",".#.#.","#...#"],blue);
        if(page==="route") {
          [[10,21],[12,19],[14,17],[16,15],[18,13]].forEach(([x,y]) => rect(x,y,1,1,white));
          pixels(16,10,[".###.","#####","#####",".###.","..#.."],gold);
        }
        tile(5,36,8,5,page==="route"?gold:"#4694ab"); tile(16,36,8,5,"#295979");
        rect(7,38,4,1,dark); rect(18,38,4,1,white);
        return;
      }
      if (page==="share") {
        [12,20,28].forEach((y,i) => {
          tile(5,y,19,6,i===0?"#46798f":"#1b3546");
          tile(6,y+1,4,4,i===0?gold:"#7f9aa9");
          rect(12,y+2,8,1,white); rect(12,y+4,5,1,"#7399b5");
        });
        tile(5,36,19,6,green);
        pixels(12,36,[".....","...##","..##.","#####","..##.","...##"],dark);
        return;
      }
      if (page==="back" || page==="selfie") landscape();
      if (page==="selfie") character(12,11,true);
      if (page==="video" || page==="avatar") {
        rect(4,8,21,23,"#31558a"); rect(6,13,17,12,"#426c95"); rect(9,11,13,17,"#4772a1");
        character(10,12);
      }
      tile(4,34,7,8,page==="video"?gold:"#2b6b70");
      pixels(5,36,["###..","####.","#####","###.."],page==="video"?dark:white);
      tile(12,34,7,8,page==="video"?green:blue);
      pixels(13,35,["..###",".#..#","...##","##...",".#..#","###.."],dark);
      tile(20,34,5,8,red); pixels(20,37,[".###.","#...#"],white);
    });
    return ["extra-"+page,{map,ratio:29/49}];
  }));
  const beam = V(4,48,ctx => {
    ctx.fillStyle="#ffd75e80"; ctx.fillRect(0,0,4,48);
    ctx.fillStyle="#fff4b8e6"; ctx.fillRect(1,0,2,48);
  });
  return {...variants,"extra-waypoint":{map:beam,ratio:4/48}};
}
// Time is scene-local. Distinct instance IDs let a demo reuse an existing skin
// without moving an actor out of the already-approved Call a friend scene.
function videoScenes() {
  const a="video:frangona", b="video:SleepyyTeddy";
  function view(flip) {
    return (cast,t,time,fx) => {
      Object.assign(cast[a],{x:-3.1,yaw:.44}); Object.assign(cast[b],{x:3.1,yaw:-.44});
      for(const actor of [a,b]) { n.read(cast[actor],time); cast[actor].rz=.15; fx.hold(actor,"phone"); }
      if(t>=1.2) n.nod(cast[b],time);
      const variant = flip ? ["back","avatar","selfie"][Math.floor(Math.max(0,t)/1.35)%3] : "video";
      fx.icon("extra-"+variant,0,2.1,0,2.82);
    };
  }
  return {Camera:view(false),Flip:view(true)};
}
function mapScenes() {
  const who="Fibolino";
  function view(page) {
    return (cast,t,time,fx) => {
      const actor=cast[who];
      Object.assign(actor,{x:-2.75,yaw:.3});
      n.read(actor,time); actor.rz=.15; fx.hold(who,"phone");
      fx.icon("extra-"+page,0,2.1,0,2.82);
      if (page==="route"&&t>=.25) {
        actor.x += F((t-.65)/2.5)*1.4;
        fx.icon("extra-waypoint",2.45,2.15,-.9,4.8);
      }
      if (page==="share"&&t>1) n.nod(actor,time);
    };
  }
  return {Map:view("grid"),"Go here":view("route"),Live:view("share")};
}
function stageSkinName(key) {
  return key.startsWith("video:") ? key.slice(6) : key;
}
