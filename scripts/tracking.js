import {orders} from '../data/orders.js'; // Bestellungen holen
import {getProduct, loadProductsFetch} from '../data/products.js'; //Produkte holen
import {updateCartQuantity} from '../data/cart.js'; // Warenkorb-Zahl holen
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'; // Datums-Biblothek

async function loadPage(){ //Seite aufbauen
  await loadProductsFetch(); // Erst Produkte laden

  const url = new URL(window.location.href); //Aktuelle Adresse als Objekt
  const orderId = url.searchParams.get('orderId'); // orderId aus Adresse
  const productId = url.searchParams.get('productId'); // productId aus Adresse

const order = orders.find((order) => order.id === orderId); // Passende Bestellung suchen

if (!order) { // Nichts gefunden?
  document.querySelector('.js-order-tracking') // Bereich holen
  .innerHTML = 'Bestellung nicht gefunden.'; // Hinweis anzeigen
  return; // Hier aufhören
}

const product = getProduct(productId); // Name und Bild holen
const productDetails = order.products.find( // Produkt in der Bestellung suchen
  (details) => details.productId === productId // Gleiche ID?
);
const today = dayjs(); // Jetzt
const orderTime = dayjs(order.orderTime); // Bestellzeitpunkt
const deliveryTime = dayjs(productDetails.estimatedDeliveryTime); // Lieferzeitpunkt

let percentProgress = today.diff(orderTime) / deliveryTime.diff(orderTime) * 100; //Fortschritt in %
percentProgress = Math.min(percentProgress, 100); // Höchstens 100

const deliveryMessage = percentProgress >= 100 // Schon geliefert?
  ? 'Delivered on' // Ja
  : 'Arriving on'; // Nein

  const trackingHTML = `
    <a class="back-to-orders-link link-primary" href="orders.html">
      View all orders
    </a>
    
    <div class="delivery-date">
      ${deliveryMessage} ${deliveryTime.format('dddd, MMMM D')}
    </div>
    
    <div class="product-info">
      ${product.name}
    </div>
    
    <div class="product-info">
      Quantity: ${productDetails.quantity}
    </div>
    
    <img class="product-image" src="${product.image}">
    
    <div class="progress-labels-container">
      <div class="progress-label ${percentProgress < 50 ? 'current-status' : ''}">
        Preparing
      </div>
      <div class="progress-label ${percentProgress >= 50 && percentProgress < 100 ? 'current-status' : ''}">
        Shipped
      </div>
      <div class="progress-label ${percentProgress >= 100 ? 'current-status' : ''}">
        Delivered
      </div>
    </div>

    <div class="progress-bar-container">
      <div class="progress-bar" style="width: ${percentProgress}%;"></div>
    </div>
`;

document.querySelector('.js-order-tracking').innerHTML = trackingHTML; // Auf Seite setzen
}


updateCartQuantity();
loadPage(); // Seite starten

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
