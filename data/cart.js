export let cart; // Warenkorb, für andere Dateien

loadFromStorage(); // Beim Start Warenkorb laden

export function loadFromStorage() { // Warenkorb aus Speicher holen
  cart = JSON.parse(localStorage.getItem('cart')); // Text zurück in Array

  if (!cart) { // Nichts gespeichert?
    cart = [{ // Dann Beispiel-Warenkorb
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6', // Socken
      quantity: 2, // Anzahl
      deliveryOptionId: '1' // Gewählte Lieferart
    }, {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d', // Basketball
      quantity: 1,
      deliveryOptionId: '2'
    }];
  }
}

function saveToStorage() { // Warenkorb speichern
  localStorage.setItem('cart', JSON.stringify(cart)); // Array als Text speichern
}

export function addToCart(productId) { // Produkt in Warenkorb
  let matchingItem; // Gefundener Eintrag

  cart.forEach((cartItem) => { // Alle Einträge durchgehen
    if (productId === cartItem.productId) { // Schon im Warenkorb?
      matchingItem = cartItem; // Eintrag merken
    }
  });

  if (matchingItem) { // Gefunden
    matchingItem.quantity += 1; // Anzahl plus eins
  } else { // Nicht gefunden
    cart.push({ // Neuen Eintrag anhängen
      productId: productId,
      quantity: 1,
      deliveryOptionId: '1' // Standard: kostenlose Lieferung
    });
  }

  saveToStorage(); // Änderung speichern
}

export function removeFromCart(productId) { // Produkt aus Warenkorb löschen
  const newCart = []; // Neuer leerer Warenkorb

  cart.forEach((cartItem) => { // Alle Einträge durchgehen
    if (cartItem.productId !== productId) { // Nicht das gelöschte?
      newCart.push(cartItem); // Dann behalten
    }
  });

  cart = newCart; // Alten Warenkorb ersetzen

  saveToStorage(); // Änderung speichern
}

export function updateDeliveryOption(productId, deliveryOptionId) { // Lieferart ändern
  let matchingItem; // Gefundener Eintrag

  cart.forEach((cartItem) => { // Alle Einträge durchgehen
    if (productId === cartItem.productId) { // Richtiges Produkt?
      matchingItem = cartItem; // Eintrag merken
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId; // Neue Lieferart setzen

  saveToStorage(); // Änderung speichern
}


export function loadCart(fun) { // Warenkorb vom Server laden
  const xhr = new XMLHttpRequest(); // Neue Anfrage erstellen
 
  xhr.addEventListener('load', () => { // Wenn Antwort da
    console.log(xhr.response); // Antwort anzeigen
fun(); // Danach Funktion ausführen

  });
  
  xhr.open('Get', 'https://supersimplebackend.dev/cart');
  xhr.send(); // Anfrage abschicken
}

export function updateCartQuantity(){ // Zahl am Warenkorb-Symbol
  let cartQuantity = 0; // Startwert

  cart.forEach((cartItem) => { // Alle Einträge durchgehen
    cartQuantity += cartItem.quantity; // Anzahl aufaddieren 
});

document.querySelector('.js-cart-quantity').innerHTML = cartQuantity; //Zahl anzeigen

}
