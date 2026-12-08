import { useState } from "react";
import ProductList from "./ProductList.jsx";
import ShoppingCart from "./ShoppingCart.jsx";

function App() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Headphones", price: 45 },
    { id: 2, name: "Keyboard", price: 60 },
    { id: 3, name: "Mouse", price: 25 },
    { id: 4, name: "Monitor", price: 180 }
  ];

  const cartTotal = cart.length;
  const priceTotal = "$" + cart.reduce((sum, product) => {return sum + product.price},0);

  function productSelect(id){
    setCart(prev => {
      const exists = prev.some(item => item.id === id)
      const object = products.find(item => item.id===id);
      if(!exists&& object){
  
        const newCart = [...prev, object];
        return newCart;
      }else{
        return prev;
      }
      
    })
  }

  function productDeselect(id){
    setCart(prev => {
      const newCart = prev.filter(item => item.id!==id);
      return newCart;
    })
  }

  return (
    <>
      <ProductList products={products} adding={productSelect} />
      <ShoppingCart cart={cart} removing={productDeselect}/>
      <p>{cartTotal}</p>
      <p>{priceTotal}</p>
      <button onClick={() => {productSelect(999)}}>Test</button>

    </>
  )
}

export default App
