import {cart, removeFromCart, updateDeliveryOption} from '../../data/cart.js'; // Warenkorb-Funktionen holen
import {products, getProduct} from '../../data/products.js'; // Produkte holen
import {formatCurrency} from '../utils/money.js'; // Preis-Formatierung holen
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js'; // Test-Import, ungenutzt
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'; // Datums-Bibliothek
import {deliveryOptions, getDeliveryOption} from '../../data/deliveryOptions.js'; // Lieferarten holen
import {renderPaymentSummary} from './paymentSummary.js'; // Kostenübersicht holen

export function renderOrderSummary() { // Warenkorb-Liste bauen
  let cartSummaryHTML = ''; // Hier sammeln wir HTML

  cart.forEach((cartItem) => { // Für jeden Eintrag
    const productId = cartItem.productId; // ID des Produkts

    const matchingProduct = getProduct(productId); // Ganzes Produkt nachschlagen

    const deliveryOptionId = cartItem.deliveryOptionId; // Gewählte Lieferart-ID

    const deliveryOption = getDeliveryOption(deliveryOptionId); // Lieferart nachschlagen

    const today = dayjs(); // Heutiges Datum
    const deliveryDate = today.add( // Lieferdatum ausrechnen
      deliveryOption.deliveryDays, // Plus Liefertage
      'days'
    );
    const dateString = deliveryDate.format( // Datum als Text
      'dddd, MMMM D' // z. B. Monday, November 3
    );

    // HTML für einen Warenkorb-Eintrag
    cartSummaryHTML += `
      <div class="cart-item-container
        js-cart-item-container
        js-cart-item-container-${matchingProduct.id}">
        <div class="delivery-date">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image"
            src="${matchingProduct.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${matchingProduct.name}
            </div>
            <div class="product-price">
              ${matchingProduct.getPrice()}
            </div>
            <div class="product-quantity
              js-product-quantity-${matchingProduct.id}">
              <span>
                Quantity: <span class="quantity-label">${cartItem.quantity}</span>
              </span>
              <span class="update-quantity-link link-primary">
                Update
              </span>
              <span class="delete-quantity-link link-primary js-delete-link
                js-delete-link-${matchingProduct.id}"
                data-product-id="${matchingProduct.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            ${deliveryOptionsHTML(matchingProduct, cartItem)}
          </div>
        </div>
      </div>
    `;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem) { // HTML für Lieferarten
    let html = ''; // Hier sammeln wir HTML

    deliveryOptions.forEach((deliveryOption) => { // Für jede Lieferart
      const today = dayjs(); // Heutiges Datum
      const deliveryDate = today.add( // Lieferdatum ausrechnen
        deliveryOption.deliveryDays,
        'days'
      );
      const dateString = deliveryDate.format( // Datum als Text
        'dddd, MMMM D'
      );

      const priceString = deliveryOption.priceCents === 0 // Kostenlos?
        ? 'FREE' // Ja: FREE
        : `$${formatCurrency(deliveryOption.priceCents)} -`; // Nein: Preis

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId; // Ist sie gewählt?

      // HTML für eine Lieferart mit Radio-Button
      html += `
        <div class="delivery-option js-delivery-option"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${deliveryOption.id}">
          <input type="radio"
            ${isChecked ? 'checked' : ''}
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString} Shipping
            </div>
          </div>
        </div>
      `
    });

    return html; // Fertiges HTML zurück
  }

  document.querySelector('.js-order-summary') // Bereich links
    .innerHTML = cartSummaryHTML; // HTML einsetzen

  document.querySelectorAll('.js-delete-link') // Alle Delete-Links
    .forEach((link) => { // Für jeden Link
      link.addEventListener('click', () => { // Bei Klick
        const productId = link.dataset.productId; // ID aus data-Attribut
        removeFromCart(productId); // Aus Warenkorb löschen

        const container = document.querySelector( // Passenden Eintrag finden
          `.js-cart-item-container-${productId}`
        );
        container.remove(); // Von Seite entfernen

        renderPaymentSummary(); // Kosten neu berechnen
      });
    });

  document.querySelectorAll('.js-delivery-option') // Alle Lieferarten
    .forEach((element) => { // Für jede
      element.addEventListener('click', () => { // Bei Klick
        const {productId, deliveryOptionId} = element.dataset; // Beide IDs auslesen
        updateDeliveryOption(productId, deliveryOptionId); // Im Warenkorb ändern
        renderOrderSummary(); // Liste neu bauen
        renderPaymentSummary(); // Kosten neu bauen
      });
    });
}
