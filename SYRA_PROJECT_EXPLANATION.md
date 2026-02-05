# SYRA - Project Overview & Explanation

## What is SYRA?
SYRA is a modern, premium **E-Commerce platform** designed primarily for fashion. Think of it like a high-end online clothing store. It’s built to look "cool" and "premium" with smooth animations and a very clean interface.

---

## How it Works (The Big Picture)
The project is split into two main parts that talk to each other:

1.  **The Frontend (The Face):** This is what the customer sees. It’s built using **React** and **Vite**. It handles everything from showing products to the shopping cart and checkout screens.
2.  **The Backend (The Brain):** This is the server built with **Node.js** and **Express**. It handles the logic—like checking if a user's password is correct, saving items to a database, and processing orders.
3.  **The Database (The Memory):** We use **MySQL** to remember everything: who the users are, what products are in stock, and what orders have been placed.

---

## Key Features for Users

### 1. The Shop (Dynamic Gallery)
- Users can switch between **Men** and **Women** collections.
- They can filter items by categories like **Hoodies, Tees, Bottoms, Outerwear, and Accessories**.
- Everything updates instantly with smooth "fade" animations.

### 2. User Accounts & Security
- Users can **Sign Up** and **Log In**.
- Passwords are encrypted (using Bcrypt) so they are safe.
- Once logged in, users have a **Profile Drawer** where they can see their details.

### 3. Shopping Experience
- **Cart:** Add items to a cart, change quantities, or remove them.
- **Wishlist:** Save items you like for later.
- **Search:** Quickly find specific products using the search tool.

### 4. Checkout & Payments
- A dedicated payment page where users see their **Order Summary**.
- Support for various payment methods (Card, QR Scanner simulations).

### 5. SYRAS (The Chatbot)
- There is a built-in assistant named **SYRAS**. It helps users as they browse and stays available on almost every page.

---

## Advanced Features (Admin Side)
There is a hidden **Admin Dashboard**. Only people with "Admin" rights can see it. It allows them to:
- **Add new products** (Upload images, set prices, write descriptions).
- **Manage Inventory** (Set sizes, categories, and styles).
- See changes reflected on the main site in real-time.

---

## Tech Stack (The "Under the Hood" Stuff)
*   **Frontend Tools:** React, TypeScript, Tailwind CSS (for styling), Shadcn UI (for beautiful buttons/menus), Framer Motion (for animations).
*   **Backend Tools:** Node.js, Express, MySQL (Database), JWT (for secure logins), Nodemailer (for sending emails).

---

## Why this is helpful for ChatGPT:
If you give this document to ChatGPT, tell it: 
> "I am working on an E-Commerce project called SYRA. It uses a React frontend and a Node.js/MySQL backend. Here is the overview of the features and tech stack. Please use this context to help me understand how [specific feature] works or how to improve it."
