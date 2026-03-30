import React, { useState, useEffect } from "react";

function App() {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
  ];

  // State
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);

  // Load saved cart (optional but good practice)
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart"));
    if (data) setCart(data);
  }, []);

  // Update total & count whenever cart changes
  useEffect(() => {
    let totalPrice = 0;
    let itemCount = 0;

    cart.forEach((item) => {
      totalPrice += item.price * item.qty;
      itemCount += item.qty;
    });

    setTotal(totalPrice);
    setCount(itemCount);

    // Save to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add item
  const addItem = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // Remove item
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Update quantity
  const updateQty = (id, qty) => {
    if (qty < 1) return;

    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: qty } : item
      )
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {/* Header */}
      <h2>
        🛒 Shopping Cart <span>({count})</span>
      </h2>

      {/* Product List */}
      <h3>Products</h3>
      {products.map((p) => (
        <div key={p.id}>
          {p.name} - ₹{p.price}
          <button onClick={() => addItem(p)}> Add </button>
        </div>
      ))}

      {/* Cart Section */}
      <h3>Cart</h3>
      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item) => (
        <div key={item.id}>
          {item.name} - ₹{item.price} × {item.qty}

          <button onClick={() => updateQty(item.id, item.qty - 1)}>
            -
          </button>

          <button onClick={() => updateQty(item.id, item.qty + 1)}>
            +
          </button>

          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}

      {/* Total */}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default App;