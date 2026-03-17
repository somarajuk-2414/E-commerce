import React, { useEffect, useState } from 'react'
import whistListEmpty from "../assets/empty-wishlist.png"

export const WishListPage = () => {
    let[wish,setWish]=useState([]);
    useEffect(()=>{
        const exisited=JSON.parse(localStorage.getItem("wishItems") ) || [];
        setWish(exisited);
    },[])
    
    //remove wishlist items
    let removeButton=(product)=>{
        let wishlist=JSON.parse(localStorage.getItem("wishItems") ) || [];
        let wishlistUpdate=wishlist.filter(item=>item.id!==product.id);
        localStorage.setItem("wishItems",JSON.stringify(wishlistUpdate));
        setWish(wishlistUpdate);
    }
    
  return (
    <div className='wishlist_container'>
      {
        wish.length===0 ?(<img src={whistListEmpty} alt="isempty" />):(wish.map((product)=>{
          return <div key={product.id} className='wishlist_products'>
            <img src={product.image} alt="" style={{width:"150px", height:"180px"}}/>
            <div className='wishlist_title'>
              <h2>{product.title}</h2>
              <h5><b style={{color:"orangered"}}>Price:</b>{product.price}</h5>
              <button className='remove_button' onClick={()=>removeButton(product)}>remove</button>
            </div>
          </div>
        }))
      }
    </div>
  )
}
