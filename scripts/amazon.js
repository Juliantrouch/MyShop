import {cart, addToCart} from '../data/cart.js'; // Warenkorb holen
import {products, loadProducts} from '../data/products.js'; // Produktliste holen
import {formatCurrency} from './utils/money.js'; // Preis-Formatierung holen

loadProducts(renderProductsGrid); // Erst laden, dann Seite bauen

document.querySelector('.js-prime-filter') // Filter-Auswahl
  .addEventListener('change', () => { // Wenn andere Option gewählt
    renderProductsGrid(); // Seite neu bauen
  });
function renderProductsGrid(){ // Produktseite bauen
  const primeFilter = document.querySelector('.js-prime-filter').value; // Gewählter Filter

  let filteredProducts = products; // Erst mal alle Produkte

  if (primeFilter === 'prime') { // Nur Prime gewählt?
    filteredProducts = products.filter((product) => product.isPrime()); // Nur Prime behalten
  } else if (primeFilter === 'kein-prime') { // Ohne Prime gewählt?
    filteredProducts = products.filter((product) => !product.isPrime()); // Nur ohne Prime behalten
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
        const productId = button.dataset.productId; // ID aus data-product-id
        addToCart(productId); // In Warenkorb legen
        updateCartQuantity(); // Zahl aktualisieren
      });
    });

  updateCartQuantity(); // Zahl schon beim Laden anzeigen
  }
