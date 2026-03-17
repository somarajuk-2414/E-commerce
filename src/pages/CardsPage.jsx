import React, { useState } from 'react'
import { matchRoutes, useLocation } from 'react-router-dom'

export const CardsPage = () => {
    let location=useLocation();

  return (
    <div className='d-flex' style={{width:"100%",height:"100%",}}>
       <div className='image_container'>
        <img src={location.state.image} alt="product_img" style={{width:"20vw",filter:"drop-shadow(10px 10px 8px black)"}}/>
       </div>
       <div style={{backgroundColor:"#F8F7F5",width:"50%",height:"90vh",marginTop:"5vh",padding:"2vw",display:"flex",gap:"1vw",flexDirection:"column"}}>
        <h3>{location.state.category}</h3>
        <h1>{location.state.title}</h1>
        <p>{location.state.description}</p>
        <p><b>price:</b>{location.state.price}</p>
        <p><b>rating:</b>{[...Array(5)].map((_,index)=>index<Math.round(location.state.rating?.rate)?"⭐" : "☆")}</p>
        <div>
            <button className='produt_det_button bg-warning text-dark'>Add to cart</button>
            &nbsp;
            &nbsp;
           <button className='produt_det_button bg-success text-white'>Buy Now</button>
        </div>
       </div>
    </div>
  )
}
