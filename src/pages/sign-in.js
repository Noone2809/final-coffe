
import { auth } from '../firebase.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth';

export function renderSignIn() {
  return `
    <div class="sign-in-page">

      <div class="sign-in-logo">
        <a href="#home">KEURIG</a>
      </div>

      <div class="sign-in-content">

        <div class="sign-in-form">

          <h1 id="signInHeading">Sign In</h1>

          <form id="signInForm">

            <div class="sign-in-input">
              <label for="email">Enter email address*</label>
              <input
                type="email"
                id="email"
                name="email"
                required
              >
            </div>

            <div class="sign-in-input">
              <label for="password">Password*</label>
              <input
                type="password"
                id="password"
                name="password"
                required
                minlength="6"
              >
            </div>

            <p id="authMessage"></p>

            <button type="submit" class="sign-in-continue">
              CONTINUE
            </button>

          </form>

          <p class="create-account-text">
            Don't have an account?
            <a href="#" id="toggleAuth">Create an account</a>
          </p>

        </div>

        <div class="sign-in-promo">

          <img src="./images/pricelock-logintile-2027.avif" alt="Keurig promotion" />

        </div>

      </div>

    </div>
  `;
}

export function setupSignIn() {
  const form = document.querySelector('#signInForm');

  if (!form) return;

  const heading = document.querySelector('#signInHeading');
  const toggle = document.querySelector('#toggleAuth');
  const submitButton = form.querySelector('button[type="submit"]');
  const message = document.querySelector('#authMessage');

  let createAccount = false;

  toggle.addEventListener('click', (e) => {
    e.preventDefault();

    createAccount = !createAccount;

    heading.textContent = createAccount
      ? 'Create Account'
      : 'Sign In';

    submitButton.textContent = createAccount
      ? 'CREATE ACCOUNT'
      : 'CONTINUE';

    toggle.textContent = createAccount
      ? 'Sign in'
      : 'Create an account';

    toggle.parentElement.firstChild.textContent = createAccount
      ? 'Already have an account? '
      : "Don't have an account? ";

    message.textContent = '';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = form.email.value.trim();
    const password = form.password.value;

    message.textContent = '';
    submitButton.disabled = true;

    try {
      if (createAccount) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }

      window.location.hash = '#home';

    } catch (error) {
      const errors = {
        'auth/email-already-in-use': 'This email already has an account. Try signing in.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/invalid-credential': 'Incorrect email or password.',
        'auth/weak-password': 'Your password must be at least 6 characters.',
        'auth/network-request-failed': 'Network error. Please check your connection.'
      };

      message.textContent =
        errors[error.code] || 'Something went wrong. Please try again.';

    } finally {
      submitButton.disabled = false;
    }
  });
}
