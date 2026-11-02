import {renderOrderSummary} from './checkout/orderSummary.js'; // Warenkorb-Liste holen
import {renderPaymentSummary} from './checkout/paymentSummary.js'; // Kostenübersicht holen
import { loadProducts, loadProductsFetch } from '../data/products.js'; // Produkte laden
import { loadCart } from '../data/cart.js'; // Warenkorb laden

async function loadPage() { // async: darf await benutzen
   if (!localStorage.getItem('loggedInUser')) { // Nicht eingeloggt?
    window.location.href = 'amazon.html?login=open'; // Zum Shop mit Login-Fenster
    return; // Checkout nicht bauen
  }
  try{ // Versuchen
    //  throw 'error1';

await loadProductsFetch(); // Warten bis Produkte da


const value = await new Promise((resolve, reject) => { // Warten bis Warenkorb da
  // throw 'error2'; 
  loadCart(() => { // Warenkorb laden
      //reject('error3');
       resolve('value3'); // Fertig melden
    });
  });


  } catch (error){ // Bei Fehler
    console.log('Unexpected error. Pleasy try again later.'); // Fehlermeldung
  }

  renderOrderSummary(); // Warenkorb-Liste anzeigen
	renderPaymentSummary(); // Kosten anzeigen

}
loadPage(); // Seite starten


/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
  loadCart(() => { // Warenkorb laden
  resolve();
  });
})
]).then((values) => {
	renderOrderSummary(); // Warenkorb-Liste anzeigen
	renderPaymentSummary(); // Kosten anzeigen
})
*/

/*
new Promise((resolve) => {
  loadProducts(() => {
   resolve('value1');
});

}).then((value) => {
  return new Promise((resolve) => {
    loadCart(() => { // Warenkorb laden
    resolve();
    });
});

}).then(() => {
  renderOrderSummary(); // Warenkorb-Liste anzeigen
  renderPaymentSummary(); // Kosten anzeigen
});
*/

/*
loadProducts(() => {
  loadCart(() => { // Warenkorb laden

  })
});
*/
