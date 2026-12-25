const solidKinds = new Set([
  'box', 'cube', 'triPrism', 'rightPrism', 'hexPrism', 'squarePyramid',
  'triPyramid', 'frustum', 'cylinder', 'cone', 'truncCone', 'sphere', 'sphereSection',
]);

function solidGeometryLayout(kind) {
  const edges = [], circles = [], labels = [];

  function line(a,b,hidden=false) {
    if (!hidden) {
      edges.push([a,b,false]);
      return;
    }
    const distance = Math.hypot(b[0]-a[0], b[1]-a[1]);
    const sections = Math.max(2,Math.round(distance/5));
    const at = t => a.map((value,i)=>value+(b[i]-value)*t);
    for(let i=0;i<sections;i++) edges.push([at(i/sections),at((i+0.58)/sections),false]);
  }
  function polygon(points) {
    points.forEach((point,i)=>line(point,points[(i+1)%points.length]));
  }
  function ellipse(cx,cy,rx,ry,part,hidden=false) {
    const start=part==='back'?Math.PI:0;
    const end=part==='front'?Math.PI:2*Math.PI;
    const step=(end-start)/48;
    const point=t=>[cx+rx*Math.cos(t),cy+ry*Math.sin(t)];
    for(let i=0;i<48;i++) {
      if(!hidden||i%4<2) line(point(start+i*step),point(start+(i+1)*step));
    }
  }

  if (['box','cube','triPrism','rightPrism','hexPrism'].includes(kind)) {
    const bases={
      box:[[18,91],[98,91],[125,73],[45,73]],
      cube:[[30,91],[92,91],[118,73],[56,73]],
      triPrism:[[25,91],[120,91],[78,70]],
      rightPrism:[[25,91],[120,91],[120,66]],
      hexPrism:[[23,77],[48,94],[96,94],[121,77],[96,61],[48,61]],
    };
    const base=bases[kind];
    const distance=kind==='cube'?59:45;
    const roof=base.map(([x,y])=>[x,y-distance]);
    const back=kind==='hexPrism'?[4,5]:[base.length-1];
    polygon(roof);
    base.forEach((point,i)=>{
      const next=(i+1)%base.length;
      line(point,base[next],back.includes(i)||back.includes(next));
      line(point,roof[i],back.includes(i));
    });

  } else if (['squarePyramid','triPyramid','frustum'].includes(kind)) {
    const base=kind==='triPyramid'?[[19,88],[124,88],[78,65]]:[[19,94],[104,94],[126,70],[45,70]];
    const tip=[72,12], back=base.length-1;
    const top=base.map(point=>point.map((coordinate,i)=>0.5*(coordinate+tip[i])));
    base.forEach((point,i)=>{
      const next=(i+1)%base.length;
      line(point,base[next],i===back||next===back);
      line(point,kind==='frustum'?top[i]:tip,i===back);
    });
    if(kind==='frustum') polygon(top);
  } else if (['cylinder','cone','truncCone'].includes(kind)) {
    const cx=72, bottom=85, top=kind==='cone'?11:28, r=34;
    const upper=kind==='cylinder'?r:kind==='truncCone'?18:0;
    ellipse(cx,bottom,r,10,'front');
    ellipse(cx,bottom,r,10,'back',true);
    if(upper) ellipse(cx,top,upper,upper===r?10:6,'full');
    line([cx-r,bottom],[cx-upper,top]);
    line([cx+r,bottom],[cx+upper,top]);
  } else {
    circles.push([72,53,39,false]);
    const y=kind==='sphereSection'?37:53;
    const rx=kind==='sphereSection'?35.5:39;
    ellipse(72,y,rx,9,'front');
    ellipse(72,y,rx,9,'back',true);
  }
  return {edges,circles,labels};
}
