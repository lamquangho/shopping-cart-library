# 🚀 Hướng dẫn tích hợp Shopping Cart Library

## 📋 **Bước 1: Chuẩn bị thư viện**

### Copy thư viện vào dự án
```bash
# Tạo thư mục libs trong dự án
mkdir libs
# Copy toàn bộ thư mục shopping-cart-library vào libs/
cp -r D:\Nam4HK1\CNPM_Moi\Bt_07 libs/shopping-cart-library
```

### Hoặc cài đặt từ npm (nếu đã publish)
```bash
npm install shopping-cart-library
```

## 📦 **Bước 2: Cài đặt dependencies**

Trong dự án của bạn, cài đặt các dependencies cần thiết:

```bash
npm install react react-dom
npm install --save-dev @types/react @types/react-dom
```

## 🎨 **Bước 3: Import CSS**

Thêm CSS của thư viện vào dự án:

### Cách 1: Import trong file chính
```tsx
// src/index.tsx hoặc src/App.tsx
import 'shopping-cart-library/dist/index.css';
```

### Cách 2: Import trong HTML
```html
<!-- public/index.html -->
<link rel="stylesheet" href="node_modules/shopping-cart-library/dist/index.css">
```

## 🔧 **Bước 4: Thiết lập CartProvider**

Wrap toàn bộ app với CartProvider:

```tsx
// src/App.tsx
import React from 'react';
import { CartProvider } from 'shopping-cart-library';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';

function App() {
  return (
    <CartProvider>
      <div className="app">
        <header>
          <h1>My E-commerce Store</h1>
        </header>
        
        <main>
          <ProductList />
          <ShoppingCart />
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
```

## 🛍️ **Bước 5: Tạo ProductList component**

```tsx
// src/components/ProductList.tsx
import React from 'react';
import { useCart } from 'shopping-cart-library';

// Dữ liệu sản phẩm mẫu
const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 999,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=200&fit=crop",
    description: "Latest iPhone with advanced camera system",
    category: "Electronics"
  },
  {
    id: 2,
    name: "MacBook Air M2",
    price: 1199,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop",
    description: "Ultra-thin laptop with M2 chip",
    category: "Electronics"
  },
  // Thêm sản phẩm khác...
];

const ProductList = () => {
  const { addItem } = useCart();

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      description: product.description,
      category: product.category
    });
  };

  return (
    <div className="product-list">
      <h2>Products</h2>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <div className="price">${product.price}</div>
            <button onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
```

## 🛒 **Bước 6: Tạo ShoppingCart component**

```tsx
// src/components/ShoppingCart.tsx
import React from 'react';
import { ShoppingCart as ShoppingCartComponent } from 'shopping-cart-library';

const ShoppingCart = () => {
  const handleCheckout = (items: any[]) => {
    console.log('Checkout items:', items);
    alert(`Checkout ${items.length} items!`);
    // Xử lý thanh toán ở đây
  };

  return (
    <div className="shopping-cart-section">
      <h2>Shopping Cart</h2>
      <ShoppingCartComponent
        onCheckout={handleCheckout}
        showCheckoutButton={true}
        showClearButton={true}
      />
    </div>
  );
};

export default ShoppingCart;
```

## 🎨 **Bước 7: Thêm CSS tùy chỉnh**

```css
/* src/App.css */
.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.product-list {
  margin-bottom: 40px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.product-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.product-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 12px;
}

.product-card h3 {
  margin: 0 0 8px 0;
  color: #333;
}

.product-card p {
  color: #666;
  margin: 0 0 12px 0;
  font-size: 14px;
}

.price {
  font-size: 18px;
  font-weight: bold;
  color: #e74c3c;
  margin-bottom: 12px;
}

.product-card button {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;
}

.product-card button:hover {
  background: #2563eb;
}

.shopping-cart-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
}
```

## 🔧 **Bước 8: Cấu hình TypeScript (nếu dùng TS)**

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": [
    "src"
  ]
}
```

## 🚀 **Bước 9: Chạy dự án**

```bash
npm start
# hoặc
npm run dev
```

## 🎯 **Tính năng có sẵn**

- ✅ **Thêm sản phẩm**: Click "Add to Cart" trên sản phẩm
- ✅ **Xem giỏ hàng**: Hiển thị danh sách sản phẩm đã thêm
- ✅ **Cập nhật số lượng**: Dùng nút +/- để thay đổi số lượng
- ✅ **Xóa sản phẩm**: Click "Remove" để xóa sản phẩm
- ✅ **Xóa tất cả**: Click "Clear Cart" để xóa toàn bộ
- ✅ **Tính tổng**: Tự động tính tổng tiền và số lượng
- ✅ **Checkout**: Click "Proceed to Checkout" để thanh toán

## 🎨 **Tùy chỉnh giao diện**

Bạn có thể tùy chỉnh màu sắc bằng CSS variables:

```css
:root {
  --primary-color: #your-color;
  --secondary-color: #your-color;
  --danger-color: #your-color;
  --border-radius: 12px;
}
```

## 📱 **Responsive**

Thư viện đã được tối ưu cho:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)

## 🆘 **Troubleshooting**

### Lỗi import
```bash
# Nếu gặp lỗi module not found
npm install
```

### Lỗi CSS không load
```tsx
// Đảm bảo import CSS
import 'shopping-cart-library/dist/index.css';
```

### Lỗi TypeScript
```bash
# Cài đặt types
npm install --save-dev @types/react @types/react-dom
```

---

**Chúc bạn tích hợp thành công! 🎉**
