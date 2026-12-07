# Keurig Coffee Maker Store

An interactive coffee maker storefront inspired by the Keurig shopping experience. This project is a front-end JavaScript application built with Vite and includes a product catalog, persistent shopping cart, checkout summary, account popup, and Firebase email/password authentication.

## Live Website

**Website:** `https://in-info-web4.luddy.indianapolis.iu.edu/~ccucuiet/N315/final/`

## Project Overview

The application presents a Keurig-style product browsing and shopping interface. Users can browse coffee makers, view sale prices and ratings, add products to a cart, review and remove cart items, and sign in or create an account.

This project is for learning and demonstration purposes. It is not an official Keurig application and does not process real payments or physical orders.

## Features

- Responsive coffee maker storefront
- Promotional banner and sale messaging
- Product catalog loaded from a local JSON data file
- Original prices, discounted prices, sale badges, star ratings, and review counts
- Free shipping and product comparison indicators
- Add-to-cart interactions
- Shopping cart count in the header
- Persistent cart storage with `localStorage`
- Checkout page with:
  - Cart item details
  - Subtotal
  - Savings and discounts
  - Free shipping
  - Final order total
  - Remove individual items
  - Remove all items
- Hash-based client-side page routing
- Account menu popup
- Firebase sign-in and account creation
- Sign-out confirmation flow
- Authentication state detection
- Custom 404-style page placeholder for unknown routes
- Desktop-focused header, navigation, promotional content, and footer
- Keurig-inspired visual styling

## Pages and Routes

The application uses the URL hash to switch between views:

| Route | View |
| --- | --- |
| `#home` | Coffee maker storefront |
| `#coffee-makers` | Coffee maker storefront |
| `#checkout` | Shopping cart and order summary |
| `#sign-in` | Sign-in and account creation form |
| Any unknown hash | Placeholder page |

The default route is `#home`.

## Technology Stack

- HTML5
- CSS3
- JavaScript ES modules
- Vite
- Firebase Authentication
- Firebase SDK
- JSON
- Browser `localStorage`
- Font Awesome

## Project Structure

```text
final-coffe/
|-- index.html                 # Page shell, header, navigation, footer
|-- package.json               # NPM scripts and dependencies
|-- vite.config.js             # Vite configuration
|-- public/
|   |-- favicon.svg
|   |-- icons.svg
|   `-- images/                # Product, promotion, logo, and social images
|-- src/
|   |-- main.js                # Routing, cart state, account popup, sign-out flow
|   |-- firebase.js            # Firebase app and Authentication setup
|   |-- style.css              # Header, storefront, cart, account, and auth styles
|   |-- data/
|   |   `-- items.json         # Product catalog data
|   |-- pages/
|   |   |-- home.js            # Storefront rendering
|   |   |-- checkout.js        # Checkout rendering and totals
|   |   `-- sign-in.js         # Sign-in and registration rendering
|   `-- assets/                # Additional source assets
`-- README.md
```

## Product Data

Products are stored in `src/data/items.json` under the `stuff` array. Each product includes:

- Unique numeric `id`
- Product `name`
- Image URL
- Original `price`
- Discount amount
- Sale banner text
- Sale banner color
- Star rating
- Number of reviews

Example product fields:

```json
{
  "id": 5,
  "name": "K-Supreme Single Serve Coffee Maker Gen 2",
  "image-url": "./images/product.webp",
  "price": 169.99,
  "discount": 60.0,
  "saleBannerColor": "#2AFAF3",
  "saleBanner": "15% OFF",
  "stars": 4.8,
  "reviews": 416
}
```

## Shopping Cart Behavior

The cart stores product IDs in `localStorage` under the key `cart`.

- Selecting **Buy Now** adds the product ID to the cart
- The header cart counter updates immediately
- The cart remains available after refreshing or reopening the page
- The checkout page resolves IDs against `src/data/items.json`
- Checkout totals calculate original subtotal, discount savings, and final total
- Individual items can be removed with their product row
- The **Remove All** action clears the entire cart

## Authentication

Authentication is implemented with Firebase Authentication.

The sign-in page supports:

- Signing in with email and password
- Creating an email/password account
- Password validation of at least six characters
- Firebase error messages presented in the page
- Redirecting to the home page after success
- Viewing a signed-in account popup
- Signing out through a confirmation dialog

Firebase configuration is currently located in `src/firebase.js`. Before publishing, replace the configuration values with values from a Firebase project that you own.

If Firebase Authentication is not configured or email/password authentication is disabled, account creation and sign-in will not work.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local address printed by Vite, usually:

```text
http://localhost:5173
```

### Create a Production Build

```bash
npm run build
```

The compiled website is generated in the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

## Configuration

### Firebase

Update the configuration in `src/firebase.js`:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

In Firebase Console:

1. Create or select a Firebase project
2. Add a Web app
3. Copy the web app configuration
4. Enable **Email/Password** in Authentication > Sign-in method
5. Add your deployed website domain as an authorized domain if required

## Assets

The project includes product photography and promotional images in `public./images/`. The application also uses Font Awesome icons loaded from a CDN through `index.html`.

## Browser Support

The site uses modern browser features including ES modules, the Fetch-free JSON import system provided by Vite, `localStorage`, CSS nesting, and Firebase Authentication. Use a current version of Chrome, Edge, Firefox, or Safari.

## Future Improvements

- Search and filtering
- Working category and sort controls
- Product detail pages
- Quantity controls
- True checkout and payment integration
- Save-for-later functionality
- Persistent Firebase cart data
- Account profile and order history
- Improved mobile navigation
- Form validation and loading states
- Automated tests

## License

This project does not currently include an explicit license. Add a license file before redistributing the project publicly.
