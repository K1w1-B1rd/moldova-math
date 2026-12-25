const functionPlotSize = 144;
const functionPlotEdges = [24, 126, 13, 118];

function graphLayout(spec) {
  const { xr:[xmin,xmax], yr:[ymin,ymax], step:[dx,dy], coeff, model } = spec;
  const [left,right,top,bottom] = functionPlotEdges;
  const px = x => left + (x-xmin)/(xmax-xmin)*(right-left);
  const py = y => bottom - (y-ymin)/(ymax-ymin)*(bottom-top);
  const axesX = px(0), axesY = py(0);
  const grids = [], labels = [], curves = [];
  const text = value => String(value).replace('-', '−');
  for (let x = Math.ceil(xmin/dx)*dx; x <= xmax; x += dx) {
    grids.push([px(x),top,px(x),bottom]);
    const gap = Math.ceil((xmax-xmin)/dx/9);
    if (x && ((x/dx)%gap===0 || x===dx)) labels.push([text(x),px(x),axesY+8,'center']);
  }
  for (let y = Math.ceil(ymin/dy)*dy; y <= ymax; y += dy) {
    grids.push([left,py(y),right,py(y)]);
    const gap = Math.ceil((ymax-ymin)/dy/9);
    if (y && ((y/dy)%gap===0 || y===dy)) labels.push([text(y),axesX-3,py(y)+2,'right']);
  }
  labels.push(['0',axesX-3,axesY+8,'right'],[spec.unit[0],right,axesY-4,'right'],[spec.unit[1],axesX+4,top-4,'left']);
  const [a,b,c] = coeff;
  const isPiecewise = model === 'piece';
  const borderLeft = Math.max(xmin,spec.start ?? xmin,model==='sqrt' ? b : xmin);
  const domains = model==='inverse'
    ? [[xmin,Math.max(xmin,b-0.0001)],[Math.min(xmax,b+0.0001),xmax]].filter(([lo,hi])=>lo<hi && (lo<b && hi<b || lo>b && hi>b))
    : [[borderLeft,xmax]];
  const value = ({
    line:x=>a*x+b,
    quad:x=>(a*x+b)*x+c,
    inverse:x=>a/(x-b)+c,
    sqrt:x=>a*Math.sqrt(x-b)+c,
    absolute:x=>a*Math.abs(x-b)+c,
    cube:x=>a*(x-b)**3+c,
  })[model];

  function addSamples(samples) {
    for (let i=1;i<samples.length;i++) {
      const [x0,y0]=samples[i-1], [x1,y1]=samples[i];
      if (Math.max(y0,y1)<ymin || Math.min(y0,y1)>ymax) continue;
      function at(x,y) {
        const bounded=Math.min(ymax,Math.max(ymin,y));
        return [px(y===bounded ? x : x+(x1-x0)*(bounded-y)/(y1-y0)),py(bounded)];
      }
      const p=at(x0,y0), q=at(x1,y1);
      const last=curves.at(-1);
      if (last && Math.abs(last.at(-1)[0]-p[0])<0.00001 && Math.abs(last.at(-1)[1]-p[1])<0.00001) last.push(q);
      else curves.push([p,q]);
    }
  }
  if (isPiecewise) addSamples(coeff);
  else for (const [lo,hi] of domains) {
    addSamples(Array.from({length:121},(_,i)=>{
      const x=lo+(hi-lo)*i/120;
      return [x,value(x)];
    }));
  }
  const axes = [
    [left,axesY,right+3,axesY],[right,axesY-2,right+3,axesY],[right,axesY+2,right+3,axesY],
    [axesX,bottom,axesX,top-2],[axesX-2,top+1,axesX,top-2],[axesX+2,top+1,axesX,top-2],
  ];
  const dots = isPiecewise ? [coeff[0],coeff.at(-1)].map(([x,y])=>[px(x),py(y)]) : [];
  return { grids,axes,labels,curves,dots };
}

