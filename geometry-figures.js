const geometryWidth = 144;
const geometryHeight = 108;

function geometryLayout(kind, ratio) {
  if (kind && typeof kind === 'object') return kind;
  if (typeof solidKinds !== 'undefined' && solidKinds.has(kind)) return solidGeometryLayout(kind);
  if (typeof advancedGeometryKinds !== 'undefined' && advancedGeometryKinds.has(kind)) return advancedGeometryLayout(kind);
  const edges = [], circles = [], labels = [];
  function path(points, accent = false) {
    for (let i = 1; i < points.length; i++) edges.push([points[i - 1], points[i], accent]);
  }
  function polygon(points) { path([...points, points[0]]); }
  function label(letter, [x, y], dx, dy) { labels.push([letter, x + dx, y + dy]); }
  function circle([x, y], radius, dot = false) { circles.push([x, y, radius, dot]); }
  function section(a, b, t = 0.5) { return a.map((value, i) => value * (1 - t) + b[i] * t); }
  const triangle = [[23, 86], [64, 18], [120, 86]];
  const parallel = [[19, 84], [47, 26], [125, 26], [97, 84]];
  const trap = [[19, 85], [43, 26], [101, 26], [125, 85]];

  function triangleLabels([a,b,c]) {
    label('A', a, -10, 11); label('B', b, -5, -5); label('C', c, 5, 11);
  }
  function quadLabels([a,b,c,d]) {
    label('A', a, -10, 10); label('B', b, -9, -5); label('C', c, 4, -5); label('D', d, 4, 10);
  }
  if (['similar','median','isosceles','equiHeight','bisector'].includes(kind)) {
    const [a,b,c] = ['isosceles','equiHeight','median'].includes(kind)
      ? [[33,86],[72,18.45],[111,86]] : triangle;
    polygon([a,b,c]); triangleLabels([a,b,c]);
    if (kind === 'similar') {
      const m = section(b,a,ratio), n = section(b,c,ratio);
      path([m,n],true); label('M',m,-15,2); label('N',n,5,2);
    } else if (kind === 'median' || kind === 'equiHeight') {
      const m = section(a,c);
      path([b,m],true); label('M',m,-4,12);
    } else if (kind === 'bisector') {
      const ab = Math.hypot(b[0]-a[0], b[1]-a[1]);
      const ac = c[0]-a[0];
      const d = section(b,c,ab/(ab+ac));
      path([a,d],true); label('D',d,5,-2);
    }
  } else if (kind === 'right') {
    const a=[23,85], b=[114,21], c=[114,85];
    polygon([a,b,c]); triangleLabels([a,b,c]);
    path([[105,85],[105,76],[114,76]],true);
  } else if (kind === 'external') {
    const a=[17,85], b=[105,28], c=[83,85];
    polygon([a,b,c]); triangleLabels([a,b,c]);
    path([c,[130,85]],true);
  } else if (['parallel','parallelDiag','parallelHeight','trap','trapMid','rightTrap','rhombus','rectangle','squareDiag'].includes(kind)) {
    const faces = {
      trap,trapMid:trap,rightTrap:[[28,85],[28,23],[91,23],[120,85]],
      rhombus:[[26,53],[72,20],[118,53],[72,86]],
      rectangle:[[23,85],[23,24],[121,24],[121,85]],
      squareDiag:[[42,86],[42,24],[104,24],[104,86]],
    };
    const [a,b,c,d] = faces[kind] || parallel;
    polygon([a,b,c,d]); quadLabels([a,b,c,d]);
    if (kind === 'parallelDiag' || kind === 'rhombus') {
      path([a,c],true); path([b,d],true); label('O',section(a,c),-2,-7);
    } else if (kind === 'parallelHeight') {
      const h=[b[0],a[1]];
      path([b,h],true); path([[h[0]+7,h[1]],[h[0]+7,h[1]-7],[h[0],h[1]-7]],true);
      label('H',h,-3,11);
    } else if (kind === 'trapMid') {
      path([section(a,b),section(c,d)],true);
    } else if (kind === 'rightTrap') {
      path([[28,77],[36,77],[36,85]],true);
    } else if (kind === 'squareDiag') {
      path([a,c],true);
    }
  } else {
    const center=[72,54], r=40;
    function point(degrees) {
      const radians = degrees * Math.PI / 180;
      return [center[0]+r*Math.cos(radians),center[1]+r*Math.sin(radians)];
    }
    function outerLabel(name, p) {
      const at = section(center,p,1.20);
      label(name,at,-3,3);
    }
    if (kind === 'incircle') {
      const a=[29,86], b=[72,86-43*Math.sqrt(3)], c=[115,86];
      polygon([a,b,c]); triangleLabels([a,b,c]);
      circle([72,86-43/Math.sqrt(3)],43/Math.sqrt(3));
    } else {
      circle(center,r);
      if (kind === 'diameter') {
        const a=point(180),b=point(0),c=point(-64);
        polygon([a,b,c]); path([a,b],true);
        circle(center,1.5,true); label('O',center,-4,12);
        outerLabel('A',a); outerLabel('B',b); outerLabel('C',c);
      } else if (kind === 'equiCircle') {
        polygon([-90,30,150].map(point));
        circle(center,1.5,true);
      } else if (kind === 'squareCircle') {
        polygon([-135,-45,45,135].map(point));
        circle(center,1.5,true);
      } else if (kind === 'obtuseCircle' || kind === 'inscribed') {
        const [a,b,c] = (kind === 'obtuseCircle' ? [60,-60,0] : [145,35,-90]).map(point);
        polygon([a,b,c]); outerLabel('A',a); outerLabel('B',b); outerLabel('C',c);
        if (kind === 'inscribed') {
          path([a,center,b],true); circle(center,1.5,true); label('O',center,-4,-4);
        }
      } else {
        const angles = kind === 'cyclicTrap' ? [145,230,310,35] : [157,230,335,66];
        const pts = angles.map(point);
        polygon(pts);
        if (kind === 'cyclicDiagonals') { path([pts[0],pts[2]],true); path([pts[1],pts[3]],true); }
        pts.forEach((p,i) => outerLabel('ABCD'[i],p));
      }
    }
  }
  return { edges, circles, labels };
}

