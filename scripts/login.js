import {users} from '../data/users.js'; // Konten holen

updateLoginLink(); // Header beim Laden anzeigen

const url = new URL(window.location.href); // Aktuelle Adresse
const nextPage = url.searchParams.get('login'); // Seite nach dem Login oder null

if (nextPage) { // Von einer gesperrten Seite geschickt?
  document.querySelector('.js-login-overlay').classList.add('is-visible'); // Fenster zeigen
}

document.querySelector('.js-login-link') // Login/Logout oben rechts
  .addEventListener('click', () => { // Bei Klick
    if (localStorage.getItem('loggedInUser')) { // Eingeloggt?
      localStorage.removeItem('loggedInUser'); // Ausloggen
      updateLoginLink(); // Header neu anzeigen
    } else { // Nicht eingeloggt
      document.querySelector('.js-login-overlay').classList.add('is-visible'); // Fenster zeigen
    }
  });

document.querySelector('.js-login-close') // X-Button
  .addEventListener('click', () => { // Bei Klick
    document.querySelector('.js-login-overlay').classList.remove('is-visible'); // Fenster verstecken
  });

document.querySelector('.js-login-button') // Einloggen-Button
  .addEventListener('click', () => { // Bei Klick
    const name = document.querySelector('.js-login-name').value; // Eingetippter Name
    const password = document.querySelector('.js-login-password').value; // Eingetipptes Passwort

    let matchingUser; // Gefundenes Konto

    users.forEach((user) => { // Alle Konten durchgehen
      if(user.name === name && user.password === password) { // Name und Passwort richtig?
        matchingUser = user; // Merken
      }
    });
      if(matchingUser) { // Konto gefunden
        localStorage.setItem('loggedInUser', name); // Merken wer eingeloggt ist
        document.querySelector('.js-login-overlay').classList.remove('is-visible'); // Fenster verstecken
        updateLoginLink(); // Header neu anzeigen
      } else { // Nichts gefunden
        document.querySelector('.js-login-message')
          .innerHTML = 'Name oder Passwort falsch.'; // Fehlermeldung
      }
  });

   document.querySelector('.js-logout-button') // Ausloggen-Button
     .addEventListener('click', () => { // Bei Klick
       localStorage.removeItem('loggedInUser'); // Niemand mehr eingeloggt
       document.querySelector('.js-login-message')
         .innerHTML = 'Du bist ausgeloggt.'; // Bestätigung
      updateLoginLink(); // Header neu anzeigen
  });

function updateLoginLink(){ // Header oben rechts
  const loggedInUser = localStorage.getItem('loggedInUser'); // Name oder null

  if (loggedInUser) { // Jemand eingeloggt?
    document.querySelector('.js-login-link')
      .innerHTML = 'Logout'; // Logout zeigen
    document.querySelector('.js-orders-link')
      .classList.remove('is-hidden'); // Bestellung zeigen
  } else {
    document.querySelector('.js-login-link')
      .innerHTML = 'Login'; // Login zeigen
    document.querySelector('.js-orders-link')
      .classList.add('is-hidden'); // Bestellung verstecken
  }
}