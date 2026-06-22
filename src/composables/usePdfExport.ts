// src/composables/usePdfExport.ts (Version simplifiée avec approche différente)

import type { Subject } from '../types';
import { CLASSES } from '../data/subjectsData';

export function usePdfExport() {
    const exportPDF = (
        average: number,
        selectedClassId: string,
        subjects: Subject[]
    ): Promise<void> => {
        return new Promise((resolve) => {
            const className = CLASSES.find(c => c.id === selectedClassId)?.name || '';
            const avgValue = Number(average);
            
            const subjectsWithNotes = subjects.filter(s => {
                const note = s.note;
                return note !== null && note !== undefined && note !== '' && !isNaN(Number(note));
            });

            // Créer une fenêtre d'impression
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

            const html = `
                <!DOCTYPE html>
                <html>
                  <head>
                    <meta charset="UTF-8">
                    <title>Bulletin CMCI</title>
                    <style>
                      * { margin: 0; padding: 0; box-sizing: border-box; }
                      body { 
                        font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif; 
                        padding: 40px; 
                        max-width: 700px; 
                        margin: 0 auto; 
                        background: white;
                        color: #1a1a1a;
                      }
                      .tricolor { display: flex; height: 4px; margin-bottom: 30px; }
                      .tricolor .orange { flex: 1; background: #FF8200; }
                      .tricolor .white { flex: 1; background: #ffffff; border-left: 1px solid #eee; border-right: 1px solid #eee; }
                      .tricolor .green { flex: 1; background: #009A44; }
                      .header { text-align: center; margin-bottom: 25px; }
                      .logo { display: inline-block; width: 48px; height: 48px; background: linear-gradient(135deg, #FF8200, #e67500); border-radius: 50%; color: white; font-size: 24px; font-weight: 700; line-height: 48px; text-align: center; }
                      h1 { color: #1a1a1a; font-size: 24px; font-weight: 700; margin: 8px 0 2px; }
                      .subtitle { color: #999; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; }
                      .class-info { background: #f8f9fa; padding: 14px 18px; border-radius: 12px; margin-bottom: 25px; border-left: 3px solid #FF8200; }
                      table { width: 100%; border-collapse: collapse; margin-bottom: 25px; font-size: 13px; }
                      th { padding: 8px 10px; text-align: left; border-bottom: 2px solid #e9ecef; }
                      th.center { text-align: center; }
                      td { padding: 7px 10px; border-bottom: 1px solid #f1f3f5; }
                      td.center { text-align: center; }
                      .result { padding: 24px; border-radius: 14px; text-align: center; color: white; background: ${avgValue >= 10 ? '#009A44' : '#FF8200'}; }
                      .result .value { font-size: 40px; font-weight: 700; }
                      .result .value span { font-size: 20px; font-weight: 400; opacity: 0.7; }
                      .result .status { font-size: 16px; font-weight: 600; margin-top: 10px; }
                      .footer { text-align: center; margin-top: 30px; color: #ccc; font-size: 10px; border-top: 1px solid #f1f3f5; padding-top: 20px; }
                      @media print {
                        body { padding: 20px; }
                        .result { break-inside: avoid; }
                      }
                    </style>
                  </head>
                  <body>
                    <div class="tricolor"><div class="orange"></div><div class="white"></div><div class="green"></div></div>
                    <div class="header">
                      <div class="logo">C</div>
                      <h1>CMCI</h1>
                      <p class="subtitle">Calcul de moyenne · Côte d'Ivoire</p>
                    </div>
                    <div class="class-info">
                      <p><strong>📚 ${className}</strong></p>
                      <p style="font-size: 11px; color: #999; margin-top: 4px;">${dateStr}</p>
                    </div>
                    <table>
                      <thead><tr><th>Matière</th><th class="center">Coef.</th><th class="center">Note</th></tr></thead>
                      <tbody>
                        ${subjectsWithNotes.map(subject => {
                          const noteVal = Number(subject.note);
                          const isTice = subject.name.includes('TICE');
                          return `
                            <tr>
                              <td style="${isTice ? 'color: #999; font-style: italic;' : 'color: #333;'}">${subject.name}</td>
                              <td class="center" style="color: #666;">${subject.coef}</td>
                              <td class="center" style="font-weight: 600; ${noteVal >= 10 ? 'color: #009A44;' : 'color: #FF8200;'}">${noteVal}/20</td>
                            </tr>
                          `;
                        }).join('')}
                      </tbody>
                    </table>
                    <div class="result">
                      <p style="font-size: 12px; opacity: 0.8;">Moyenne générale</p>
                      <p class="value">${avgValue.toFixed(2)}<span>/20</span></p>
                      <div style="width: 60%; height: 3px; background: rgba(255,255,255,0.2); margin: 10px auto; border-radius: 2px;">
                        <div style="width: ${(avgValue / 20 * 100)}%; height: 100%; background: white; border-radius: 2px;"></div>
                      </div>
                      <p class="status">${avgValue >= 10 ? '✅ Félicitations ! Admis(e)' : '💪 Courage !'}</p>
                    </div>
                    <div class="footer">
                      <p>CMCI · Calcul de Moyenne Côte d'Ivoire</p>
                      <p>Conforme à la Circulaire N°275</p>
                    </div>
                    <script>
                      // Auto-print après chargement
                      window.onload = function() {
                        setTimeout(function() {
                          window.print();
                        }, 500);
                      };
                    <\/script>
                  </body>
                </html>
            `;

            printWindow.document.write(html);
            printWindow.document.close();
            printWindow.focus();
            
            // Résoudre après l'impression
            resolve();
        });
    };

    return {
        exportPDF
    };
}