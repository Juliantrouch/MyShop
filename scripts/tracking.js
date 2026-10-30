import {orders} from '../data/orders.js'; // Bestellungen holen
import {getProduct, loadProductsFetch} from '../data/products.js'; //Produkte holen
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'; // Datums-Biblothek

async function loadPage(){ //Seite aufbauen
  await loadProductsFetch(); // Erst Produkte laden

  const url = new URL(window.location.href); //Aktuelle Adresse als Objekt
  const orderId = url.searchParams.get('orderId'); // orderId aus Adresse
  const productId = url.searchParams.get('productId'); // productId aus Adresse

  console.log(orderId, productId); // Test
}

loadPage(); // Seite starten