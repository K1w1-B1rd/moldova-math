const mathNamespace = 'http://www.w3.org/1998/Math/MathML';

function mathElement(name,...children) {
  const element = document.createElementNS(mathNamespace,name);
  element.append(...children);
  return element;
}

function mathMarkup(expression) {
  if (typeof expression === 'string') {
    const operator = /^[+−·:=<>(),;]$/u.test(expression);
    const identifier = /^(lim|ln|log|sin|cos|tg|[a-zαβγπ])$/u.test(expression);
    const number = /^−?\d+(,\d+)?$/u.test(expression);
    const name = operator ? 'mo' : identifier ? 'mi' : number ? 'mn' : 'mtext';
    const node=mathElement(name);
    node.textContent=name==='mtext'?expression.replaceAll(' ','\u00a0'):expression;
    return node;
  }
  const [kind,...args]=expression;
  if (kind==='matrix') {
    const table=mathElement('mtable', ...args.map(row =>
      mathElement('mtr', ...row.map(value => mathElement('mtd', mathMarkup(value))))
    ));
    return mathElement('mrow', mathMarkup('('), table, mathMarkup(')'));
  }
  if (kind==='root' && args[1]==='2') return mathElement('msqrt', mathMarkup(args[0]));
  if (kind==='overline') {
    const accent = mathElement('mo','¯');
    accent.setAttribute('stretchy','true');
    const marked = mathElement('mover', mathMarkup(args[0]), accent);
    marked.setAttribute('accent','true');
    return marked;
  }
  const tags={row:'mrow',frac:'mfrac',sup:'msup',sub:'msub',under:'munder',root:'mroot'};
  return mathElement(tags[kind],...args.map(mathMarkup));
}

function visibleMath(expression) {
  const node=mathElement('math',mathMarkup(expression));
  node.setAttribute('display','inline');
  return node;
}

function mathPdfBox(doc, expression, size) {
  const mm=size*25.4/72;
  if(typeof expression==='string') {
    doc.setFontSize(size);
    return {
      width:doc.getTextWidth(expression),top:mm*0.77,bottom:mm*0.23,
      draw(x,y){doc.setFontSize(size);doc.text(expression,x,y);},
    };
  }
  const [kind,...args]=expression;
  if(kind==='matrix') {
    const rows=args.map(row=>row.map(value=>mathPdfBox(doc,value,size*0.86)));
    const columnWidths=rows[0].map((_,i)=>Math.max(...rows.map(row=>row[i].width)));
    const rowBounds=rows.map(row=>({
      top:Math.max(...row.map(cell=>cell.top)),
      bottom:Math.max(...row.map(cell=>cell.bottom)),
    }));
    const rowGap=mm*0.28, columnGap=mm*0.65, padding=mm*0.72;
    const height=rowBounds.reduce((sum,row)=>sum+row.top+row.bottom,0)+rowGap*(rows.length-1);
    const width=columnWidths.reduce((sum,w)=>sum+w,0)+columnGap*(columnWidths.length-1)+padding*2;
    const top=height/2+mm*0.26, bottom=height-top;
    return {width,top,bottom,draw(x,y){
      let rowTop=y-top;
      rows.forEach((row,i)=>{
        let left=x+padding;
        const baseline=rowTop+rowBounds[i].top;
        row.forEach((cell,j)=>{
          cell.draw(left+(columnWidths[j]-cell.width)/2,baseline);
          left+=columnWidths[j]+columnGap;
        });
        rowTop+=rowBounds[i].top+rowBounds[i].bottom+rowGap;
      });
      doc.setDrawColor('#292144');
      doc.setLineWidth(0.20);
      for (const [edge,direction] of [[x+padding*0.65,-1],[x+width-padding*0.65,1]]) {
        const bend=padding*0.70*direction;
        const span=bottom+top;
        doc.lines([[bend,span*0.22,bend,span*0.78,0,span]],edge,y-top,[1,1],'S');
      }
    }};
  }
  if(kind==='overline') {
    const body=mathPdfBox(doc,args[0],size);
    const gap=mm*0.12;
    return {...body,top:body.top+gap,draw(x,y){
      body.draw(x,y);
      doc.setDrawColor('#292144');
      doc.setLineWidth(0.18);
      doc.line(x,y-body.top,x+body.width,y-body.top);
    }};
  }
  if(kind==='row') {
    const parts=args.map(arg=>mathPdfBox(doc,arg,size));
    return {
      width:parts.reduce((w,part)=>w+part.width,0),
      top:Math.max(...parts.map(p=>p.top)),bottom:Math.max(...parts.map(p=>p.bottom)),
      draw(x,y){for(const p of parts){p.draw(x,y);x+=p.width;}},
    };
  }
  if(kind==='frac') {
    const [a,b]=args.map(arg=>mathPdfBox(doc,arg,size*0.87));
    const gap=mm*0.13,yLine=-mm*0.25,width=Math.max(a.width,b.width)+gap*2;
    const top=a.top+a.bottom+gap-yLine,bottom=b.top+b.bottom+gap+yLine;
    return {width,top,bottom,draw(x,y){
      a.draw(x+(width-a.width)/2,y+yLine-gap-a.bottom);
      b.draw(x+(width-b.width)/2,y+yLine+gap+b.top);
      doc.setDrawColor('#292144');doc.setLineWidth(0.18);doc.line(x,y+yLine,x+width,y+yLine);
    }};
  }
  if(kind==='root') {
    const radical=mathPdfBox(doc,args[0],size);
    const index=args[1]==='2'?null:mathPdfBox(doc,args[1],size*0.55);
    const gap=mm*0.1, hook=mm*0.70+(index?index.width*0.5:0);
    const rise=radical.top+gap, low=Math.max(radical.bottom,mm*0.10);
    return {width:hook+radical.width+gap,top:rise+gap,bottom:low,draw(x,y){
      if(index) index.draw(x,y-mm*0.47);
      radical.draw(x+hook,y);
      const points=[[x+hook*0.44,y-mm*0.17],[x+hook*0.58,y+low*0.70],[x+hook*0.91,y-rise],[x+hook+radical.width+gap,y-rise]];
      doc.setDrawColor('#292144');doc.setLineWidth(0.19);
      for(let i=1;i<points.length;i++) doc.line(...points[i-1],...points[i]);
    }};
  }
  const base=mathPdfBox(doc,args[0],size);
  const mark=mathPdfBox(doc,args[1],size*0.68);
  if(kind==='under') {
    const width=Math.max(base.width,mark.width);
    const offset=base.bottom+mark.top+mm*0.08;
    return {width,top:base.top,bottom:offset+mark.bottom,draw(x,y){
      base.draw(x+(width-base.width)/2,y);
      mark.draw(x+(width-mark.width)/2,y+offset);
    }};
  }
  const offset=kind==='sup' ? -base.top*0.67-mark.bottom : Math.max(mm*0.25,base.bottom*0.6);
  return {width:base.width+mark.width,top:Math.max(base.top,mark.top-offset),bottom:Math.max(base.bottom,mark.bottom+offset),draw(x,y){
    base.draw(x,y);mark.draw(x+base.width,y+offset);
  }};
}

