# The Tiffin Dispatch

The Tiffin Dispatch is a simulated food ordering app built for IBM Full Stack Web Development, Module IV (Advanced Frontend with React).

## What It Does
This application simulates a restaurant ordering system. Users can:
* Browse a cafe menu by food category
* Click on menu items to view dish details, ingredients, and instructions
* Add items to an order cart
* Adjust quantities or remove items from the cart drawer
* Complete a checkout flow with a simulated kitchen order ticket receipt

## Tech Stack
* **Frontend**: React (Functional components, hooks, Context API for cart state)
* **Routing**: React Router (client-side routing)
* **Styling**: TailwindCSS (configured with custom typography and vintage paper colors)
* **Build Tool**: Vite
* **API/Data Source**: TheMealDB (Free API, no API key required)
* **Mock Pricing**: Prices are deterministically generated on the client side using meal IDs (ensuring stable prices for dishes throughout the session).

There is no backend service or server-side database for this project.

## How to Run
1. Clone the repository and navigate to the project directory.
2. Install the package dependencies:
   ```bash
   npm install
   ```
3. Start the Vite local development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local URL (typically `http://localhost:5173`) in your web browser.

Note: No configuration environment variables or API keys are required.

## Project Structure
The `src/` directory contains the following folder structure:
* `src/api/meals.js`: Contains API query functions for fetching categories, meals, and meal details. Also includes the deterministic price generator helper.
* `src/context/CartContext.jsx`: Provides the application state and dispatcher functions for the shopping cart.
* `src/components/`:
  * `CategoryTabs.jsx`: Horizontal scrolling food category filter tabs.
  * `MenuGrid.jsx`: Coordinating grid listing of dish cards.
  * `MealCard.jsx`: Menu item card layout displaying image and pricing.
  * `MealDetailModal.jsx`: Modal popup displaying ingredients list and recipe instructions.
  * `CartDrawer.jsx`: Side-drawer simulating a guest check thermal paper receipt.
* `src/pages/`:
  * `MenuPage.jsx`: Renders the main menu dashboard.
  * `CheckoutPage.jsx`: Renders form inputs for order placing and the final kitchen ticket receipt screen.

## Features
* **Category Browsing**: Dynamic horizontal category buttons that load specific dishes.
* **Meal Detail Modal**: Popup displaying full dish descriptions, parsed ingredients list, and cooking instructions.
* **Receipt Cart Drawer**: Sliding cart panel showing item subtotals and a running total with vintage monospaced receipts.
* **Simulated Checkout**: Billing form details input validating required inputs before submission.
* **Order Confirmation Receipt**: Generates a simulated printer receipt with timestamp, order ID, and kitchen status stamps.
* **State Management**: Session-only Context API for cart state (does not persist across page loads).
* **Form Validation**: Validation block that requires Name and Table/Location inputs before order confirmation.
* **Loading & Error fallbacks**: Typewriter loading markers and connection retry layouts.
* **Responsive Layout**: Clean grid scaling that matches desktop monitors down to mobile viewports.
* **Accessibility (A11y)**: Clear outline indicators (`focus-visible:ring-stamp-red`) on interactive focus targets.
* **Reduced Motion**: Disables modal slide and drawer movement transitions if user has configured `prefers-reduced-motion` settings.

## Note on Simulation
This project is built for academic grading (IBM-PBEL Module IV). The checkout process, guest check billing, and receipt confirmations are simulated on the client side only. No real payment transactions occur, no data is sent to external servers, and state details clear upon refreshing the session.

## Credits
* Food and meal data are retrieved from [TheMealDB](https://www.themealdb.com/).
