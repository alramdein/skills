import * as T from "three";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
const W=900,H=1040,r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
r.setPixelRatio(2);r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.95;document.body.appendChild(r.domElement);
const s=new T.Scene(),c=new T.PerspectiveCamera(32,W/H,.1,100);c.position.set(0,.6,14.6);c.lookAt(0,.6,0);
s.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.03).texture;s.environmentIntensity=.6;
const key=new T.DirectionalLight(0xffe7c4,4.2);key.position.set(-4,6,6);key.castShadow=true;key.shadow.mapSize.set(4096,4096);key.shadow.bias=-.0004;key.shadow.normalBias=.02;key.shadow.radius=5;Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5});s.add(key);
const rim=new T.DirectionalLight(0xff5a3c,1.6);rim.position.set(6,-1,-1);s.add(rim);
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const N=2048,cv=()=>{const e=document.createElement("canvas");e.width=e.height=N;return[e,e.getContext("2d")]};
const [ce,cx]=cv(),[be,bx]=cv(),[re,rx]=cv();
cx.fillStyle="#d3a04a";cx.fillRect(0,0,N,N);bx.fillStyle="#999";bx.fillRect(0,0,N,N);rx.fillStyle="#6a6a6a";rx.fillRect(0,0,N,N);
for(let i=0;i<9000;i++){const y=R()*N,x=R()*N,l=100+R()*900,v=R();rx.strokeStyle=`rgba(${v>.5?210:40},${v>.5?210:40},${v>.5?210:40},.10)`;rx.lineWidth=1+R()*1.5;rx.beginPath();rx.moveTo(x,y);rx.lineTo(x+l,y+R()*4-2);rx.stroke();}
for(let i=0;i<70;i++){const x=R()*N,y=R()*N,q=200+R()*500;const g=cx.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,`rgba(56,34,12,${.04+R()*.08})`);g.addColorStop(1,"rgba(56,34,12,0)");cx.fillStyle=g;cx.fillRect(0,0,N,N);}
for(let i=0;i<38;i++){const x=R()*N,y=R()*N,a=R()*6.3,l=30+R()*240;for(const[k,st]of[[cx,"rgba(255,226,160,.16)"],[bx,"rgba(70,70,70,.35)"]]){k.strokeStyle=st;k.lineWidth=1+R()*2;k.beginPath();k.moveTo(x,y);k.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);k.stroke();}}
const txt=(k,f,b)=>{k.save();k.filter=b?`blur(${b}px)`:"none";k.fillStyle=f;k.font="700 560px Anton";k.textAlign="center";k.textBaseline="middle";k.letterSpacing="60px";k.fillText("RSA",N/2+30,N*.53);k.restore();};
await document.fonts.load("700 100px Anton");

const tex=(e,srgb)=>{const t=new T.CanvasTexture(e);t.anisotropy=16;if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/4.4,1/4.4);t.offset.set(.5,.5);return t};
const brass=new T.MeshPhysicalMaterial({map:tex(ce,1),bumpMap:tex(be),bumpScale:9,roughnessMap:tex(re),roughness:.85,metalness:1,clearcoat:.15,clearcoatRoughness:.4});
const [ge,gx]=cv();gx.fillStyle="#777";gx.fillRect(0,0,N,N);for(let i=0;i<26000;i++){const v=R()*255|0;gx.fillStyle=`rgba(${v},${v},${v},.5)`;gx.beginPath();gx.arc(R()*N,R()*N,3+R()*16,0,7);gx.fill();}
const raw=new T.MeshStandardMaterial({color:0x8d6a34,metalness:.9,roughness:.62,bumpMap:tex(ge),bumpScale:14});
const edgeM=new T.MeshStandardMaterial({color:0xa87a34,metalness:1,roughness:.42,bumpMap:tex(ge),bumpScale:1.2});
const crack=[[.10,1.7],[-.16,1.18],[.24,.78],[-.10,.30],[.30,-.12],[-.12,-.62],[.16,-1.0],[-.05,-1.7]];
const w=2.05,h=1.7,q=.42;
const mk=side=>{const p=new T.Shape(),m=side;p.moveTo(crack[0][0],h);p.lineTo(m*(w-q),h);p.quadraticCurveTo(m*w,h,m*w,h-q);p.lineTo(m*w,-h+q);p.quadraticCurveTo(m*w,-h,m*(w-q),-h);p.lineTo(crack[7][0],-h);for(let i=6;i>0;i--)p.lineTo(...crack[i]);p.closePath();
 const g=new T.ExtrudeGeometry(p,{depth:1.0,bevelEnabled:true,bevelThickness:.13,bevelSize:.1,bevelSegments:8,curveSegments:24});g.translate(0,0,-.5);const o=new T.Mesh(g,[brass,edgeM]);o.castShadow=o.receiveShadow=true;return o;};
const L=mk(-1),Q=mk(1);L.position.set(-.32,0,0);L.rotation.z=.075;L.rotation.y=.1;Q.position.set(.38,-.1,.08);Q.rotation.z=-.13;Q.rotation.y=-.16;
const G=new T.Group();G.add(L,Q);
const steel=new T.MeshPhysicalMaterial({color:0xc4c9cf,metalness:1,roughness:.2,bumpMap:tex(re),bumpScale:.8});
class U extends T.Curve{getPoint(t){const a=1.2,l=1.5,tot=l+Math.PI*a+l*.55,d=t*tot;if(d<l)return new T.Vector3(-a,d-l,0);if(d<l+Math.PI*a){const g=Math.PI-(d-l)/a;return new T.Vector3(Math.cos(g)*a,Math.sin(g)*a,0)}return new T.Vector3(a,-(d-l-Math.PI*a),0)}}
const sh=new T.Group(),tb=new T.Mesh(new T.TubeGeometry(new U,200,.31,40),steel);tb.castShadow=tb.receiveShadow=true;sh.add(tb);
const cap=new T.Mesh(new T.CylinderGeometry(.31,.27,.12,40),steel);cap.position.set(1.2,-.88,0);cap.castShadow=true;sh.add(cap);
sh.position.set(-.12,2.75,0);sh.rotation.z=.2;G.add(sh);
for(let i=0;i<8;i++){const o=new T.Mesh(new T.IcosahedronGeometry(.05+R()*.1,0),raw);o.position.set((R()-.5)*1.1,-1.9+R()*3.4,.75+R()*.7);o.scale.set(1,.5+R()*.8,.6+R()*.6);o.rotation.set(R()*6,R()*6,R()*6);o.castShadow=true;G.add(o);}
G.rotation.set(.1,-.36,-.04);G.position.y=-.55;s.add(G);r.render(s,c);
document.title="done";
