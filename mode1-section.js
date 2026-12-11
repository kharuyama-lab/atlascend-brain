/* Mode 1 cut cap, derived from existing specimen geometry. Selection samples
   original node IDs; smoothing changes the display only. */
(function(){
 const keys=['x','y','z'], limits={x:['z','y'],y:['x','z'],z:['x','y']}, N=224, n2=N*N;
 const colors=['#000000','#dbc6a7','#e2dacd','#b99e8e','#be9f85','#b6c1c9','#4ac8b8','#4ac8b8','#7895a5','#a5a9ad'];
 const broad=['','cortex','white_matter','cerebellum','brainstem','deep_grey','deep_grey','deep_grey','ventricles',''];
 const palette=['#759eb8','#bc867d','#79a697','#bd9f66','#a18bba','#ce997a','#8e9bc4','#75afb7','#9fb473','#bd83a5','#9ab2c6','#c7a188'];
 const lobes=['Frontal','Parietal','Temporal','Occipital','Insula','Limbic'];
 const anatomicalRegion=n=>{
   const tags=[...(n?.crumb||[]),n?.region||'',n?.label||''].join(' ').toLowerCase();
   return n?.category==='cortex'?(lobes.find(x=>tags.includes(x.toLowerCase()))||n?.region):n?.region||n?.category;
 };
 function mapColor(n){
   const k=anatomicalRegion(n)||'other',i=lobes.indexOf(k);
   if(i>=0)return palette[i];
   let h=2166136261;for(const x of k)h=Math.imul(h^x.charCodeAt(0),16777619);return palette[6+(h>>>0)%6];
 }
 // Basic anatomy has independent controls; midline structures have no hemisphere.
 const hasOwnSideControl=cat=>cat==='brainstem'||cat==='cerebellum';
 const sideState=(hemis,cat,side)=>!hasOwnSideControl(cat)&&(side==='left'||side==='right')?(hemis?.[side]||'on'):'on';
 // Native meshes, moving meshes, and cut surfaces use the same state precedence.
 function opacityFor(view,id,cat,side,cap,base){
   const state=view.nodeDisplay?.[id]||'on', chosen=id!=null&&id===view.selected;
   const hemi=sideState(view.hemis,cat,side), layer=view.layers?.[cat]?.display||'on';
   if(state==='off'||hemi==='off'||layer==='off')return 0;
   if(view.emphasis===2&&!chosen)return 0;
   if(!chosen&&base<=0)return 0;
   // In the spotlight, an explicitly displayed target stays readable, even in a faded half.
   if(chosen&&view.emphasis>0&&state==='on')return 1;
   let a=state==='fade'||hemi==='fade'||layer==='fade'?(view.fadeOpacity??.20):chosen?cap:base;
   if(view.emphasis===1&&!chosen)a*=.20;
   return a;
 }
 function locateSlice(id,axis,level){
   const hits=window.Mode1SelectionSlices?.[id]?.[axis];
   if(!hits?.length)return null;
   const bin=Math.max(0,Math.min(N-1,Math.floor(level*N/100)));
   if(hits.includes(bin)&&level<100)return level;
   const next=hits.reduce((a,b)=>Math.abs(b-bin)<Math.abs(a-bin)?b:a,hits[0]);
   return Math.round((next+.5)*1000/N)/10;
 }
 const compressed=async(file)=>{
   const response=await fetch(file);if(!response.ok)throw Error('断面データを取得できません');
   const b=await response.arrayBuffer(),u=new Uint8Array(b);
   if(u[0]!==31||u[1]!==139)return b;
   const stream=new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'));
   return new Response(stream).arrayBuffer();
 };
 function create(T,parent,renderer,entries,status,requestDraw){
   const pixels=new Uint8Array(n2*4),mixPx=new Uint8Array(n2*4),flags=new Uint8Array(n2*4);
   const inside=new Uint8Array(n2),outside=new Uint8Array(n2),flood=new Int32Array(n2), tissue=new Uint8Array(n2), picked=new Int16Array(n2);
   const make=p=>{const d=new T.DataTexture(p,N,N,T.RGBAFormat);d.minFilter=d.magFilter=T.LinearFilter;d.generateMipmaps=false;return d;};
   const raw=make(pixels),soft=make(mixPx),mask=make(flags);
   const pulseUniform={value:0},pulseColor={value:new T.Color('#ffbb49')};
   const nodeAtPixel=new Int16Array(n2);nodeAtPixel.fill(-1);
   let pulseIds=null;
   const pulseBytes=new Uint8Array(512*4);
   const pulseLookup=new T.DataTexture(pulseBytes,512,1,T.RGBAFormat);
   pulseLookup.minFilter=pulseLookup.magFilter=T.NearestFilter;pulseLookup.generateMipmaps=false;
   function writePulseMask(){
     let count=0;
     for(let i=0,p=2;i<n2;i++,p+=4){
       const yes=!!pulseIds?.has(nodeAtPixel[i]);flags[p]=yes?255:0;if(yes)count++;
     }
     diagnostics.pulsePixels=count;mask.needsUpdate=true;
   }
   function setPulseTargets(ids){
     pulseIds=ids?.size?ids:null;pulseBytes.fill(0);
     if(pulseIds)for(const id of pulseIds)if(id>=0&&id<512)pulseBytes[id*4]=255;
     pulseLookup.needsUpdate=true;
     if(active())writePulseMask();
     else diagnostics.pulsePixels=0;
   }
   const mat=new T.MeshBasicMaterial({map:raw,side:T.DoubleSide,transparent:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
   mat.onBeforeCompile=h=>{
     h.uniforms.uMode1Mask={value:mask};h.uniforms.uMode1Mix={value:soft};h.uniforms.uSelectionPulse=pulseUniform;h.uniforms.uPulseColor=pulseColor;
     h.fragmentShader='uniform sampler2D uMode1Mask;uniform sampler2D uMode1Mix;uniform float uSelectionPulse;uniform vec3 uPulseColor;\n'+h.fragmentShader;
     h.fragmentShader=h.fragmentShader.replace('#include <map_fragment>',`
       vec4 z=texture2D(uMode1Mask,vUv);
       float baseOpacity=texture2D(map,vUv).a;
       bool seam=z.r<.025&&z.g>.07;
       if(seam){
          const vec2 d=vec2(.62/224.);
          vec4 c=(3.*texture2D(uMode1Mix,vUv)+texture2D(uMode1Mix,vUv+d)+texture2D(uMode1Mix,vUv-d)+
            texture2D(uMode1Mix,vUv+vec2(d.x,-d.y))+texture2D(uMode1Mix,vUv+vec2(-d.x,d.y)))/7.;
          diffuseColor*=vec4(c.rgb/max(.001,c.a),c.a);
       }else diffuseColor*=texture2D(map,vUv);
       diffuseColor.rgb=mix(diffuseColor.rgb,uPulseColor,z.b*uSelectionPulse);
     `).replace('#include <alphatest_fragment>',`
       // Smooth solid borders without quantizing genuinely faded structures to zero.
       if(seam&&baseOpacity>.90)diffuseColor.a=smoothstep(.29,.70,diffuseColor.a);
       if(diffuseColor.a<.012)discard;
     `);
   };
   const geom=new T.PlaneGeometry(1,1), cap=new T.Mesh(geom,mat);
   cap.visible=false;cap.frustumCulled=false;cap.renderOrder=7;parent.add(cap);
   const local=new T.Plane(),plane=new T.Plane(),dir=new T.Vector3(),localHit=new T.Vector3();
   const lutSize=512,lutPixels=new Uint8Array(lutSize*4);
   const lut=new T.DataTexture(lutPixels,lutSize,1,T.RGBAFormat);
   lut.minFilter=lut.magFilter=T.NearestFilter;lut.generateMipmaps=false;
   const lightweight=new T.Group(); parent.add(lightweight);lightweight.visible=false;
   let lodGeom=null,lodMotionGeom=null,lodOpaque=null,lodFade=null,hasFade=false,wholeMotion=false,wholePasses=null,wholeStyleDirty=true;
   function lodMaterial(translucent){
     const m=new T.MeshStandardMaterial({clippingPlanes:[plane],roughness:.82,transparent:translucent,depthWrite:!translucent,side:T.FrontSide});
     m.onBeforeCompile=h=>{
       h.uniforms.uMode1Tissue={value:lut};h.uniforms.uPulseLookup={value:pulseLookup};
       h.uniforms.uSelectionPulse=pulseUniform;h.uniforms.uPulseColor=pulseColor;
       h.vertexShader='attribute float atlasNode;varying float vAtlasNode;\n'+h.vertexShader;
       h.vertexShader=h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvAtlasNode=atlasNode;');
       h.fragmentShader='uniform sampler2D uMode1Tissue;uniform sampler2D uPulseLookup;uniform float uSelectionPulse;uniform vec3 uPulseColor;varying float vAtlasNode;\n'+h.fragmentShader;
       h.fragmentShader=h.fragmentShader.replace('#include <color_fragment>',`
         #include <color_fragment>
         vec2 nodeIndex=vec2((floor(vAtlasNode+.5)+.5)/512.,.5);
         vec4 p=texture2D(uMode1Tissue,nodeIndex);
         if(uSelectionPulse>.001)p.rgb=mix(p.rgb,uPulseColor,texture2D(uPulseLookup,nodeIndex).r*uSelectionPulse);
         if(p.a<.01)discard;
         if(${translucent?'p.a>.94':'p.a<=.94'})discard;
         diffuseColor*=vec4(p.rgb,${translucent?'p.a':'1.'});
       `);
     };
     m.customProgramCacheKey=()=>translucent?'mode1-lod-faded':'mode1-lod-solid';
     return m;
   }
   function makeLod(buffer){
     const h=new DataView(buffer),nv=h.getUint32(0,true),ni=h.getUint32(4,true),size=8+nv*16+ni*4;
     const hasNormals=buffer.byteLength===size+nv*3;
     if(size!==buffer.byteLength&&!hasNormals)throw Error('軽量表示データに不整合があります');
     const g=new T.BufferGeometry();
     g.setAttribute('position',new T.BufferAttribute(new Float32Array(buffer,8,nv*3),3));
     g.setAttribute('atlasNode',new T.BufferAttribute(new Float32Array(buffer,8+nv*12,nv),1));
     g.setIndex(new T.BufferAttribute(new Uint32Array(buffer,8+nv*16,ni),1));
     if(hasNormals)g.setAttribute('normal',new T.BufferAttribute(new Int8Array(buffer,size,nv*3),3,true));
     else g.computeVertexNormals();g.computeBoundingSphere();
     return g;
   }
   function buildMotion(meta,motion){
     if(lodMotionGeom||dead)return;
     lodMotionGeom=makeLod(motion);
     lodOpaque=new T.Mesh(lodMotionGeom,lodMaterial(false));lodFade=new T.Mesh(lodMotionGeom,lodMaterial(true));
     lodFade.renderOrder=4;lightweight.add(lodOpaque,lodFade);
     lightweight.position.fromArray(meta.center);lightweight.scale.setScalar(1/meta.scale);
     diagnostics.motionTriangles=lodMotionGeom.index.count/3;
   }
   const calibration=()=>fetch('./mode1_assets/calibration.json').then(r=>{if(!r.ok)throw Error('断面座標を取得できません');return r.json();});
   let motionLoad=null;
   function preloadMotion(){
     if(motionLoad)return motionLoad;
     motionLoad=Promise.all([calibration(),compressed('./mode1_assets/section-motion.gz')])
       .then(([meta,motion])=>{buildMotion(meta,motion);requestDraw?.();return meta;})
       .catch(e=>{motionLoad=null;throw e;});
     return motionLoad;
   }
   let detailLoad=null,sliceMeshLoad=null;
   function preloadWhole(){
     if(detailLoad)return detailLoad;
     detailLoad=Promise.all([preloadMotion(),compressed('./mode1_assets/whole-motion-3d.gz')])
       .then(([meta,mesh])=>{
         if(dead)return;
         const fullMotion=makeLod(mesh);diagnostics.wholeTriangles=fullMotion.index.count/3;
         const src=fullMotion.index.array, spans=[];
         const ids=fullMotion.getAttribute('atlasNode').array;
         for(let i=0;i<src.length;){const id=ids[src[i]],start=i;i+=3;
           while(i<src.length&&ids[src[i]]===id)i+=3;
           spans.push({id,start,end:i});
         }
         const makePass=()=>{const g=new T.BufferGeometry();
           for(const [k,a] of Object.entries(fullMotion.attributes))g.setAttribute(k,a);
           const index=new T.BufferAttribute(new Uint32Array(src.length),1);
           index.setUsage(T.DynamicDrawUsage);g.setIndex(index);g.boundingSphere=fullMotion.boundingSphere;
           return g;
         };
         wholePasses={src,spans,nodeIds:new Set(spans.map(x=>x.id)),opaque:makePass(),fade:makePass()};
         wholeStyleDirty=true;requestDraw?.();return meta;
       })
       .catch(e=>{detailLoad=null;throw e;});
     return detailLoad;
   }
   function preloadSliceMesh(){
     if(sliceMeshLoad)return sliceMeshLoad;
     sliceMeshLoad=Promise.all([preloadMotion(),compressed('./mode1_assets/section-mesh.gz')])
       .then(([meta,mesh])=>{if(!dead){lodGeom=makeLod(mesh);diagnostics.triangles=lodGeom.index.count/3;}return meta;})
       .catch(e=>{sliceMeshLoad=null;throw e;});
     return sliceMeshLoad;
   }
   function updateWholePasses(){
     if(!wholeStyleDirty)return;
     const {src,spans,opaque,fade}=wholePasses;
     const i0=opaque.index,i1=fade.index;
     let n0=0,n1=0;
     for(const span of spans){
       const style=styleById[span.id];if(!style?.ok)continue;
       const ix=src.subarray(span.start,span.end);
       if(style.opacity>.94){i0.array.set(ix,n0);n0+=ix.length;}
       else{i1.array.set(ix,n1);n1+=ix.length;}
     }
     i0.needsUpdate=i1.needsUpdate=true;
     opaque.setDrawRange(0,n0);fade.setDrawRange(0,n1);
     wholeStyleDirty=false;
   }
   const anchor={x:1,y:1,z:1};
   let data=null,load=null,dead=false,axis='whole',level=100,st={},cache='',applied=false;
   const fromGrid=(v,k)=>v/data.scale+data.center[keys.indexOf(k)];
   const index=(v,k)=>Math.floor((v-data.lo[keys.indexOf(k)])/(data.hi[keys.indexOf(k)]-data.lo[keys.indexOf(k)])*N);
   const valid=i=>i>=0&&i<N;
   function init(){
     if(load)return load;
     status('loading');
     load=Promise.all([
       preloadSliceMesh(),
       compressed('./mode1_assets/section-id.u16.gz'),compressed('./mode1_assets/section.class.gz'),compressed('./mode1_assets/section.gaps.gz')
     ]).then(([m,ids,labels,gaps])=>{
       if(dead)return;
       if(ids.byteLength!==N**3*2||labels.byteLength!==N**3||gaps.byteLength!==3*N**3/8)throw Error('断面データに不整合があります');
       data={...m, ids:new Uint16Array(ids), labels:new Uint8Array(labels), gaps:new Uint8Array(gaps)};
       status('ready');refresh();requestDraw?.();
     }).catch(err=>{load=null;if(!dead)status(String(err.message));});
     return load;
   }
   function active(){return !!data&&!!lodGeom&&keys.includes(axis)&&level<100;}
   function expose(on){
     lightweight.visible=on;applied=on;
   }
   function showWholeMotion(on){
     const use=!!on&&!!wholePasses&&!active();
     if(use){
       renderer.localClippingEnabled=true;
       plane.normal.set(1,0,0);plane.constant=10000;
       if(viewDirty)rebuildStyles();
       updateWholePasses();lodOpaque.geometry=wholePasses.opaque;lodFade.geometry=wholePasses.fade;
       expose(true);
     }else if(wholeMotion&&!active())expose(false);
     wholeMotion=use;diagnostics.wholeMotion=use;return use;
   }
   function configure(next,percent,view){
     axis=next;level=percent;st=view||{};viewDirty=true;
     if(keys.includes(axis)&&percent<100&&!data)init();
     refresh(true);
   }
   function visibleNode(node){
     if(!node)return false;
     if(st.emphasis===2&&node.id!==st.selected)return false;
     if(st.isolated&&!st.isolated.has(node.id)&&node.id!==st.selected)return false;
     if(st.hemisphere!=='both'&&node.side!=='median'&&node.side!==st.hemisphere)return false;
     if(st.subset?.[node.category]&&!st.subset[node.category].has(node.id)&&node.id!==st.selected)return false;
     return !!st.layers?.[node.category]?.visible || node.id===st.selected;
   }
   const tint=c=>{const v=new T.Color(c);return [Math.round(v.r*255),Math.round(v.g*255),Math.round(v.b*255)];};
   const which=(u,v,s)=>axis==='x'?(u*N+v)*N+s:axis==='y'?(v*N+s)*N+u:(s*N+v)*N+u;
   function floodOutside(){
     outside.fill(0);let a=0,b=0;
     function add(j){if(!inside[j]&&!outside[j]){outside[j]=1;flood[b++]=j;}}
     for(let j=0;j<N;j++){add(j);add(n2-N+j);}
     for(let j=N;j<n2-N;j+=N){add(j);add(j+N-1);}
     while(a<b){const j=flood[a++],x=j%N;if(x)add(j-1);if(x+1<N)add(j+1);if(j>=N)add(j-N);if(j<n2-N)add(j+N);}
   }
   const styleById=[];let viewDirty=true;
   function rebuildStyles(){
     lutPixels.fill(0);hasFade=false;
     const byId=window.BRAIN.nodes;
     for(const n of byId){
       const isSel=n.id===st.selected;
       const color=tint(isSel?'#77ded0':n.category==='ventricles'?'#7895a5':st.colorMode==='region'?mapColor(n):(st.palette?.[n.category]||window.BRAIN.palette[n.category]||'#c0b7ab'));
       const entry=st.layers?.[n.category];
       const cap=n.category==='meninges_dura'?.34:n.category==='ventricles'?.9:1;
       const opacity=opacityFor(st,n.id,n.category,n.side,cap,Math.min(cap,entry?.opacity??1));
       const ok=visibleNode(n)&&opacity>=.004;
       styleById[n.id]={n,color,ok,opacity};
       if(ok&&n.id<lutSize){const i=n.id*4;lutPixels[i]=color[0];lutPixels[i+1]=color[1];lutPixels[i+2]=color[2];lutPixels[i+3]=Math.round(opacity*255);if(opacity<.94)hasFade=true;}

     }
     lut.needsUpdate=true;if(lodFade)lodFade.visible=hasFade;viewDirty=false;wholeStyleDirty=true;
   }
   const broadTints=colors.map(tint);
   let selectedPixel=null;
   function selectedPoint(out){
     if(!active()||!selectedPixel)return false;
     const [u,v]=limits[axis],coord=(k,g)=>{
       const j=keys.indexOf(k);
       return fromGrid(data.lo[j]+(data.hi[j]-data.lo[j])*g,k);
     };
     out[axis]=coord(axis,level/100)+.000021;
     out[u]=coord(u,(selectedPixel[0]+.5)/N);
     out[v]=coord(v,(selectedPixel[1]+.5)/N);
     parent.localToWorld(out);
     return true;
   }
   function paint(slice){
     if(viewDirty)rebuildStyles();
     const bitOfs=((keys.indexOf(axis)*N+slice)*n2)>>3;
     let n=0,v=0,cortexPixels=0,selCount=0,selX=0,selY=0;
     const selectedIndices=[];selectedPixel=null;
     for(let y=0,i=0,k=0;y<N;y++)for(let x=0;x<N;x++,i++){
       const j=which(x,y,slice), id=data.ids[j]-1, t=data.labels[j], info=id>=0?styleById[id]:null;
       const allowed=info?.ok;
       const gap=!!((data.gaps[bitOfs+(i>>3)]>>(i&7))&1);
       const broadLayer=st.layers?.[broad[t]];
       const broadAllowed=!info&&t>0&&!st.isolated&&broadLayer?.visible;
       const residual=!info&&gap&&st.emphasis===0&&!st.isolated&&st.layers?.white_matter?.visible;
       const pickable=allowed&&st.nodeDisplay?.[id]!=='fade'&&(!st.scope||st.scope.has(id));
       picked[i]=pickable?id:-1;
       if(pickable)n++;
       const col=allowed?info.color:broadAllowed?broadTints[t]:residual?broadTints[9]:broadTints[0];
       // For unlabeled tissue only, infer the side from the source-grid X coordinate.
       // The central cells are left independent of hemisphere visibility.
       const gx=axis==='x'?slice:x;
       const inferred=gx<N/2-1?'right':gx>N/2?'left':'median';
       const aSection=allowed?info.opacity:broadAllowed?opacityFor(st,null,broad[t],inferred,1,broadLayer.opacity??1):
         residual?opacityFor(st,null,'white_matter',inferred,1,115/255):0;
       const alpha=Math.round(aSection*255);
       nodeAtPixel[i]=allowed&&alpha?id:-1;
       if(allowed&&alpha&&id===st.selected){selectedIndices.push(i);selX+=x;selY+=y;selCount++;}

       if(alpha&&((allowed&&info.n.category==='cortex')||(broadAllowed&&broad[t]==='cortex')))cortexPixels++;
       inside[i]=alpha>0?1:0; tissue[i]=!alpha?0:allowed?(info?.n.category==='ventricles'?8:t||1):broadAllowed?t:residual?9:0;
       if(tissue[i]===8)v++;
       pixels[k++]=col[0];pixels[k++]=col[1];pixels[k++]=col[2];pixels[k++]=alpha;
     }
     if(selCount){
       const cx=selX/selCount,cy=selY/selCount;
       let best=Infinity;
       for(const i of selectedIndices){const x=i%N,y=(i-x)/N,d=(x-cx)**2+(y-cy)**2;
         if(d<best){best=d;selectedPixel=[x,y];}}
     }
     floodOutside();flags.fill(0);
     for(let y=0,i=0,p=0;y<N;y++)for(let x=0;x<N;x++,i++,p+=4){
       const j0=x?i-1:i,j1=x+1<N?i+1:i,t0=y?i-N:i,t1=y+1<N?i+N:i;
       const air=outside[j0]+outside[j1]+outside[t0]+outside[t1];
       // Preserve a clean fully open exterior; no dark border is drawn.
       if(outside[i]&&air>=3)flags[p]=255;
       if(!flags[p]&&((picked[i]!==picked[j0]||picked[i]!==picked[j1]||picked[i]!==picked[t0]||picked[i]!==picked[t1])||
          tissue[j0]!==tissue[i]||tissue[j1]!==tissue[i]||tissue[t0]!==tissue[i]||tissue[t1]!==tissue[i]||pixels[p+3]!==255))flags[p+1]=255;
       const a=pixels[p+3];mixPx[p+3]=a;
       if(a===255){mixPx[p]=pixels[p];mixPx[p+1]=pixels[p+1];mixPx[p+2]=pixels[p+2];}
       else if(a){mixPx[p]=Math.round(pixels[p]*a/255);mixPx[p+1]=Math.round(pixels[p+1]*a/255);mixPx[p+2]=Math.round(pixels[p+2]*a/255);}
       else mixPx[p]=mixPx[p+1]=mixPx[p+2]=0;
     }
     if(pulseIds)writePulseMask();
     raw.needsUpdate=mask.needsUpdate=soft.needsUpdate=true;
     diagnostics.pickablePixels=n;diagnostics.ventriclePixels=v;diagnostics.cortexPixels=cortexPixels;diagnostics.selectedPixels=selCount;
   }
   const diagnostics={};
   function refresh(force=false){
     const on=active();
     cap.visible=on;expose(on);
     if(!on){cache='';diagnostics.axis=axis;diagnostics.level=level;if(wholeMotion)showWholeMotion(true);return;}
     if(wholeMotion){wholeMotion=false;diagnostics.wholeMotion=false;lodOpaque.geometry=lodFade.geometry=lodGeom;}
     renderer.localClippingEnabled=true;
     const i=keys.indexOf(axis), val=data.lo[i]+(data.hi[i]-data.lo[i])*(level/100);
     anchor[axis]=level;
     dir.set(0,0,0);dir[axis]=-1;
     const coord=fromGrid(val,axis);
     local.set(dir,coord);
     parent.updateWorldMatrix(true,false);plane.copy(local).applyMatrix4(parent.matrixWorld);
     const [u,v]=limits[axis],a=keys.indexOf(u),b=keys.indexOf(v),p=geom.attributes.position;
     for(let j=0;j<4;j++){
       const vec={};vec[axis]=coord+.000018;vec[u]=fromGrid(j%2?data.hi[a]:data.lo[a],u);vec[v]=fromGrid(j<2?data.hi[b]:data.lo[b],v);
       p.setXYZ(j,vec.x,vec.y,vec.z);
     }
     p.needsUpdate=true;
     const slice=Math.max(0,Math.min(N-1,index(val,axis)));
     if(force||cache!==axis+slice){paint(slice);cache=axis+slice;}
     diagnostics.axis=axis;diagnostics.level=level;
   }
   function atRay(ray){
     if(!active()||plane.distanceToPoint(ray.origin)>0||!ray.intersectPlane(plane,localHit))return null;
     const d=ray.origin.distanceTo(localHit);
     parent.worldToLocal(localHit);
     const [u,v]=limits[axis],j=keys.indexOf(u),k=keys.indexOf(v);
     const a=index((localHit[u]-data.center[j])*data.scale,u), b=index((localHit[v]-data.center[k])*data.scale,v);
     if(!valid(a)||!valid(b))return null;
     const p=b*N+a,id=picked[p];
     return id>=0?{id,distance:d}:pixels[p*4+3]>230&&!st.scope?{id:null,distance:d}:null;
   }
   return {configure,selectedPoint,setPulseTargets,setPulseAmount(amount){pulseUniform.value=amount;},pickVisible(id){const s=styleById[id];return !!s?.ok&&(!st.scope||st.scope.has(id))&&(st.nodeDisplay?.[id]!=='fade');},preloadWhole,wholeReady:()=>!!wholePasses,wholeHas:id=>!!wholePasses?.nodeIds.has(id),showWholeMotion,setMotion(on){if(lodOpaque&&lodGeom){lodOpaque.geometry=lodFade.geometry=on?lodMotionGeom:lodGeom;}},setLevel(p){level=p;if(keys.includes(axis)&&p<100&&!data)init();refresh();},atRay,active,plane,refresh,diagnostics,prefetch:init,dispose(){dead=true;expose(false);cap.removeFromParent();geom.dispose();mat.dispose();raw.dispose();mask.dispose();soft.dispose();lut.dispose();pulseLookup.dispose();lightweight.removeFromParent();wholePasses?.opaque.dispose();wholePasses?.fade.dispose();lodGeom?.dispose();lodMotionGeom?.dispose();lodOpaque?.material.dispose();lodFade?.material.dispose();}};
 }
 window.Mode1Section={create,mapColor,opacityFor,sideState,hasOwnSideControl,locateSlice};
})();
