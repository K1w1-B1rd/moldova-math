function numberLineLayout(axis) {
  const values = [...new Set(axis.segments.flatMap(({ left, right }) => [left, right]))]
    .filter(value => value !== null).sort((a, b) => a - b);
  const position = value => values.length === 1 ? 50 : 30 + 40 * values.indexOf(value);
  return {
    spans: axis.segments.map(({ left, right }) => [left === null ? 3 : position(left), right === null ? 93 : position(right)]),
    points: values.map(value => ({
      x: position(value),
      label: String(value).replace('-', '−').replace('.', ','),
      closed: axis.segments.some(segment => (segment.left === value && segment.leftClosed)
        || (segment.right === value && segment.rightClosed)),
    })),
  };
}

function numberLineImage(axis) {
  const namespace = 'http://www.w3.org/2000/svg';
  function shape(tag, attributes) {
    const node = document.createElementNS(namespace, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    return node;
  }
  const svg = shape('svg', {
    viewBox: '0 0 100 19', class: 'number-axis', role: 'img', 'aria-label': axis.label,
  });
  const { spans, points } = numberLineLayout(axis);
  svg.append(shape('path', { d: 'M 3 8 H 97 M 93 5 L 97 8 L 93 11', fill: 'none', stroke: '#292144', 'stroke-width': 0.6 }));
  for (const [from, to] of spans) {
    svg.append(shape('line', { x1: from, x2: to, y1: 8, y2: 8, stroke: '#503885', 'stroke-width': 1.65 }));
  }
  for (const point of points) {
    svg.append(shape('circle', { cx: point.x, cy: 8, r: 1.63, fill: point.closed ? '#503885' : '#fff', stroke: '#503885', 'stroke-width': 0.65 }));
    const label = shape('text', { x: point.x, y: 16, 'text-anchor': 'middle', 'font-size': 4.65, fill: '#292144' });
    label.textContent = point.label;
    svg.append(label);
  }
  return svg;
}

function drawPdfNumberLine(doc, axis, x, y, width = 60) {
  const { spans, points } = numberLineLayout(axis);
  const at = percent => x + width * percent / 100;
  doc.setDrawColor('#292144');
  doc.setLineWidth(0.28);
  doc.line(at(3), y, at(97), y);
  doc.line(at(93), y - 1.55, at(97), y);
  doc.line(at(93), y + 1.55, at(97), y);
  doc.setDrawColor('#503885');
  doc.setLineWidth(0.8);
  for (const [from, to] of spans) doc.line(at(from), y, at(to), y);
  doc.setLineWidth(0.28);
  doc.setFontSize(9);
  for (const point of points) {
    doc.setFillColor(point.closed ? '#503885' : '#ffffff');
    doc.circle(at(point.x), y, 0.91, 'FD');
    doc.text(point.label, at(point.x), y + 5.2, { align: 'center' });
  }
}