function geometryImage(kind, ratio) {
  const ns = 'http://www.w3.org/2000/svg';
  function shape(tag, attributes) {
    const node = document.createElementNS(ns, tag);
    for (const [name,value] of Object.entries(attributes)) node.setAttribute(name,value);
    return node;
  }
  const svg = shape('svg', {
    viewBox: '0 0 ' + geometryWidth + ' ' + geometryHeight,
    class: 'geometry-figure', role: 'img', 'aria-label': 'Схематический чертёж к условию',
  });
  const { edges, circles, labels } = geometryLayout(kind,ratio);
  for (const [x,y,r,dot] of circles) svg.append(shape('circle',{cx:x,cy:y,r,fill:dot?'#503885':'none',stroke:'#503885','stroke-width':1.4}));
  for (const [[x1,y1],[x2,y2],accent] of edges) svg.append(shape('line',{x1,y1,x2,y2,stroke:accent?'#7552ac':'#292144','stroke-width':accent?1.7:1.4}));
  for (const [letter,x,y] of labels) {
    const text = shape('text',{x,y,fill:'#292144','font-size':11,'font-family':'Georgia, serif','font-style':'italic'});
    text.textContent = letter;
    svg.append(text);
  }
  return svg;
}

function drawPdfGeometry(doc, item, left, top, width) {
  const { edges, circles, labels } = geometryLayout(item.figure,item.ratio);
  const scale = width / geometryWidth;
  const x = value => left + value * scale, y = value => top + value * scale;
  doc.setLineWidth(0.35);
  doc.setDrawColor('#503885');
  doc.setFillColor('#503885');
  for (const [cx,cy,r,dot] of circles) doc.circle(x(cx),y(cy),r*scale,dot?'F':'S');
  for (const [[x1,y1],[x2,y2],accent] of edges) {
    doc.setDrawColor(accent?'#7552ac':'#292144');
    doc.line(x(x1),y(y1),x(x2),y(y2));
  }
  doc.setFontSize(8);
  for (const [letter,px,py] of labels) doc.text(letter,x(px),y(py));
}
