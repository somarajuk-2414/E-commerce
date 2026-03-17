import React, { useEffect, useState } from 'react'
import emptyCart from "../assets/empty-cart.svg"
import { NavBar } from '../components/NavBar';

export const CartPage = () => {
    let[cart,setCart]=useState([]);
    useEffect(()=>{
        let exisit=JSON.parse(localStorage.getItem("cartItems")) ||[];
        setCart(exisit);
    },[])
    //remove
    let removeButton=(product)=>{
        let cartItems=JSON.parse(localStorage.getItem("cartItems")) || [];
        let cartUpdate=cartItems.filter(item=>item.id !== product.id);
        localStorage.setItem("cartItems",JSON.stringify(cartUpdate));
        setCart(cartUpdate);
    }
  return (
    <div className="cart_container">
  {
    cart.length === 0 ? (
      <img src={emptyCart} alt="empty-cart" className="empty_cart" />
    ) : (
      cart.map(item => (
        <div className="cart_products_container" key={item.id}>
          <img src={item.image} alt="product" className="cart_image" />
          
          <div className="cart_details">
            <h2>{item.title}</h2>
            <h4><b>price:</b>{item.price}₹</h4>
            <br />
            <button className='remove_button' onClick={()=>removeButton(item)}>remove</button>
          </div>
        </div>
      ))
    )
  }
</div>
  )
}
