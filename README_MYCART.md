# My Cart - E-Commerce Website

A modern, fully-functional e-commerce website built with React, Tailwind CSS, and JavaScript. Features a responsive design similar to Flipkart with multiple pages, shopping cart functionality, and a professional user interface.

## 🚀 Features

- **7 Pages:** Home, Products, Product Details, Cart, Checkout, About, and Contact
- **Shopping Cart:** Add/remove items, update quantities, view totals
- **Navigation Bar:** Responsive navbar with logo, search, cart icon, and menu
- **Footer:** Company info, links, social media, and contact details
- **Product Catalog:** Browse 10+ products with filtering and sorting
- **Order Checkout:** Complete checkout process with form validation
- **Responsive Design:** Works seamlessly on desktop, tablet, and mobile
- **Modern UI:** Built with Tailwind CSS for a clean, professional look

## 📋 Project Structure

```
src/
├── components/          # Reusable components
│   ├── NavBar.jsx      # Navigation bar component
│   └── Footer.jsx      # Footer component
├── pages/              # Page components
│   ├── Home.jsx        # Home page
│   ├── Products.jsx    # Products listing page
│   ├── ProductDetail.jsx # Product detail page
│   ├── Cart.jsx        # Shopping cart page
│   ├── Checkout.jsx    # Checkout page
│   ├── About.jsx       # About page
│   └── Contact.jsx     # Contact page
├── context/            # React Context
│   └── CartContext.jsx # Cart state management
├── utils/              # Utility files
│   └── products.js     # Product data
├── App.jsx             # Main app component with routing
└── App.css             # App styles
```

## 🛠️ Technologies Used

- **React 19** - UI framework
- **Vite** - Build tool and development server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **JavaScript** - Programming language

## 💻 Installation & Setup

1. **Clone or download the project**
   ```bash
   cd aryan899
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173/`

## 📄 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Pages Overview

### Home Page
- Hero section with call-to-action
- Features showcase
- Newsletter subscription
- Best sellers section

### Products Page
- Product grid display
- Category filtering
- Sorting options (price, rating, name)
- Wishlist functionality
- Add to cart buttons

### Product Detail Page
- Large product image
- Detailed description
- Star ratings and reviews count
- Quantity selector
- Buy now and add to cart options
- Related products
- Product features and warranty info

### Cart Page
- List all cart items with images
- Quantity controls
- Remove item functionality
- Order summary
- Promo code input
- Proceed to checkout button

### Checkout Page
- Shipping information form
- Payment information form
- Order summary
- Order confirmation page

### About Page
- Company story
- Core values
- Statistics
- Commitment section

### Contact Page
- Contact form
- Business hours
- Phone, email, and address
- FAQ section
- Newsletter subscription

## 🛒 Cart Features

- **Context API** for global state management
- Add products to cart with quantity
- Update quantities on the fly
- Remove items from cart
- Calculate totals with tax
- Persistent cart display in navbar
- Clear cart functionality

## 📱 Responsive Design

- Mobile-first approach
- Tailwind breakpoints for responsive layouts
- Mobile hamburger menu
- Touch-friendly buttons and inputs
- Optimized for all screen sizes

## 🎯 Key Components

### NavBar
- Responsive design with mobile menu
- Search functionality
- Cart item counter
- Navigation links
- Logo with shopping cart icon

### Footer
- Company information
- Quick links
- Customer service links
- Contact information
- Social media links
- Copyright section

### CartContext
- Global cart state management
- Add to cart function
- Remove from cart function
- Update quantity function
- Calculate totals
- Get cart item count

## 🔒 Security Features

- Secure checkout form
- Form validation
- Protected routes (cart/checkout)
- HTTPS ready

## 🚀 Future Enhancements

- User authentication and login
- Order history and tracking
- Payment gateway integration
- Product reviews and ratings
- Inventory management
- Admin dashboard
- Search functionality
- Email notifications

## 📝 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Author

Created with ❤️ by Aryan

---

**Happy Shopping! 🛍️**
