import * as T from "three";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
r.setSize(1280,720);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.9;document.body.appendChild(r.domElement);
const s=new T.Scene(),c=new T.PerspectiveCamera(35,1280/720,.1,100);c.position.set(-1.2,.2,12);c.lookAt(-.6,0,0);s.background=new T.Color(0x0b0b0c);
s.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.28;
const L=(col,i,x,y,z)=>{const l=new T.DirectionalLight(col,i);l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-8,right:8,top:8,bottom:-8});l.shadow.normalBias=.03;s.add(l)};
L(0xfff4e6,3.2,5,6,5);L(0xdfe6f0,.7,-6,1,4);
const M=(col,ro)=>new T.MeshStandardMaterial({color:col,metalness:.95,roughness:ro});
const steel=M(0x9b9da1,.38),dark=M(0x46484c,.5),bright=M(0xd0d2d6,.24),g=new T.Group();s.add(g);
const add=(geo,m,x=0,y=0,z=0,p=g)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const cyl=(rad,h,m,z)=>{const o=add(new T.CylinderGeometry(rad,rad,h,128),m,0,0,z);o.rotation.x=Math.PI/2;return o};
add(new T.BoxGeometry(30,16,.4),dark,0,0,-1.2);
add(new T.TorusGeometry(4.5,.34,40,160),steel,0,0,-.8);
cyl(4.1,.7,dark,-.7);cyl(3.75,.5,steel,-.3);add(new T.TorusGeometry(3.1,.1,24,140),bright,0,0,0);cyl(2.3,.4,dark,0);
for(let i=0;i<20;i++){const a=i/20*Math.PI*2,b=add(new T.CylinderGeometry(.17,.17,.3,32),bright,Math.cos(a)*3.42,Math.sin(a)*3.42,.05);b.rotation.x=Math.PI/2}
const w=new T.Group();w.position.z=.9;w.rotation.z=.3;g.add(w);
add(new T.TorusGeometry(1.75,.13,24,120),bright,0,0,0,w);
for(let i=0;i<3;i++){const b=add(new T.CylinderGeometry(.1,.1,4.4,24),bright,0,0,0,w);b.rotation.z=i*Math.PI/3}
const h=add(new T.CylinderGeometry(.5,.5,.6,64),steel,0,0,0,w);h.rotation.x=Math.PI/2;
g.position.set(1.0,.35,0);r.render(s,c);
