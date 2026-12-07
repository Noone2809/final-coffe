
import './style.css';
import { renderHome } from './pages/home.js';
import { renderCheckout } from './pages/checkout.js';
import { renderSignIn, setupSignIn } from './pages/sign-in.js';
import { auth } from './firebase.js';
import {
  onAuthStateChanged,
  signOut
} from 'firebase/auth';

const app = document.querySelector('#app');

let cartArray = JSON.parse(localStorage.getItem('cart') || '[]');
let currentUser = null;

onAuthStateChanged(auth, (user) => {
  currentUser = user;
});


function updateCartCount() {
  const cartCount = document.querySelector('.cartCount');

  if (cartCount) {
    cartCount.textContent = cartArray.length;
  }
}

function closeAccountPopup() {
  document.querySelector('.account-overlay')?.remove();
}

function createAccountPopup() {
  closeAccountPopup();

  const accountButton = document.querySelector('.account');

  if (!accountButton) return;

  const accountPosition = accountButton.getBoundingClientRect();

  const username = currentUser
    ? currentUser.email.split('@')[0]
    : '';

  document.body.insertAdjacentHTML('beforeend', `
    <div class="account-overlay">

      <div class="account-popup">

        <div class="account-popup-heading">

          <button class="account-close" type="button">
            <i class="fa-solid fa-xmark"></i>
            Close
          </button>

          <h3>
            ${currentUser ? `Welcome, ${username}` : 'Welcome'}
          </h3>

        </div>

        <div class="account-popup-promo">

          ${
            currentUser
              ? `
                <button class="account-signin-button account-signout-button" type="button">
                  Sign Out
                </button>
              `
              : `
                <a href="#sign-in" class="account-signin-button">
                  Sign In or Create Account
                </a>
              `
          }

          <div class="account-promo-content">
            <img src="./images/pricelock-logintile-2027.avif" alt="Keurig promotion" />
          </div>

        </div>

        <div class="account-popup-footer">
          <button type="button">Register Coffee Maker</button>
          <button type="button">Support</button>
        </div>

      </div>

    </div>
  `);

  const popup = document.querySelector('.account-popup');

  popup.style.top = `${accountPosition.bottom + 10}px`;
  popup.style.right = `${window.innerWidth - accountPosition.right}px`;
}

function createSignOutConfirmation() {
  document.querySelector('.signout-confirm-overlay')?.remove();

  document.body.insertAdjacentHTML('beforeend', `
    <div class="signout-confirm-overlay">

      <div class="signout-confirm-popup">

        <h2>Sign Out?</h2>

        <p>
          Are you sure you want to sign out of your account?
        </p>

        <div class="signout-confirm-buttons">

          <button class="cancel-signout" type="button">
            Cancel
          </button>

          <button class="confirm-signout" type="button">
            Yes, Sign Out
          </button>

        </div>

      </div>

    </div>
  `);
}







function loadPage() {
  const pageName = window.location.hash.replace('#', '').toLowerCase() || 'home';

  const routes = {
    home: renderHome,
    'coffee-makers': renderHome,
    checkout: () => renderCheckout(cartArray),
    'sign-in': renderSignIn
  };

  const renderPage = routes[pageName];

  if (renderPage) {
    app.innerHTML = renderPage();
  } else {
    app.innerHTML = `
      <div class="page-placeholder">
        <h1>${pageName.replaceAll('-', ' ')}</h1>
        <p>This page is coming soon.</p>
      </div>
    `;
  }

  document.body.classList.toggle('sign-in-active', pageName === 'sign-in');

  if (pageName === 'sign-in') {
    setupSignIn();
  }

  updateCartCount();
  closeAccountPopup();

  window.scrollTo(0, 0);
}





app.addEventListener('click', (e) => {

  // Remove all
  const removeAll = e.target.closest('.remove-all');

  if (removeAll) {
    cartArray = [];

    localStorage.setItem('cart', JSON.stringify(cartArray));

    updateCartCount();
    loadPage();

    return;
  }

  // Remove individual 
  const removeItem = e.target.closest('.remove-item');

  if (removeItem) {
    const index = Number(removeItem.dataset.index);

    cartArray.splice(index, 1);

    localStorage.setItem('cart', JSON.stringify(cartArray));

    updateCartCount();
    loadPage();

    return;
  }

  // Add to cart
  const button = e.target.closest('.buyNow');

  if (button) {
    cartArray.push(button.id);

    localStorage.setItem('cart', JSON.stringify(cartArray));

    updateCartCount();

    return;
  }

});



document.addEventListener('click', async (e) => {

  
  if (e.target.closest('.logo-area')) {
    window.location.hash = '#home';
    return;
  }

  
  if (e.target.closest('.account')) {
    createAccountPopup();
    return;
  }

  
  if (
    e.target.closest('.account-close') ||
    e.target.classList.contains('account-overlay')
  ) {
    closeAccountPopup();
    return;
  }

  
  if (e.target.closest('.account-signout-button')) {
    createSignOutConfirmation();
    return;
  }

  
  if (e.target.closest('.cancel-signout')) {
    document.querySelector('.signout-confirm-overlay')?.remove();
    return;
  }

  
  if (e.target.closest('.confirm-signout')) {
    const confirmButton = e.target.closest('.confirm-signout');

    confirmButton.disabled = true;

    try {
      await signOut(auth);

      document.querySelector('.signout-confirm-overlay')?.remove();
      closeAccountPopup();

    } catch (error) {
      console.error('Sign out error:', error);
      confirmButton.disabled = false;
    }

    return;
  }

  
  if (e.target.classList.contains('signout-confirm-overlay')) {
    e.target.remove();
    return;
  }

});



window.addEventListener('hashchange', loadPage);

loadPage();
