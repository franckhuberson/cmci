import type { Subject } from '../types';
import { CLASSES } from '../data/subjectsData';

const escapeHtml = (value: string): string => value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[character] ?? character));

export function usePdfExport() {
    const exportPDF = (
        average: number,
        selectedClassId: string,
        subjects: Subject[]
    ): Promise<void> => {
        return new Promise((resolve) => {
            const className = escapeHtml(CLASSES.find(c => c.id === selectedClassId)?.name || '');
            const avgValue = Number(average);
            const subjectsWithAverages = subjects.filter(subject =>
                subject.note !== null && subject.note !== undefined && !isNaN(Number(subject.note))
            );
            const printWindow = window.open('', '_blank', 'width=800,height=600');

            if (!printWindow) {
                alert('Veuillez autoriser les pop-ups pour générer le PDF');
                resolve();
                return;
            }

            const dateStr = new Date().toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
            const safeDate = escapeHtml(dateStr);
            const progress = Math.max(0, Math.min(100, avgValue / 20 * 100));

            const html = `
                <!DOCTYPE html>
                <html lang="fr">
                  <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Bulletin CMCI</title>
                    <style>
                      * { margin: 0; padding: 0; box-sizing: border-box; }
                      @page { size: A4; margin: 16mm; }
                      body { font-family: Inter, -apple-system, 'Helvetica Neue', Arial, sans-serif; max-width: 760px; margin: 0 auto; color: #171816; background: #f5f5f1; }
                      .header { display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 23px 25px; background: #20211f; color: #f6f6f2; }
                      .brand { display: flex; align-items: center; gap: 13px; }
                      .brand-mark { position: relative; display: grid; width: 44px; height: 44px; place-items: center; overflow: hidden; background: #d9ff48; color: #171816; font-size: 14px; font-weight: 850; letter-spacing: -.09em; }
                      .brand-mark i { position: absolute; width: 20px; height: 20px; right: -6px; bottom: -7px; border: 1px solid rgba(23,24,22,.45); border-radius: 50%; }
                      .brand-mark i::after { content: ''; position: absolute; inset: 4px; border: 1px solid rgba(23,24,22,.45); border-radius: 50%; }
                      .brand-copy h1 { font-size: 22px; line-height: 1; letter-spacing: -.06em; }
                      .brand-copy p { margin-top: 6px; color: #b7b9b2; font-size: 9px; letter-spacing: .1em; text-transform: uppercase; }
                      .doc-label { color: #d9ff48; font-size: 9px; font-weight: 700; letter-spacing: .14em; text-align: right; }
                      .doc-label span { display: block; margin-top: 7px; color: #a9aaa4; font-size: 9px; font-weight: 450; letter-spacing: .05em; }
                      .class-info { display: flex; justify-content: space-between; align-items: center; gap: 18px; margin: 18px 0 22px; padding: 15px 18px; border-left: 3px solid #d9ff48; background: #fff; }
                      .class-info strong { font-size: 14px; }
                      .class-info .date { display: flex; align-items: center; gap: 7px; color: #777a74; font-size: 10px; }
                      .class-info svg { width: 14px; height: 14px; color: #676b5b; }
                      table { width: 100%; border-collapse: collapse; margin-bottom: 22px; background: #fff; font-size: 11px; }
                      th { padding: 10px 12px; border-bottom: 1px solid #e4e5df; color: #777a74; font-size: 9px; font-weight: 700; letter-spacing: .12em; text-align: left; text-transform: uppercase; }
                      th.center, td.center { text-align: center; }
                      td { padding: 9px 12px; border-bottom: 1px solid #eeefe9; }
                      tbody tr:last-child td { border-bottom: 0; }
                      .result { padding: 23px 25px; color: #f6f6f2; background: #20211f; }
                      .result .label { color: #b7b9b2; font-size: 10px; }
                      .result .value { margin-top: 4px; color: #d9ff48; font-size: 45px; font-weight: 650; letter-spacing: -.07em; line-height: 1; }
                      .result .value span { margin-left: 5px; color: #a9aaa4; font-size: 17px; font-weight: 450; letter-spacing: -.02em; }
                      .result .bar { width: 65%; height: 4px; margin: 14px 0 12px; background: rgba(255,255,255,.16); }
                      .result .bar .fill { width: ${progress}%; height: 100%; background: #d9ff48; }
                      .result .status { color: #f6f6f2; font-size: 11px; font-weight: 600; }
                      .footer { display: flex; justify-content: space-between; gap: 12px; margin-top: 20px; padding-top: 12px; border-top: 1px solid #dedfd8; color: #777a74; font-size: 8px; }
                      @media print { body { background: #fff; } .header, .result { print-color-adjust: exact; -webkit-print-color-adjust: exact; } }
                      @media (max-width: 520px) { body { padding: 12px; } .header { padding: 17px; } .doc-label { font-size: 8px; } .class-info { align-items: flex-start; flex-direction: column; gap: 8px; } }
                    </style>
                  </head>
                  <body>
                    <header class="header">
                      <div class="brand">
                        <span class="brand-mark" aria-hidden="true">CM<i></i></span>
                        <div class="brand-copy"><h1>CMCI</h1><p>Éducation · Côte d'Ivoire</p></div>
                      </div>
                      <div class="doc-label">MOYENNES PAR MATIÈRE<span>CALCUL TRIMESTRIEL</span></div>
                    </header>
                    <div class="class-info">
                      <p><strong>Classe — ${className}</strong></p>
                      <p class="date"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M7.5 3.5v3M16.5 3.5v3M3.5 9h17"/></svg>${safeDate}</p>
                    </div>
                    <table>
                      <thead><tr><th>Matière</th><th class="center">Coefficient</th><th class="center">Moyenne /20</th></tr></thead>
                      <tbody>
                        ${subjectsWithAverages.map(subject => {
                            const noteValue = Number(subject.note);
                            const isTice = subject.name.includes('TICE');
                            const safeSubjectName = escapeHtml(subject.name);
                            const safeCoefficient = escapeHtml(String(subject.coef));
                            return `
                              <tr>
                                <td style="${isTice ? 'color:#999;font-style:italic;' : 'color:#333;'}">${safeSubjectName}</td>
                                <td class="center" style="color:#666;">${safeCoefficient}</td>
                                <td class="center" style="font-weight:650;color:${noteValue >= 10 ? '#4c6d00' : '#777a74'};">${noteValue}/20</td>
                              </tr>
                            `;
                        }).join('')}
                      </tbody>
                    </table>
                    <section class="result">
                      <p class="label">Moyenne trimestrielle</p>
                      <p class="value">${avgValue.toFixed(2)}<span>/20</span></p>
                      <div class="bar"><div class="fill"></div></div>
                      <p class="status">${avgValue >= 10 ? 'Félicitations ! Admis(e)' : 'Courage, continue tes efforts.'}</p>
                    </section>
                    <footer class="footer">
                      <span>CMCI · Calcul de moyenne en Côte d'Ivoire</span>
                      <span>Circulaire N°275 · 2026</span>
                      <span>${safeDate}</span>
                    </footer>
                    <script>
                      window.onload = function() { setTimeout(function() { window.print(); }, 500); };
                    <\/script>
                  </body>
                </html>
            `;

            printWindow.document.write(html);
            printWindow.document.close();
            printWindow.focus();
            resolve();
        });
    };

    return { exportPDF };
}
