const advancedGeometryKinds = new Set([
  'medallion','medallionScalene','rectangleSemi','squareCut','altitudeB',
  'triangleBase','tangentPair','rectangleDiag','crossChords','chordDistance',
  'tangentSecant','diamond','rhombusHeight','parallelBisector','trapWithHeight',
  'trapCross','trapCrossAB','parallelProof','semiAltitude',
]);

function advancedGeometryLayout(kind) {
  const edges=[],circles=[],labels=[];
  function path(points,accent=false) {
    for(let i=1;i<points.length;i++) edges.push([points[i-1],points[i],accent]);
  }
  function polygon(points) { path([...points,points[0]]); }
  function label(letter,point,dx,dy) {labels.push([letter,point[0]+dx,point[1]+dy]);}
  function quad([a,b,c,d]) {
    polygon([a,b,c,d]);label('A',a,-9,10);label('B',b,-8,-4);label('C',c,4,-4);label('D',d,4,10);
  }
  function arc([cx,cy],r,first,last) {
    path(Array.from({length:41},(_,i)=>{
      const theta=(first+(last-first)*i/40)*Math.PI/180;
      return [cx+r*Math.cos(theta),cy+r*Math.sin(theta)];
    }),true);
  }
  function circle([cx,cy],r) {circles.push([cx,cy,r]);}
  if(kind==='medallion'||kind==='medallionScalene') {
    const a=[33,53], b=[105,53];
    const c=kind==='medallion'?[69,17]:[85,53-Math.sqrt(52*20)];
    polygon([a,b,c]);arc([69,53],36,0,180);
  } else if (kind==='rectangleSemi'||kind==='squareCut') {
    const a=[22,25],b=[94,25],c=[94,81],d=[22,81];
    if(kind==='rectangleSemi') {polygon([a,b,c,d]);arc([94,53],28,-90,90);}
    else {
      polygon([[31,19],[101,19],[101,89],[31,89]]);
      arc([66,89],35,180,360);
    }
  } else if (kind==='altitudeB'||kind==='triangleBase') {
    const a=[20,83], c=[121,83], h=[59,83];
    const b=[59,kind==='altitudeB'?83-Math.sqrt(39*62):24];
    polygon([a,b,c]);label('A',a,-9,9);label('B',b,-4,-5);label('C',c,4,9);
    if(kind==='altitudeB') {
      path([b,h],true);path([[59,76],[66,76],[66,83]],true);label('H',h,-4,11);
    }
  } else if (kind==='diamond') {
    const a=[72,12],b=[44,54],c=[72,96],d=[100,54];
    polygon([a,b,c,d]);path([a,c],true);path([b,d],true);
  } else if (kind==='rectangleDiag') {
    const a=[22,82],b=[22,27],c=[122,27],d=[122,82];
    quad([a,b,c,d]);path([a,c],true);
  } else if (kind==='rhombusHeight') {
    const a=[70,38],b=[137,38],c=[88,84],d=[21,84],h=[70,84];
    polygon([a,b,c,d]);path([a,h],true);path([[70,77],[77,77],[77,84]],true);
    label('A',a,-5,-5);label('B',b,4,-4);label('C',c,5,10);label('D',d,-10,10);label('H',h,-4,10);
  } else if (kind==='trapCrossAB') {
    const a=[45,25],b=[99,25],c=[124,84],d=[19,84];
    polygon([a,b,c,d]);path([a,c],true);path([b,d],true);
    label('A',a,-8,-4);label('B',b,4,-4);label('C',c,4,10);label('D',d,-9,10);
    label('M',[74,45],4,2);
  } else if (kind==='parallelProof') {
    const a=[15,84],b=[39,52],c=[119,52],d=[95,84],k=[79,52];
    quad([a,b,c,d]);path([d,k],true);label('K',k,-4,-6);
  } else if (['parallelBisector','trapWithHeight','trapCross'].includes(kind)) {
    const parallel=kind.startsWith('parallel'), a=[21,84],b=[49,26],c=parallel?[132,26]:[101,26],d=parallel?[104,84]:[124,84];
    quad([a,b,c,d]);
    if (kind==='parallelBisector') {
      const k=[49+Math.hypot(28,58),26];
      path([a,k],true);label('K',k,-4,-6);
    } else if(kind==='trapCross') {
      path([a,c],true);path([b,d],true);
      const t=(d[0]-a[0])/(d[0]-a[0]+c[0]-b[0]);
      const m=[a[0]+t*(c[0]-a[0]),a[1]+t*(c[1]-a[1])];
      label('M',m,1,1);
    } else {
      path([b,[b[0],a[1]]],true);path([[49,77],[56,77],[56,84]],true);
    }
  } else if (kind==='semiAltitude') {
    const b=[28,87],c=[116,87],a=[68,14],d=[68,87],m=[68,87-Math.sqrt(44**2-4**2)],h=[68,87-40*48/73];
    polygon([a,b,c]);arc([72,87],44,180,360);path([a,d],true);
    label('A',a,-4,-4);label('B',b,-10,8);label('C',c,4,8);label('D',d,-4,12);
    label('M',m,4,-1);label('H',h,5,6);
  } else {
    const r=31, center=[61,53], [cx,cy]=center;
    circle(center,r);
    if (kind==='tangentPair') {
      const p=[125,53], h=r*r/(p[0]-cx), dy=Math.sqrt(r*r-h*h);
      const a=[cx+h,cy-dy],b=[cx+h,cy+dy];
      path([center,a,p,b,center]);path([a,b],true);
      label('A',a,-6,-5);label('B',b,-5,9);label('P',p,4,3);label('O',center,-8,3);
    } else if (kind==='chordDistance') {
      const dy=16, u=Math.sqrt(r*r-dy*dy),a=[cx-u,cy+dy],b=[cx+u,cy+dy];
      path([a,center,b,a]);path([center,[cx,cy+dy]],true);
      label('A',a,-9,5); label('B',b,4,5);label('O',center,-4,-5);
    } else if (kind==='crossChords') {
      function p(deg) {const t=deg*Math.PI/180;return [cx+r*Math.cos(t),cy+r*Math.sin(t)];}
      const a=p(200),b=p(15),c=p(110),d=p(290);
      path([a,b],true);path([c,d],true);
      label('A',a,-10,-1);label('B',b,4,4);label('C',c,-4,10);label('D',d,4,-5);
      const cross=([ux,uy],[vx,vy])=>ux*vy-uy*vx;
      const diff=(u,v)=>[u[0]-v[0],u[1]-v[1]];
      const ab=diff(b,a),cd=diff(d,c);
      const k=cross(diff(c,a),cd)/cross(ab,cd);
      label('O′',[a[0]+k*ab[0],a[1]+k*ab[1]],-13,11);
    } else {
      const p=[126,53], dx=r*r/(p[0]-cx), dy=Math.sqrt(r*r-dx*dx);
      const t=[cx+dx,cy-dy],a=[cx+r,cy],b=[cx-r,cy];
      path([t,p,b],true);
      label('T',t,0,-6);label('P',p,4,3);label('A',a,-3,11);label('B',b,-10,5);
    }
  }
  return {edges,circles,labels};
}
