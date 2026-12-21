function writeBankFormula(doc, tokens, left, y, size = 12) {
  let at = left;
  for (const token of tokens) {
    doc.setFontSize(size);
    if (typeof token === 'string') {
      doc.text(token, at, y);
      at += doc.getTextWidth(token);
    } else if (Array.isArray(token)) {
      const [top, bottom] = token;
      const width = Math.max(doc.getTextWidth(top), doc.getTextWidth(bottom)) + 3;
      doc.text(top, at + width / 2, y - 2, { align: 'center' });
      doc.setDrawColor('#292144');
      doc.setLineWidth(0.25);
      doc.line(at + 0.6, y - 0.6, at + width - 0.6, y - 0.6);
      doc.text(bottom, at + width / 2, y + 3.8, { align: 'center' });
      at += width;
    } else {
      const right = writeBankFormula(doc, token.root, at + 6, y, size);
      doc.setDrawColor('#292144');
      doc.setLineWidth(0.25);
      doc.line(at, y + 0.9, at + 1.3, y + 0.3);
      doc.line(at + 1.3, y + 0.3, at + 2.8, y + 4.7);
      doc.line(at + 2.8, y + 4.7, at + 5.3, y - 6.4);
      doc.line(at + 5.3, y - 6.4, right + 0.8, y - 6.4);
      at = right + 1;
    }
  }
  return at;
}

function makeSelectionPdf(entries, fontBinary, Pdf) {
  const doc = new Pdf({ format: 'a4', unit: 'mm', compress: true, putOnlyUsedFonts: true });
  doc.addFileToVFS('DejaVuSans.ttf', fontBinary);
  doc.addFont('DejaVuSans.ttf', 'DejaVuSans', 'normal');
  doc.setFont('DejaVuSans', 'normal');
  doc.setProperties({ title: 'Подборка заданий по математике', author: 'Просто математика' });
  doc.setTextColor('#292144');
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 17;
  const perPage = 7;


  for (let start = 0; start < entries.length; start += perPage) {
    if (start) doc.addPage();
    doc.setFillColor('#F4EFFA');
    doc.roundedRect(margin, 13, pageWidth - 2 * margin, 23, 3, 3, 'F');
    doc.setFontSize(10);
    doc.text('ПРОСТО МАТЕМАТИКА  ·  МОЛДОВА', margin + 5, 21);
    doc.setFontSize(18);
    doc.text('Подборка заданий', margin + 5, 30);
    doc.setFontSize(10);
    doc.text('Имя ____________________________________    Дата ______________', margin, 44);

    for (const [offset, entry] of entries.slice(start, start + perPage).entries()) {
      const row = 56 + offset * 31;
      const { item } = entry;
      doc.setFontSize(9);
      doc.setTextColor('#503885');
      doc.text((start + offset + 1) + '.  ' + entry.source, margin, row);
      doc.setTextColor('#292144');
      if (item.statement) {
        doc.setFontSize(10);
        doc.text(item.prompt, margin, row + 5);
        writeBankFormula(doc, item.statement, margin, row + 15);
      } else if (item.equation) {
        doc.setFontSize(10);
        doc.text(item.type === 'rational' ? 'Реши уравнение на множестве ℝ. Укажи ОДЗ.' : 'Реши уравнение на множестве ℝ.', margin, row + 5);
        writeBankFormula(doc, item.equation, margin, row + 15);
      } else {
        doc.setFontSize(10);
        doc.text('Найди a, b и частное от деления b на a.', margin, row + 5);
        writeBankFormula(doc, ['a = ' + item.a + ',   b = ' + item.b + ',   ', ['b','a'], ' = ?'], margin, row + 15);
      }
      doc.setDrawColor('#D8CDE5');
      doc.setLineWidth(0.18);
      doc.line(margin, row + 24, pageWidth - margin, row + 24);
    }

    doc.setFontSize(9);
    const page = Math.floor(start / perPage) + 1;
    doc.text('Страница ' + page + ' из ' + Math.ceil(entries.length / perPage), pageWidth - margin, 285, { align: 'right' });
  }
  return doc;
}

async function downloadSelectionPdf(entries) {
  const response = await fetch('pdf/DejaVuSans.ttf');
  if (!response.ok) throw new Error('Не удалось загрузить шрифт.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  let fontBinary = '';
  for (let start = 0; start < bytes.length; start += 8192) {
    fontBinary += String.fromCharCode(...bytes.subarray(start, start + 8192));
  }
  makeSelectionPdf(entries, fontBinary, window.jspdf.jsPDF).save('Prosto_Matematika_Podborka.pdf');
}
