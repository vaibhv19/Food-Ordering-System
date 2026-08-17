import React, { createContext, useContext, useState, useMemo } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (meal) => {
    setFavorites((prev) => 
      prev.some(m => m.idMeal === meal.idMeal)
        ? prev.filter((m) => m.idMeal !== meal.idMeal)
        : [...prev, meal]
    );
  };

  const addToCart = (meal, price) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.idMeal === meal.idMeal);
      if (existingItem) {
        return prevItems.map((item) =>
          item.idMeal === meal.idMeal 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [
        ...prevItems,
        {
          idMeal: meal.idMeal,
          strMeal: meal.strMeal,
          strMealThumb: meal.strMealThumb,
          price: Number(price),
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (idMeal) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.idMeal !== idMeal));
  };

  const updateQuantity = (idMeal, delta) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.idMeal === idMeal) {
            const newQuantity = item.quantity + delta;
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = useMemo(() => {
    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    return Number(total.toFixed(2));
  }, [cartItems]);

  const cartItemCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartItemCount,
        favorites,
        toggleFavorite
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
