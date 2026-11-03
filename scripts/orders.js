import {orders} from '../data/orders.js'; //Bestellungen holen
import { getProduct, loadProductsFetch } from '../data/products.js'; //Produkte holen
import {formatCurrency} from './utils/money.js'; //Preis-Formatierung holen
import {cart, addToCart, updateDeliveryOption, updateCartQuantity} from '../data/cart.js'; // Warenkorb-Funktionen holen
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';//Datums-Bibliothek

async function loadPage(){
  if(!localStorage.getItem('loggedInUser')){ // Nicht eingeloggt?
    window.location.href = 'amazon.html?login=orders.html'; // Login, danach zu den Bestellungen

    return; // Bestellungen nicht zeigen
  } // Seite aufbauen
  await loadProductsFetch(); // Erste Produkte laden

let ordersHTML = ''; // Hier sammeln wir HTML

orders.forEach((order) => { //Für jede Bestellung
const orderTimeString = dayjs(order.orderTime).format('MMMM D'); // Bestellung als Text

  ordersHTML += `
    <div class="order-container">
     <div class="order-header">
      <div class="order-header-left-section">
       <div class="order-date">
        <div class="order-header-label">Order Placed:</div>
        <div>${orderTimeString}</div>
       </div>
       <div class="order-total">
        <div class="order-header-label">Total:</div>
        <div>$${formatCurrency(order.totalCostCents)}</div>
       </div>
      </div>
      
      <div class="order-header-right-section">
        <div class="order-header-label">Order ID:</div>
        <div>${order.id}</div>
      </div>
     </div>
     
     <div class="order-details-grid">
      ${productListHTML(order)}
     </div>
    </div>
    `;
});
  if (orders.length === 0) { // Noch nichts bestellt?
    ordersHTML = '<div>Du hast noch nichts bestellt.</div>'; //Hinweis anzeigen
  }

document.querySelector('.js-orders-grid').innerHTML = ordersHTML; // Alles auf Seite setzen

document.querySelectorAll('.js-buy-again') // Alle "Buy it again"-Buttons
  .forEach((button) => { // Für jeden Button
    button.addEventListener('click', () => { // Bei Klick
      addToCart(button.dataset.productId); // Produkte im Warenkorb
      updateCartQuantity(); // Zahl oben aktualisieren
    });
  });

  updateCartQuantity(); // Zahl beim Laden anzeigen
}

function productListHTML(order) { // HTML für  Produkte einer Bestellung
  let productsListHTML = ''; // Hier sammeln wir HTML

  order.products.forEach((productDetails) => { // Für jedes Produkt der Bestellung
    const product = getProduct(productDetails.productId); //Ganzes Produkt nachschlagen
    const deliveryString = 
dayjs(productDetails.estimatedDeliveryTime).format('MMMM D'); // Lieferdatum als Text

    productsListHTML += `
      <div class="product-image-container">
        <img src="${product.image}">
      </div>
      
      <div class="product-details">
        <div class="product-name">
          ${product.name}
        </div>
        <div class="product-delivery-date">
          Arriving on: ${deliveryString}
        </div>
        <div class="product-quantity">
          Quantity: ${productDetails.quantity}
        </div>
        <button class="buy-again-button button-primary js-buy-again"
          data-product-id="${product.id}">
          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>
        </button>
      </div>
      
      <div class="product-actions">
        <a href="tracking.html?orderId=${order.id}&productId=${product.id}">
          <button class="track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
      `;
  });



  return productsListHTML; // Fertiges HTML zurück
}

loadPage(); //Seite starten

document.querySelector('.js-search-button') // Lupen-Button
  .addEventListener('click', () => { // Bei Klick
    searchProducts(); // Suche starten
  });

document.querySelector('.js-search-bar') // Suchfeld
  .addEventListener('keydown', (event) => { // Bei jedem Tastendruck
    if (event.key === 'Enter') { // War es Enter?
      searchProducts(); // Suche starten
    }
  });

function searchProducts() { // Zur Suche wechseln
  const search = document.querySelector('.js-search-bar').value; // Eingetippter Text
  window.location.href = `amazon.html?search=${search}`; // Startseite mit Suchbegriff öffnen
}
