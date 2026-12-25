# 🛍️ ShopEase – E-commerce Frontend Application

A simple, responsive e-commerce frontend application built using **React.js and Redux Toolkit** as part of Web Development Minor Project 05.

ShopEase demonstrates a basic online shopping experience where users can browse products, search and filter the catalogue, view product details, and manage their shopping cart.

The project focuses on understanding React concepts, reusable components, application routing, and global state management using Redux Toolkit.

## ✨ Features

### 🏠 Home Page

- Clean and responsive landing page.
- Featured products section.
- Simple navigation and product search.
- Quick navigation to the product catalogue.

### 🛒 Product Catalogue

- Display products in a responsive grid.
- Product images, names, prices, categories and ratings.
- Search products by name.
- Filter products by category.
- Sort products by price.
- View individual product details.

### 📦 Product Details

- Product image and information.
- Product description and category.
- Price and rating details.
- Stock information.
- Quantity selection.
- Add to Cart functionality.

### 🛍️ Shopping Cart

- Add products to the cart.
- Remove products from the cart.
- Increase or decrease product quantities.
- Automatic subtotal and total item calculations.
- Persistent cart using browser Local Storage.
- Demonstration checkout button.

### 📱 Additional Features

- Responsive design for desktop, tablet and mobile.
- Loading and error states.
- Empty cart and empty search results handling.
- Not Found page.
- Indian Rupee (₹) price formatting.

## 🛠️ Technologies Used

| Technology       | Purpose                           |
| ---------------- | --------------------------------- |
| React.js 18      | Frontend development              |
| Vite             | Development server and build tool |
| JavaScript (JSX) | Application logic                 |
| Tailwind CSS     | Styling and responsive design     |
| Redux Toolkit    | Global state management           |
| React Redux      | Connecting React with Redux       |
| React Router DOM | Application routing               |
| Lucide React     | Icons                             |
| DummyJSON API    | Product data                      |
| Local Storage    | Cart persistence                  |

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git (optional, for cloning the repository)

### 1. Clone the repository

```bash
git clone https://github.com/arpbuilds/shopease-ecommerce.git
```

### 2. Navigate to the project directory

```bash
cd shopease-ecommerce
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access ShopEase.

### 5. Create a production build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```text
shopease-ecommerce/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   └── NotFound.jsx
│   │
│   ├── redux/
│   │   ├── store.js
│   │   ├── productsSlice.js
│   │   └── cartSlice.js
│   │
│   ├── services/
│   │   └── productService.js
│   │
│   ├── utils/
│   │   └── cartUtils.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

_Note: The structure above represents the main application files. Individual filenames may vary slightly depending on the implementation._

## 🔗 API Integration

ShopEase uses the **DummyJSON Products API** to retrieve product information.

**API Endpoint:**

https://dummyjson.com/products?limit=100

Product information is fetched using Redux Toolkit's `createAsyncThunk`.

The application handles:

- API requests and product loading.
- Successful product retrieval.
- API errors and retry functionality.
- Product information rendering.

No separate backend or database is required for this project.

## ⚙️ State Management with Redux Toolkit

Redux Toolkit is used to manage shared application data.

The application uses two main Redux slices:

### 1. Products Slice

Responsible for:

- Storing product information.
- Fetching products from the API.
- Managing loading states.
- Handling API errors.

### 2. Cart Slice

Responsible for:

- Adding products to the cart.
- Removing products.
- Updating product quantities.
- Clearing cart items.
- Maintaining cart information.

### Cart Persistence

Browser Local Storage is used to preserve cart contents between page refreshes.

Redux selectors are used to retrieve cart items, calculate the total quantity, and calculate the total price.

## 🖼️ Screenshots

Screenshots of the application will be added below.

### Home Page

![ShopEase Home Page](screenshots/home.png)

### Product Catalogue

![ShopEase Product Listing](screenshots/products.png)

### Product Details

![ShopEase Product Details](screenshots/product-details.png)

### Shopping Cart

![ShopEase Shopping Cart](screenshots/cart.png)

## 📌 Project Scope

ShopEase is a frontend-focused educational project developed to demonstrate React.js and Redux Toolkit concepts.

- No real payment processing is implemented.
- Checkout is for demonstration purposes only.
- No user authentication or backend account management is included.
- Product information is provided by DummyJSON.

⭐ _Developed as part of the Web Development Minor Project 05 learning activity._
