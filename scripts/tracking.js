import {orders} from '../data/orders.js'; // Bestellungen holen
import {getProduct, loadProductsFetch} from '../data/products.js'; //Produkte holen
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

console.log(percentProgress); // Test
}

loadPage(); // Seite starten