import {users} from '../data/users.js'; // Konten holen

updateLoginLink(); // Header beim Laden anzeigen

document.querySelector('.js-login-link') // Login oben rechts
  .addEventListener('click', () => { // Bei Klick
    document.querySelector('.js-login-overlay').classList.add('is-visible'); // Fenster zeigen
  });

document.querySelector('.js-login-close') // X-Button
  .addEventListener('click', () => { // Bei Klick
    document.querySelector('.js-login-overlay').classList.remove('is-visible'); // Fenster verstecken
  });

  
function updateLoginLink(){ // Text oben rechts
  const loggedInUser = localStorage.getItem('loggedInUser'); // Name oder null

  if (loggedInUser) { // Jemand eingeloggt?
    document.querySelector('.js-login-link')
      .innerHTML = `Hallo, ${loggedInUser}`; // Namen zeigen
    } else {
      document.querySelector('.js-login-link')
        .innerHTML = 'Login'; // Login zeigen
    }
}