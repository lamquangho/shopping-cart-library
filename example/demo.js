const { useState, useEffect } = React;

// Mock data for products
const sampleProducts = [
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
    {
        id: 3,
        name: "AirPods Pro",
        price: 249,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=300&h=200&fit=crop",
        description: "Wireless earbuds with noise cancellation",
        category: "Audio"
    },
    {
        id: 4,
        name: "Apple Watch Series 9",
        price: 399,
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=300&h=200&fit=crop",
        description: "Smartwatch with health monitoring",
        category: "Wearables"
    },
    {
        id: 5,
        name: "iPad Pro 12.9",
        price: 1099,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=200&fit=crop",
        description: "Professional tablet for creative work",
        category: "Tablets"
    },
    {
        id: 6,
        name: "Magic Keyboard",
        price: 99,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=200&fit=crop",
        description: "Wireless keyboard for iPad",
        category: "Accessories"
    }
];

// Simple cart context (simplified version for demo)
const CartContext = React.createContext();

const CartProvider = ({ children }) => {
    const [items, setItems] = useState([]);

    const addItem = (product) => {
        setItems(prev => {
            const existingItem = prev.find(item => item.id === product.id);
            if (existingItem) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeItem = (id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            removeItem(id);
        } else {
            setItems(prev =>
                prev.map(item =>
                    item.id === id ? { ...item, quantity } : item
                )
            );
        }
    };

    const clearCart = () => {
        setItems([]);
    };

    const getTotalPrice = () => {
        return items.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getTotalItems = () => {
        return items.reduce((total, item) => total + item.quantity, 0);
    };

    return (
        <CartContext.Provider value={{
            items,
            addItem,
            removeItem,
            updateQuantity,
            clearCart,
            getTotalPrice,
            getTotalItems
        }}>
            {children}
        </CartContext.Provider>
    );
};

const useCart = () => {
    const context = React.useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

// Product Card Component
const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <div className="product-price">${product.price}</div>
            <button
                onClick={() => onAddToCart(product)}
                style={{
                    background: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '500'
                }}
            >
                Add to Cart
            </button>
        </div>
    );
};

// Cart Item Component
const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
    const handleQuantityChange = (newQuantity) => {
        onUpdateQuantity(item.id, newQuantity);
    };

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '16px',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            marginBottom: '12px',
            backgroundColor: 'white'
        }}>
            <img
                src={item.image}
                alt={item.name}
                style={{
                    width: '60px',
                    height: '60px',
                    objectFit: 'cover',
                    borderRadius: '6px',
                    marginRight: '16px'
                }}
            />
            <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '16px' }}>{item.name}</h4>
                <p style={{ margin: '0 0 8px 0', color: '#6b7280', fontSize: '14px' }}>
                    ${item.price} each
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                        onClick={() => handleQuantityChange(item.quantity - 1)}
                        style={{
                            background: '#f3f4f6',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            width: '32px',
                            height: '32px',
                            cursor: 'pointer'
                        }}
                    >
                        -
                    </button>
                    <span style={{ minWidth: '32px', textAlign: 'center', fontWeight: '600' }}>
                        {item.quantity}
                    </span>
                    <button
                        onClick={() => handleQuantityChange(item.quantity + 1)}
                        style={{
                            background: '#f3f4f6',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            width: '32px',
                            height: '32px',
                            cursor: 'pointer'
                        }}
                    >
                        +
                    </button>
                </div>
            </div>
            <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                    onClick={() => onRemove(item.id)}
                    style={{
                        background: '#ef4444',
                        color: 'white',
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px'
                    }}
                >
                    Remove
                </button>
            </div>
        </div>
    );
};

// Shopping Cart Component
const ShoppingCart = () => {
    const { items, removeItem, updateQuantity, clearCart, getTotalPrice, getTotalItems } = useCart();

    if (items.length === 0) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '40px',
                backgroundColor: '#f9fafb',
                borderRadius: '8px',
                border: '2px dashed #d1d5db'
            }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛒</div>
                <h3 style={{ margin: '0 0 8px 0', color: '#374151' }}>Your cart is empty</h3>
                <p style={{ margin: '0', color: '#6b7280' }}>Add some items to get started!</p>
            </div>
        );
    }

    return (
        <div>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px',
                backgroundColor: '#f8fafc',
                borderRadius: '8px',
                marginBottom: '20px',
                border: '1px solid #e2e8f0'
            }}>
                <div>
                    <h2 style={{ margin: '0 0 8px 0', fontSize: '20px' }}>Shopping Cart</h2>
                    <p style={{ margin: '0', color: '#6b7280' }}>
                        {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}
                    </p>
                </div>
                <button
                    onClick={clearCart}
                    style={{
                        background: 'transparent',
                        color: '#6b7280',
                        border: '1px solid #d1d5db',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        cursor: 'pointer'
                    }}
                >
                    Clear Cart
                </button>
            </div>

            <div style={{ marginBottom: '20px' }}>
                {items.map(item => (
                    <CartItem
                        key={item.id}
                        item={item}
                        onUpdateQuantity={updateQuantity}
                        onRemove={removeItem}
                    />
                ))}
            </div>

            <div style={{
                padding: '16px',
                backgroundColor: '#f8fafc',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '24px', fontWeight: '700', marginBottom: '16px' }}>
                    Total: ${getTotalPrice().toFixed(2)}
                </div>
                <button
                    style={{
                        background: '#3b82f6',
                        color: 'white',
                        border: 'none',
                        padding: '12px 32px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: '600',
                        minWidth: '200px'
                    }}
                    onClick={() => alert('Checkout functionality would be implemented here!')}
                >
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

// Main Demo App
const DemoApp = () => {
    const { addItem } = useCart();

    return (
        <div>
            <div className="demo-section">
                <h2>📦 Sản phẩm mẫu</h2>
                <div className="product-grid">
                    {sampleProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={addItem}
                        />
                    ))}
                </div>
            </div>

            <div className="demo-section">
                <h2>🛍️ Giỏ hàng</h2>
                <ShoppingCart />
            </div>

            <div className="demo-section">
                <h2>🎛️ Component Controls</h2>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <button
                        onClick={() => {
                            // Add random product
                            const randomProduct = sampleProducts[Math.floor(Math.random() * sampleProducts.length)];
                            addItem(randomProduct);
                        }}
                        style={{
                            background: '#10b981',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '6px',
                            cursor: 'pointer'
                        }}
                    >
                        Add Random Product
                    </button>
                </div>
            </div>
        </div>
    );
};

// Render the app
const App = () => {
    return (
        <CartProvider>
            <DemoApp />
        </CartProvider>
    );
};

ReactDOM.render(<App />, document.getElementById('root'));
