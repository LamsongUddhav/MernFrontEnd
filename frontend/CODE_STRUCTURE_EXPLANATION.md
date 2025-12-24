# Frontend Code Structure & Backend Connection Guide

## 📁 File Structure Overview

```
frontend/
├── src/
│   ├── main.jsx              # Application entry point
│   ├── App.jsx               # Main app component (view switcher)
│   ├── config/
│   │   └── api.js           # ⭐ BACKEND CONNECTION - Axios configuration
│   ├── pages/
│   │   ├── UserPage.jsx     # Customer-facing product listing page
│   │   └── AdminPage.jsx    # Admin dashboard for managing products
│   ├── components/
│   │   ├── Header.jsx       # Navigation/search header
│   │   ├── Footer.jsx       # Footer component
│   │   ├── ProductCard.jsx  # Product display card (view-only)
│   │   └── ProductModal.jsx # Modal form for creating/editing products
│   └── ...
├── package.json              # Dependencies (React, Axios, etc.)
└── vite.config.js           # Vite build configuration
```

---

## 🔗 How Frontend Connects to Backend

### **The Key Connection File: `src/config/api.js`**

This is the **central hub** for all backend communication:

```javascript
// src/config/api.js
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:50000/api'

const api = axios.create({
  baseURL: API_URL,  // Backend server URL
  headers: {
    'Content-Type': 'application/json'
  }
})
```

**What it does:**
1. ✅ Creates a configured Axios instance pointing to your backend
2. ✅ Sets the base URL to `http://localhost:50000/api` (or from environment variable)
3. ✅ Configures default headers for JSON communication
4. ✅ Adds interceptors for error handling and FormData support

---

## 🔄 Data Flow: Frontend → Backend

### **1. Fetching Products (GET Request)**

**UserPage.jsx** (line 18-30):
```javascript
const loadProducts = async () => {
  const response = await api.get('/products')  // GET http://localhost:50000/api/products
  if (response.data.success) {
    setProducts(response.data.data)
  }
}
```

**AdminPage.jsx** (line 17-29):
```javascript
const loadProducts = async () => {
  const response = await api.get('/products')  // Same endpoint
  if (response.data.success) {
    setProducts(response.data.data)
  }
}
```

### **2. Creating Products (POST Request)**

**ProductModal.jsx** (line 52-54):
```javascript
await api.post('/products', data)  // POST http://localhost:50000/api/products
// Sends FormData with product info and images
```

### **3. Updating Products (PUT Request)**

**ProductModal.jsx** (line 49-50):
```javascript
await api.put(`/products/${product._id}`, data)  // PUT http://localhost:50000/api/products/:id
```

### **4. Deleting Products (DELETE Request)**

**AdminPage.jsx** (line 34-35):
```javascript
await api.delete(`/products/${id}`)  // DELETE http://localhost:50000/api/products/:id
```

---

## 📊 Component Hierarchy

```
main.jsx
  └── App.jsx (view switcher)
       ├── UserPage
       │    ├── Header (search/filter)
       │    ├── ProductCard[] (displays products)
       │    └── Footer
       │
       └── AdminPage
            ├── Stats Dashboard
            ├── Products Table
            └── ProductModal (create/edit form)
                 └── Uses api.post() / api.put()
```

---

## 🎯 API Endpoints Used

All endpoints are relative to the base URL (`http://localhost:50000/api`):

| Method | Endpoint | Used In | Purpose |
|--------|----------|---------|---------|
| `GET` | `/products` | UserPage, AdminPage | Fetch all products |
| `POST` | `/products` | ProductModal | Create new product |
| `PUT` | `/products/:id` | ProductModal | Update existing product |
| `DELETE` | `/products/:id` | AdminPage | Delete product |

---

## 🔧 How to Change Backend URL

### Option 1: Environment Variable (Recommended)
Create a `.env` file in the root directory:
```env
VITE_API_URL=http://your-backend-url/api
```

### Option 2: Direct Edit
Modify `src/config/api.js`:
```javascript
const API_URL = 'http://your-backend-url/api'
```

---

## 📦 Key Dependencies

- **axios** (^1.13.2): HTTP client library for API requests
- **react** (^19.2.0): UI framework
- **lucide-react**: Icon library
- **vite**: Build tool and dev server

---

## 🚀 How It All Works Together

1. **User opens app** → `main.jsx` renders `App.jsx`
2. **App.jsx** shows either `UserPage` or `AdminPage` based on view state
3. **Page loads** → Calls `loadProducts()` which uses `api.get('/products')`
4. **api.js** sends HTTP request to `http://localhost:50000/api/products`
5. **Backend responds** → Products are displayed in the UI
6. **User actions** (create/edit/delete) → Components call respective API methods
7. **api.js** handles all HTTP communication with interceptors for error handling

---

## 💡 Key Takeaways

1. **`src/config/api.js`** is the single source of truth for backend connection
2. All components import and use the `api` instance from this file
3. The backend URL is centralized - change it once in `api.js` or `.env`
4. Axios interceptors handle FormData automatically (for image uploads)
5. Error handling is done through interceptors and try/catch blocks

