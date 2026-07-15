function generateDiploma() {
  // Chiedi il nome
  const name = prompt('Inserisci il tuo nome da stampare sul diploma', 'Esploratore del Lago');
  if (!name) return;

  const date = new Date().toLocaleDateString('it-IT');

  // Genera il contenuto del diploma
  const preview = document.getElementById('diploma-preview');
  if (!preview) return;

  preview.innerHTML = `
    <div style="border: 4px solid #0F4C81; padding: 60px 40px; background: linear-gradient(135deg, #F7FFF7 0%, #E8F4F8 100%); border-radius: 16px; text-align: center; max-width: 800px; margin: 30px auto; box-shadow: 0 8px 32px rgba(15, 76, 129, 0.15);">
      
      <div style="margin-bottom: 30px; font-size: 48px;">🏆</div>
      
      <h2 style="color: #0F4C81; font-size: 36px; margin: 0 0 10px 0; letter-spacing: 2px;">DIPLOMA</h2>
      <h3 style="color: #2C8D69; font-size: 20px; margin: 0 0 30px 0; font-weight: 300;">Esploratore delle Isole Borromee</h3>
      
      <div style="display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 24px; border-top: 2px solid #D8B24B; border-bottom: 2px solid #D8B24B; padding: 40px 20px; margin: 40px 0; background: rgba(216, 178, 75, 0.1);">
        <div>
          <p style="font-size: 18px; margin: 0; color: #333;">Si certifica che</p>
          <p style="font-size: 32px; font-weight: bold; color: #0F4C81; margin: 20px 0;">${name}</p>
          <p style="font-size: 18px; margin: 0; color: #333;">ha completato con successo l'esperienza educativa</p>
        </div>
        <button style="display: inline-flex; align-items: center; justify-content: center; gap: 12px; padding: 24px 32px; border-radius: 999px; background: #0A3D5F; color: #fff; font-size: 22px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.18em; box-shadow: 0 18px 40px rgba(10, 61, 95, 0.35); border: 4px solid #5AB3D1; min-width: 260px; cursor: default; white-space: nowrap;">
          <span style="font-size: 24px;">✓</span>
          <span>COMPLETA LA MISSIONE</span>
        </button>
      </div>
      
      <p style="font-size: 18px; color: #0F4C81; margin: 30px 0 10px 0; font-style: italic;">
        Dimostrando dedizione, curiosità e spirito di esploratore nel scoprire la bellezza, la storia e la cultura del Lago Maggiore e delle sue isole straordinarie.
      </p>
      
      <p style="margin-top: 40px; font-size: 16px; color: #555;">
        <strong>Data di rilascio:</strong> ${date}
      </p>
      
      <p style="margin-top: 20px; font-size: 12px; color: #999; font-style: italic;">
        Certificato digitale personale - Valido come attestato di partecipazione
      </p>
      
      <button id="print-diploma" class="button button-primary" style="margin-top: 40px; padding: 12px 30px; font-size: 16px;">
        🖨️ Stampa Diploma
      </button>
    </div>
  `;

  // Aggiungi l'evento di stampa
  const printBtn = document.getElementById('print-diploma');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const genBtn = document.getElementById('generate-diploma');
  if (genBtn) {
    genBtn.addEventListener('click', generateDiploma);
  }
});
