import * as T from 'three';
const el=document.querySelector('#crystal canvas'),btn=document.querySelector('#turn'),home=document.querySelector('#home'),group=new T.Group(),scene=new T.Scene(),camera=new T.OrthographicCamera(-1.43,1.43,1.43,-1.43,.1,20);
let renderer;
try{renderer=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true,preserveDrawingBuffer:true})}catch(e){document.body.classList.add('still')}
camera.position.z=5;scene.add(group);
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
const upper=new T.Shape(),lower=new T.Shape();
upper.moveTo(-.824,-.402);upper.lineTo(-.824,.737);upper.bezierCurveTo(-.824,.926,-.732,1.016,-.542,.987);upper.bezierCurveTo(-.02,.909,.362,.896,.536,.702);upper.bezierCurveTo(.703,.515,.66,.289,.419,.197);
upper.bezierCurveTo(.055,.058,-.759,.005,-.824,-.402);
lower.moveTo(-.824,-.484);lower.bezierCurveTo(-.759,-.077,.055,-.024,.419,.115);lower.bezierCurveTo(.944,.02,1.006,-.697,.365,-.858);lower.bezierCurveTo(.13,-.917,-.305,-.953,-.642,-.976);lower.bezierCurveTo(-.773,-.985,-.824,-.924,-.824,-.79);lower.lineTo(-.824,-.484);
const time={value:0},clarity={value:.87};
for(const [i,s] of [upper,lower].entries()){
let g=new T.ExtrudeGeometry(s,{depth:.245,bevelThickness:.065,bevelSize:.034,bevelSegments:12,curveSegments:44});
g.translate(0,0,-.1225);g.deleteAttribute('normal');g.deleteAttribute('uv');g=mergeVertices(g,.00001);g.computeVertexNormals();
for(const back of [true,false]){
const mat=new T.ShaderMaterial({transparent:true,side:back?T.BackSide:T.FrontSide,depthWrite:false,uniforms:{clock:time,low:{value:i},rear:{value:+back},clarity},vertexShader:`
varying vec3 p,n,v;
void main(){p=position;v=(modelViewMatrix*vec4(position,1.)).xyz;vec3 nn=normal;nn.xy+=abs(nn.z)*vec2(.17*p.x,.14*p.y+.055*(low-.5));n=normalMatrix*normalize(nn);gl_Position=projectionMatrix*vec4(v,1.);}`.replace('varying vec3','uniform float low; varying vec3'),
fragmentShader:`
varying vec3 p,n,v;uniform float clock,low,rear,clarity;
float b(float x,float w){return exp(-x*x/(w*w));}
void main(){
vec3 N=normalize(n)*(1.-2.*rear);
vec3 I=normalize(vec3(v.xy*.105,-1.));
vec3 R=reflect(I,N),T=refract(I,N,.69);
float edge=pow(1.-abs(N.z),.66),rim=1.-smoothstep(.0,.40,abs(N.z));
float side=1.-smoothstep(.125,.187,abs(p.z));
vec3 ink=vec3(.008,.139,.64),az=vec3(.065,.48,1.),cyan=vec3(.31,.88,1.);
float q=R.x+R.y*.38+.13*v.y;
float line=R.y-.39*R.x;
float soft=.35+.33*sin(5.*q+v.y)+.22*cos(6.*line);
vec3 c=mix(vec3(.24,.55,.99),vec3(.78,.93,1.),soft);
float a=.044+(1.-clarity)*.65+.075*(1.-soft);
float band=b(v.y-.20*v.x+.18*T.y-.075*sin(v.x*2.),.29);
c=mix(c,vec3(.16,.42,.9),.48*band);a+=.065*band;
float border=max(edge*(.19+.81*(1.-smoothstep(.162,.187,abs(p.z)))),.58*side);
c=mix(c,mix(ink,az,.48+.4*sin(8.*line+R.x)),min(1.,border*1.35));
a+=border*.85;
float window=.48*b(q+.13,.053)+b(q+.32,.105)*.55+b(q+.48,.022)*.49+b(line-.27,.155)*.52+b(line+.52,.035)*.95+b(q-.8,.052)*.84;
float strip=b(line-.84,.032)+b(q+.91,.026)+b(line+.17,.021)*.36;
vec3 hue=.5+.5*cos(vec3(.0,2.1,4.2)+q*8.+line*5.);
c=mix(c,vec3(1.),min(.98,window+strip));a+=.27*window+.50*strip;
c+=hue*b(line+.29,.038)*.36;
c=mix(c,ink,rim*.69);a+=.24*rim;
float x=clamp((p.x+.824)/1.243,0.,1.);
float dist=p.y-(-.443+.599*pow(x,.486));
float pulse=b(x-(.5+.69*sin(clock*1.26)),.13);
float slit=b(dist,.027)*(1.-smoothstep(.972,1.,x));
c=mix(c,vec3(.02,.42,1.),slit*.79);a+=slit*.8;
c+=vec3(.87,1.,1.)*slit*(pulse+.21);
c+=vec3(.21,.56,.78)*pulse*b(dist,.092);
float z=clock*.85;
float tilt=sin(z+.4);
float d1=p.y+.48*p.x-.72-.085*tilt;
float d2=p.y-.41*p.x+.61+.105*tilt;
float d=mix(d1,d2,low);
float spot=b(p.x-.21-.28*sin(z+low*2.),.29);
float ir=b(d,.061)*spot*(.54+.46*cos(2.*z+low*2.));
float k=clamp(d*8.+.5,0.,1.);
vec3 rainbow=.62+.38*cos(6.283*(k*.78+vec3(.0,.667,.333)));
float glint=b(line+.36,.055)*b(p.x+.42,.23);
vec3 spec=.62+.38*cos((line+.36)*48.+vec3(0.,4.18,2.1));
c=mix(c,rainbow,.87*ir);c=mix(c,spec,.69*glint);a+=ir*.73+glint*.49;
c+=vec3(.31)*b(d+.07,.018)*spot;
a*=mix(1.,.61,rear);
gl_FragColor=vec4(c,clamp(a,.025,1.));}`});
const mesh=new T.Mesh(g,mat);mesh.renderOrder=back?0:1;group.add(mesh)}}
let angle=.19,auto=false,drag=null,last=0,t=0,target=null;
const stage=document.querySelector('#crystal'), box=stage.parentElement;
const normalLabel=btn.textContent;
function label(){btn.textContent=auto?btn.dataset.pause:normalLabel;btn.setAttribute('aria-pressed',String(auto))}
let visible=true;
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting}).observe(stage);
const atlas=document.createElement('div');
atlas.className='atlas';
let loaded=false;
function fallback(){
  if(loaded)return;
  loaded=true;
  const image=new Image();
  image.onload=()=>{
    atlas.style.backgroundImage='url('+image.src+')';
    stage.append(atlas);
    box.classList.add('live');
    draw();
  };
  image.src='/assets/crystal/spin.webp';
}
function draw(){let deg=((angle*180/Math.PI)%360+360)%360;
if(!renderer){
  const i=Math.round(deg/5)%72;
  atlas.style.backgroundPosition=(i%9*12.5)+'% '+(Math.floor(i/9)*100/7)+'%';
  stage.style.setProperty('--shift',Math.sin(angle*3)*34+'%');
  return;
}
group.rotation.set(.055,angle,0,'YXZ');time.value=t;renderer.render(scene,camera);document.querySelector('.shadow').style.transform='scaleX('+(.28+.72*Math.abs(Math.cos(angle)))+')'}
function resize(){const stage=document.querySelector('#crystal');let d=Math.min(1200,Math.round(stage.clientWidth*Math.min(devicePixelRatio,2)));renderer?.setSize(d,d,false);draw()}
function tick(now){let dt=Math.min(.09,(now-last)/1000);last=now;if(!visible||document.hidden){requestAnimationFrame(tick);return}if(auto){t+=dt;angle+=dt*.55;draw()}else if(drag===null&&target===null&&!document.hidden&&visible&&!matchMedia('(prefers-reduced-motion: reduce)').matches){t+=dt*.5;if(renderer&&Math.floor(t*40)!==Math.floor((t-dt*.5)*40))draw()}else if(target!==null){angle+=(target-angle)*.18;if(Math.abs(target-angle)<.001){angle=target;target=null}draw()}requestAnimationFrame(tick)}
btn.onclick=()=>{auto=!auto;target=null;label()};home.onclick=()=>{auto=false;target=0;t=0;angle=Math.atan2(Math.sin(angle),Math.cos(angle));if(matchMedia('(prefers-reduced-motion: reduce)').matches)angle=0;label()};
stage.onpointerdown=e=>{drag=e.clientX;auto=false;target=null;stage.setPointerCapture(e.pointerId);label()};
stage.onpointermove=e=>{if(drag===null)return;const d=e.clientX-drag;angle+=d*6.28/stage.clientWidth;t+=Math.abs(d)*.016;drag=e.clientX;draw()};
stage.onlostpointercapture=()=>drag=null;
stage.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();auto=false;target=null;angle+=e.key==='ArrowLeft'?-.18:.18;label();draw()}};
stage.ondragstart=()=>false;
if(renderer){
  box.classList.add('live');
  el.addEventListener('webglcontextlost',()=>{renderer=null;box.classList.remove('live');document.body.classList.add('still');fallback()});
}else fallback();
label();resize();window.addEventListener('resize',resize);
box.querySelector('.rotate').hidden=false;
requestAnimationFrame(tick);
