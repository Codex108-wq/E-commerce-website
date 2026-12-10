# AURA & ESSENCE — Luxury Perfumery E-Commerce Storefront

A refined, responsive luxury fragrance e-commerce storefront crafted with semantic HTML5, modern CSS3, and vanilla JavaScript. Designed around an editorial aesthetic (*Maison de Parfum*), it delivers a seamless, zero-dependency shopping experience complete with an interactive fragrance finder quiz, real-time filtering, persistent cart management, and a simulated checkout flow.

🔗 **Live Demo:** https://codex108-wq.github.io/E-commerce-website/

## ✨ Features

* **Editorial Luxury Design System:** Styled with warm alabaster (`#FAF8F5`), charcoal ink (`#1A1A1A`), and antique gold (`#C5A059`) accents, paired with *Cormorant Garamond* and *Plus Jakarta Sans* typography.
* **Interactive Catalog & Filtering:**
  * Filter fragrances by olfactory family (**All**, **Woody**, **Floral**, **Fresh**, **Oriental**).
  * Real-time search across fragrance names, families, descriptions, and olfactory notes (desktop & mobile search bars).
  * Dynamic sorting (**Featured**, **Price: Low to High**, **Price: High to Low**).
  * Toggle between `50ml` and `100ml` bottle sizes directly on product cards with instant price updates.
* **Quick View Modal:** Inspect top, heart, and base notes, ratings, and descriptions without leaving the catalog.
* **3-Step Signature Scent Quiz:** Interactive modal quiz evaluating **Occasion**, **Mood/Vibe**, and **Intensity** using a weighted scoring algorithm to recommend the ideal fragrance.
* **Slide-Over Shopping Bag (Cart):**
  * Persistent cart state powered by `localStorage` (`aura-cart-v1`).
  * Dynamic **Complimentary Shipping Progress Bar** ($250 threshold).
  * Quantity controls (`+` / `−`), item removal, and live subtotal calculation.
* **Simulated Checkout & Newsletter:**
  * Client-side form validation for shipping details, email format, and card digits.
  * Instant order confirmation modal generating a unique order reference (`AE-XXXXXX`).
  * Footer newsletter subscription with live validation feedback.
* **Fully Responsive:** Adapts fluidly across desktop, tablet, and mobile viewports with a collapsible mobile navigation drawer.

## 🛠️ Tech Stack

* **HTML5:** Semantic structure with ARIA attributes for accessible modals, drawers, and navigation.
* **CSS3:** Custom properties (CSS variables), CSS Grid & Flexbox layouts, smooth cubic-bezier animations, and responsive media queries.
* **JavaScript (ES6+):** Modular vanilla JS architecture (`data`, `state`, `catalog`, `quick view`, `cart`, `quiz`, `checkout`, and event delegation) with zero external frameworks.
* **Assets & Icons:** [Google Fonts](https://fonts.google.com/), [Font Awesome 6.5](https://fontawesome.com/), and curated photography via [Unsplash](https://unsplash.com/).

## 📂 Project Structure

```text
E-commerce-website/
├── index.html      # Main storefront markup, sections, cart drawer & modal containers
├── style.css       # Design tokens, layout rules, animations, and responsive breakpoints
├── script.js       # Product catalog data, filtering, quiz algorithm, cart & checkout logic
└── README.md       # Project documentation
```

## 🚀 Getting Started

Because this project uses pure HTML, CSS, and vanilla JavaScript with no build tools required, you can run it locally in seconds:

1. **Clone the repository:**
   
```bash
   git clone [https://github.com/codex108-wq/E-commerce-website.git](https://github.com/codex108-wq/E-commerce-website.git)
   
```
2. **Navigate to the project directory:**
   
```bash
   cd E-commerce-website
   
```
3. **Launch the site:**
   * Open `index.html` directly in your browser, **or**
   * Use a local development server (such as the **Live Server** extension in VS Code) for live reloading.

## 💡 Customization

* **Adding or Editing Fragrances:** Update the `PRODUCTS` array at the top of `script.js` to modify names, olfactory notes, pricing (`50ml` / `100ml`), tags, or quiz matching profiles.
* **Adjusting Free Shipping Threshold:** Change the `FREE_SHIP` constant in `script.js` (default is `250`).
* **Theme Colors & Fonts:** Modify the `:root` CSS variables at the top of `style.css`.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
