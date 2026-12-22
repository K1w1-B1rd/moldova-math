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
  let row = 56;
  function header() {
    doc.setFillColor('#F4EFFA');
    doc.roundedRect(margin, 13, pageWidth - 2 * margin, 23, 3, 3, 'F');
    doc.setTextColor('#292144');
    doc.setFontSize(10);
    doc.text('ПРОСТО МАТЕМАТИКА  ·  МОЛДОВА', margin + 5, 21);
    doc.setFontSize(18);
    doc.text('Подборка заданий', margin + 5, 30);
    doc.setFontSize(10);
    doc.text('Имя ____________________________________    Дата ______________', margin, 44);
  }
  header();
  for (const [index, entry] of entries.entries()) {
    const { item } = entry;
    doc.setFontSize(11);
    const lines = item.problem ? doc.splitTextToSize(item.problem, pageWidth - margin * 2) : [];
    const height = item.problem ? 16 + lines.length * 5 : 31;
    if (row + height > 275) {
      doc.addPage();
      row = 56;
      header();
    }
    doc.setFontSize(9);
    doc.setTextColor('#503885');
    doc.text((index + 1) + '.  ' + entry.source, margin, row);
    doc.setTextColor('#292144');
    if (item.problem) {
      doc.setFontSize(11);
      lines.forEach((line, i) => doc.text(line, margin, row + 6 + 5 * i));
    } else if (item.statement) {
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
    doc.line(margin, row + height - 7, pageWidth - margin, row + height - 7);
    row += height;
  }
  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page);
    doc.setFontSize(9);
    doc.text('Страница ' + page + ' из ' + pages, pageWidth - margin, 285, { align: 'right' });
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
