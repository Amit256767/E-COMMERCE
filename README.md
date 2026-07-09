# ShopKart – Full Stack E-Commerce Web Application

ShopKart is a **full-stack e-commerce web application** built as a self project to understand how real-world shopping platforms like Amazon work internally.
The application includes **authentication, product browsing, cart management, admin controls, filtering, and clean UI design**.

> This project is built **only for learning and portfolio purposes!!!**. It is not intended for production use.

---

## Features

### Authentication
- User **Register & Login**
- JWT-based authentication
- Protected routes
- Persistent login using localStorage
- Logout functionality

---

### Home / Product Listing
- Product grid with image, price & category
- Category filters (Computers, Mobiles, Accessories, Electronics)
- Price range filter
- Sorting options:
  - Featured
  - Price: Low → High
  - Price: High → Low
- Search products by name
- Add to Cart with quantity controls (Amazon-style)

**Home Page**

![Home Page](client/screen-shots/home-page.png)

---

### Product Details Page
- Dedicated product preview page
- Large product image
- Product description & price
- Add to Cart button

**Product Details Page**

![Product Page](client/screen-shots/product-page.png)

---

### Shopping Cart
- Quantity controls (+ / −)
- Remove items
- Live total price calculation
- Order summary panel
- Total items count
- Clean Amazon-inspired layout

**Cart Page**

![Cart Page](client/screen-shots/cart-page.png)

---

### Admin Dashboard
- Add new products
- Live product preview while adding
- Edit & delete products
- Manage product categories and stock

**Admin Dashboard**

![Admin Page](client/screen-shots/admin-page.png)

---

## Tech Stack

### Frontend
- React (Vite)
- Redux Toolkit
- React Router
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

---

## Project Structure (Simplified)

```
client/
 ├── components/
 ├── pages/
 ├── redux/
 ├── App.jsx
 └── main.jsx

server/
 ├── controllers/
 ├── models/
 ├── routes/
 ├── server.js
 └── .env
```


### Backend Setup
```bash
cd server
npm install
```

Create a `.env` file inside `server`:
```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

Run backend:
```bash
npm run dev
```

---

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

---

## Known Limitations
- No payment gateway integration
- Orders are not persisted
- No role-based admin protection
- UI optimized mainly for desktop

---

## Learning Outcomes

This project helped me understand:
- Full authentication flow in MERN apps
- State management using Redux Toolkit
- Protected routing in React
- Building admin dashboards
- Real-world UI & UX decisions
- Debugging complex state and routing issues

---

## Disclaimer

All product names and images are used **only for demonstration purposes**.
This project is purely educational.

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