function functionGraphImage(spec, index, numbered) {
  const namespace='http://www.w3.org/2000/svg';
  function shape(tag,attributes) {
    const node=document.createElementNS(namespace,tag);
    for(const [name,value] of Object.entries(attributes)) node.setAttribute(name,value);
    return node;
  }
  const svg=shape('svg',{
    class:'function-graph',viewBox:'0 0 144 128',role:'img',
    'aria-label': numbered ? 'График ' + index + ' на координатной сетке' : 'График на координатной сетке',
  });
  const {grids,axes,labels,curves,dots}=graphLayout(spec);
  function addLines(lines,color,width) {
    for(const [x1,y1,x2,y2] of lines) svg.append(shape('line',{x1,y1,x2,y2,stroke:color,'stroke-width':width}));
  }
  addLines(grids,'#d7cde6',0.43);
  addLines(axes,'#292144',0.79);
  for (const points of curves) svg.append(shape('polyline',{points:points.map(p=>p.join(',')).join(' '),'stroke-width':1.5,stroke:'#6f46aa',fill:'none'}));
  for (const [cx,cy] of dots) svg.append(shape('circle',{cx,cy,r:1.55,fill:'#6f46aa'}));
  for (const [label,x,y,align] of labels) {
    const node=shape('text',{x,y,fill:'#292144','font-size':6.2,'text-anchor':{left:'start',center:'middle',right:'end'}[align]});
    node.textContent=label;
    svg.append(node);
  }
  return svg;
}

function drawPdfFunctionGraph(doc,spec,left,top,width) {
  const {grids,axes,labels,curves,dots}=graphLayout(spec);
  const scale=width/functionPlotSize, x=value=>left+value*scale, y=value=>top+value*scale;
  function addLines(lines,color,weight) {
    doc.setDrawColor(color);
    doc.setLineWidth(weight);
    for(const [x1,y1,x2,y2] of lines) doc.line(x(x1),y(y1),x(x2),y(y2));
  }
  addLines(grids,'#d7cde6',0.15);
  addLines(axes,'#292144',0.30);
  doc.setDrawColor('#6f46aa');
  doc.setLineWidth(0.52);
  for(const path of curves) {
    const deltas=path.slice(1).map(([nx,ny],i)=>[(nx-path[i][0])*scale,(ny-path[i][1])*scale]);
    doc.lines(deltas,x(path[0][0]),y(path[0][1]));
  }
  doc.setFillColor('#6f46aa');
  for(const [cx,cy] of dots) doc.circle(x(cx),y(cy),0.72,'F');
  doc.setFontSize(width<54?6.6:8);
  for(const [label,px,py,align] of labels) doc.text(label,x(px),y(py),{align});
}

function functionRowsHeight(item) {
  return item.graphChoices ? 83 : 102;
}

function writeFunctionGraphs(doc,item,x,y,width) {
  doc.setFontSize(11);
  const lines=doc.splitTextToSize(item.problem,width);
  lines.forEach((line,i)=>doc.text(line,x,y+i*4.8));
  let graphTop=y+lines.length*4.8+3;
  if (item.graphChoices) {
    item.graphChoices.forEach((choice,i)=>{
      const column=x+i*width/3;
      writeBankFormula(doc,[(item.reverseMatch ? i+1 : 'АБВ'[i]) + ') ',...choice],column,graphTop+4,10);
    });
    graphTop+=14;
  }
  const graphWidth=item.graphs.length===1 ? 76 : (width-4)/3;
  item.graphs.forEach((spec,i)=>{
    const column=item.graphs.length===1 ? x+5 : x+i*(graphWidth+2);
    if(item.graphs.length>1) {
      doc.setFontSize(9);
      doc.text((item.reverseMatch ? 'АБВ'[i] : i+1)+')',column+4,graphTop+2);
    }
    drawPdfFunctionGraph(doc,spec,column,graphTop,graphWidth);
  });
}
