// ============================================================
// contatti.js - INVIO DEL FORM CON EMAILJS
// ============================================================


const EMAILJS_PUBLIC_KEY  = '2WPWpolPFzmG7-8_R';
const EMAILJS_SERVICE_ID  = 'service_qd4ztzd';
const EMAILJS_TEMPLATE_ID = 'template_3n4i3td';


// Collega EmailJS al tuo account
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });


document.addEventListener('DOMContentLoaded', function () {
  const form     = document.getElementById('form-contatti');
  const pulsante = document.getElementById('pulsante-invia');
  const esito    = document.getElementById('esito-invio');
  if (!form) return;

  // "submit" scatta quando si clicca "Invia messaggio"
  form.addEventListener('submit', async function (evento) {
    // Blocca il comportamento normale (ricaricare la pagina)
    evento.preventDefault();

    // 1) CONTROLLO DEI CAMPI
  
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      mostraEsito('Compila tutti i campi obbligatori.', 'errore');
      return;
    }

    // 2) INVIO
   
    pulsante.disabled = true;
    pulsante.textContent = 'Invio in corso...';
    mostraEsito('', '');

    try {
      // sendForm legge i campi del form usando il loro attributo name="..."
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);

      // 3a) TUTTO OK
      mostraEsito('Grazie! Il tuo messaggio è stato inviato, ti risponderò al più presto.', 'successo');
      form.reset();                              // svuota i campi
      form.classList.remove('was-validated');
    } catch (errore) {
      // 3b) QUALCOSA È ANDATO STORTO
      console.error('Errore EmailJS:', errore);
      mostraEsito('Si è verificato un errore. Riprova più tardi o scrivimi direttamente via email.', 'errore');
    } finally {
      
      pulsante.disabled = false;
      pulsante.textContent = 'Invia messaggio';
    }
  });

  // Mostra il messaggio sotto il form.
  // tipo = 'successo' (verde) oppure 'errore' (rosso): sono classi "alert" di Bootstrap
  function mostraEsito(testo, tipo) {
    esito.textContent = testo;
    esito.className = '';
    if (tipo === 'successo') esito.className = 'alert alert-success mb-0';
    if (tipo === 'errore')   esito.className = 'alert alert-danger mb-0';
  }
});