function mathPdfLayout(doc,item,width) {
  let size=15;
  let box=mathPdfBox(doc,item.math,size);
  if(box.width>width) box=mathPdfBox(doc,item.math,size*width/box.width);
  doc.setFontSize(10);
  const notes=item.note?doc.splitTextToSize(item.note,width):[];
  return {box,notes,height:18+box.top+box.bottom+notes.length*4.8};
}

function writeMathPdf(doc,item,layout,x,y) {
  const {box,notes}=layout;
  doc.setFontSize(10);
  doc.text(item.prompt,x,y);
  const baseline=y+4+box.top;
  box.draw(x,baseline);
  doc.setFontSize(10);
  notes.forEach((note,i)=>doc.text(note,x,baseline+box.bottom+5+i*4.8));
}

function partLabel(index) { return 'abc'[index]+')'; }

function multipartPdfLayout(doc,item,width) {
  const intro=mathPdfBox(doc,item.math,13);
  const parts=item.parts.map((part,index)=>{
    doc.setFontSize(10);
    const lines=doc.splitTextToSize(partLabel(index)+' '+part.prompt,width);
    const formula=part.math ? mathPdfBox(doc,part.math,12.5) : null;
    return {lines,formula,height:lines.length*4.6+(formula ? formula.top+formula.bottom+2 : 0)};
  });
  return {intro,parts,height:intro.top+intro.bottom+8+parts.reduce((sum,part)=>sum+part.height+4,0)};
}

function writeMathPartPdf(doc,part,x,top) {
  doc.setFontSize(10);
  part.lines.forEach((line,i)=>doc.text(line,x,top+3.4+i*4.6));
  if (part.formula) part.formula.draw(x,top+part.lines.length*4.6+1+part.formula.top);
}

function writeMultipartPdf(doc,layout,x,top) {
  layout.intro.draw(x,top+layout.intro.top);
  let at=top+layout.intro.top+layout.intro.bottom+4;
  for (const part of layout.parts) {
    writeMathPartPdf(doc,part,x,at);
    at+=part.height+4;
  }
}
