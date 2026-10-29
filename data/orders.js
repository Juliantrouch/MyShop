export const orders = JSON.parse(localStorage.getItem('orders')) || []; // Gespeicherte Bestellungen oder leer

export function addOrder(order) { // Neue Bestellung hinzufügen
  orders.unshift(order); // Vorne einfügen, neueste zuerst
  saveToStorage(); // Speichern
}

function saveToStorage() { // Bestellungen speichern
  localStorage.setItem('orders', JSON.stringify(orders)); // Als Text speichern
}