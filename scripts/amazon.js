import {cart, addToCart} from '../data/cart.js'; // Warenkorb holen
import {products, loadProducts} from '../data/products.js'; // Produktliste holen
import {formatCurrency} from './utils/money.js'; // Preis-Formatierung holen

loadProducts(renderProductsGrid); // Erst laden, dann Seite bauen

document.querySelector('.js-prime-filter') // Filter-Auswahl
  .addEventListener('change', () => { // Wenn andere Option gewählt
    renderProductsGrid(); // Seite neu bauen
  });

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

document.querySelector('.js-sort-select') // Sortier-Auswahl
  .addEventListener('change', () => { // Wenn andere Option gewählt
    renderProductsGrid(); // Seite neu bauen
  });

function searchProducts() { // Zur Suche wechseln
  const search = document.querySelector('.js-search-bar').value; // Eingetippter Text
  window.location.href = `amazon.html?search=${search}`; // Startseite mit Suchbegriff öffnen
}

function sortiereNachPreis(arr, aufsteigend = true) { // Nach Preis sortieren
  return [...arr].sort((a, b) => { // Kopie sortieren
    return aufsteigend ? a.priceCents - b.priceCents : b.priceCents - a.priceCents; // Richtung wählen
  });
}

function renderProductsGrid(){ // Produktseite bauen
  const primeFilter = document.querySelector('.js-prime-filter').value; // Gewählter Filter

  let filteredProducts = products; // Erst mal alle Produkte

  if (primeFilter === 'prime') { // Nur Prime gewählt?
    filteredProducts = products.filter((product) => product.isPrime()); // Nur Prime behalten
  } else if (primeFilter === 'kein-prime') { // Ohne Prime gewählt?
    filteredProducts = products.filter((product) => !product.isPrime()); // Nur ohne Prime behalten
  }

  const sortOrder = document.querySelector('.js-sort-select').value; // Gewählte Sortierung

  if (sortOrder === 'preis-auf') { // Günstigste zuerst?
    filteredProducts = sortiereNachPreis(filteredProducts, true); // Aufsteigend
  } else if (sortOrder === 'preis-ab') { // Teuerste zuerst?
    filteredProducts = sortiereNachPreis(filteredProducts, false); // Absteigend
  }

  const url = new URL(window.location.href); // Aktuelle Adresse
  const search = url.searchParams.get('search'); // Suchbegriff oder null

  if (search) { // Wurde gesucht?
    document.querySelector('.js-search-bar').value = search; // Begriff im Feld stehen lassen
    const searchLower = search.toLowerCase(); // Suchbegriff klein

    filteredProducts = filteredProducts.filter((product) => { // Nur Treffer behalten
      let matchingKeyword = false; // Noch kein Keyword passt

      product.keywords.forEach((keyword) => { // Alle Keywords prüfen
        if (keyword.toLowerCase().includes(searchLower)) { // Keyword passt?
          matchingKeyword = true; // Merken
        }
      });

      return matchingKeyword || product.name.toLowerCase().includes(searchLower); // Keyword oder Name passt
    });
  }

  let productsHTML = ''; // Hier sammeln wir HTML

  filteredProducts.forEach((product) => { // Für jedes gefilterte Produkt
    // HTML für eine Produktkarte anhängen
    productsHTML += `
      <div class="product-container">
        <div class="product-image-container">
          <img class="product-image"
            src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">
          <img class="product-rating-stars"
            src="${product.getStarsUrl()}">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">
          ${product.getPrice()}
        </div>

        <!-- Prime-Schild, nur bei Prime-Produkten -->
        ${product.isPrime() ? '<div class="prime-badge">✓ prime</div>' : ''}

        <div class="product-quantity-container">
          <select>
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        ${product.extraInfoHTML()}

        <div class="product-spacer"></div>

        <div class="added-to-cart">
          <img src="images/icons/checkmark.png">
          Added
        </div>

        <button class="add-to-cart-button button-primary js-add-to-cart"
        data-product-id="${product.id}">
          Add to Cart
        </button>
      </div>
    `;
  });

  if (filteredProducts.length === 0) { // Nichts gefunden?
    productsHTML = '<div class="no-results">Keine Produkte gefunden.</div>'; // Hinweis statt Karten
  }

  document.querySelector('.js-products-grid').innerHTML = productsHTML; // Alles auf Seite setzen

  function updateCartQuantity() { // Zahl am Warenkorb-Symbol
    let cartQuantity = 0; // Startwert

    cart.forEach((cartItem) => { // Alle Einträge durchgehen
      cartQuantity += cartItem.quantity; // Anzahl aufaddieren
    });

    document.querySelector('.js-cart-quantity') // Zahl oben rechts
      .innerHTML = cartQuantity; // Neue Zahl anzeigen
  }

  document.querySelectorAll('.js-add-to-cart') // Alle "Add to Cart"-Buttons
    .forEach((button) => { // Für jeden Button
      button.addEventListener('click', () => { // Bei Klick
        if (!localStorage.getItem('loggedInUser')){ // Nicht eingeloggt
          document.querySelector('.js-login-overlay').classList.add('is-visible'); // Login-Fenster zeigen
          return; // Nicht in den Warenkorb
        }
        
        const productId = button.dataset.productId; // ID aus data-product-id
        addToCart(productId); // In Warenkorb legen
        updateCartQuantity(); // Zahl aktualisieren
      });
    });

  updateCartQuantity(); // Zahl schon beim Laden anzeigen
  }
