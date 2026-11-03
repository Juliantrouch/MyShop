import {cart} from '../../data/cart.js'; // Warenkorb holen
import {getProduct} from '../../data/products.js'; // Produkt-Suche holen
import {getDeliveryOption} from '../../data/deliveryOptions.js'; // Lieferart-Suche holen
import {formatCurrency} from '../utils/money.js'; // Preis-Formatierung holen
import { addOrder } from '../../data/orders.js'; // Bestellung speichern

export function renderPaymentSummary() { // Kostenübersicht bauen
  let productPriceCents = 0; // Summe Produkte
  let shippingPriceCents = 0; // Summe Versand

  cart.forEach((cartItem) => { // Alle Einträge durchgehen
    const product = getProduct(cartItem.productId); // Produkt nachschlagen
    productPriceCents += product.priceCents * cartItem.quantity; // Preis mal Anzahl

    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId); // Lieferart nachschlagen
    shippingPriceCents += deliveryOption.priceCents; // Versand aufaddieren
  });

  const totalBeforeTaxCents = productPriceCents + shippingPriceCents; // Zwischensumme
  const taxCents = totalBeforeTaxCents * 0.1; // 10 % Steuer
  const totalCents = totalBeforeTaxCents + taxCents; // Gesamtsumme

  // HTML für die Kostenübersicht
  const paymentSummaryHTML = `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (3):</div>
      <div class="payment-summary-money">
        $${formatCurrency(productPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money">
        $${formatCurrency(shippingPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalBeforeTaxCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">
        $${formatCurrency(taxCents)}
      </div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalCents)}
      </div>
    </div>

    <button class="place-order-button button-primary
      js-place-order">
      Place your order
    </button>
  `;

  document.querySelector('.js-payment-summary') // Bereich rechts
    .innerHTML = paymentSummaryHTML; // HTML einsetzen

  document.querySelector('.js-place-order') // Bestell-Button
    .addEventListener('click', async () => { // Bei Klick, async
      if(!localStorage.getItem('loggedInUser')) { // Nicht eingeloggt?
        window.location.href = 'amazon.html?login=checkout.html';
      return; // Nicht bestellen
    }
      try{ // Versuchen
        const response = await fetch('https://supersimplebackend.dev/orders', {
        method: 'POST', // POST = Daten senden
        headers: { // Zusatzinfos
          'Content-Type': 'application/json' // Wir senden JSON
        },
        body: JSON.stringify({ // Inhalt als Text
          cart: cart // Warenkorb mitschicken
        })
      });

     const order = await response.json(); // Antwort = fertige Bestellung
     addOrder(order); // Bestellung speichern
      } catch (error) { // Bei Fehler
        console.log('Unexpected error. Try again later.'); // Fehlermeldung

      }
      
      window.location.href = 'orders.html'; // Zur Bestellseite wechseln
    });


}
