import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import AOS from 'aos';
import "aos/dist/aos.css";
import { CardsShimmer } from './CardsShimmer';
import { FaHeart, FaRegHeart, FaShoppingBasket, FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { FaCartShopping } from 'react-icons/fa6';
import notFound from "../assets/product-not-found.png";
export const Cards = () => {
    let[product,setProduct]=useState([]);
    let[search,setSearch]=useState("");
    let[selectCatogry,setSelectCategory]=useState("");
    let navigate=useNavigate();
    let[wishtlist,setwishtlist]=useState([]);
    let[cart,setCart]=useState([]);
    useEffect(()=>{
        AOS.init({
            duration:2000,
            once:true
        });
       const fetchingProducts= async()=>{
        try {
           const res= await fetch("https://fakestoreapi.com/products");
           const data= await res.json();
           setProduct(data);
        } catch (error) {
            console.log(error);
        }
    }
    fetchingProducts();
    },[])
    //dropdown
    let uniqueCategories=[...new Set(product.map(p=>p.category))];
    //filter products
   let filterproducts=product.filter(prod=>{
    const matchesSearch=prod.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategories=selectCatogry?prod.category===selectCatogry:true;
    return matchesCategories && matchesSearch;
});
//for wishlist items
let toggelButton=(product)=>{
    let wishItems=JSON.parse(localStorage.getItem("wishItems")) || [];
    let alreadyExisited=wishItems.find(items=>items.id===product.id);
    if (alreadyExisited) {
        wishItems=wishItems.filter(item=>item.id !== product.id);
    }
    else{
        wishItems.push(product);
    }
    localStorage.setItem("wishItems",JSON.stringify(wishItems));
    setwishtlist(wishItems);
}
//for cart items
let toggleCartItems=(product)=>{
    let cartitems=JSON.parse(localStorage.getItem("cartItems") ) || [];
    let itemExisited=cartitems.find(item=>item.id === product.id);
    if(itemExisited){
        cartitems=cartitems.filter(item=>item.id !==product.id);
    }
    else{
        cartitems.push(product);
    }
    localStorage.setItem("cartItems",JSON.stringify(cartitems));
    setCart(cartitems);
}
  return (
    <center>
           <div style={{marginTop:"2vw", display:"flex",gap:"2vw",width:"100%",justifyContent:"center",}}>
            {/* dropdown list */}
                <select onChange={(e)=>setSelectCategory(e.target.value)} className='dropdown_category cat_search'>
                    <option value="" style={{backgroundColor:"gray"}}>---All categories---</option>
                    {
                        uniqueCategories.map(cat=><option key={cat} style={{backgroundColor:"black"}}>{cat}</option>)
                    }
                </select>
                {/* search box */}
                <input type="text" placeholder='search products...' onChange={(e)=>setSearch(e.target.value)} className='product_search cat_search'/>
                 <i className="fa-solid fa-magnifying-glass fa-beat-fade search_icon" ></i>
           </div>
        <div  style={{display:"flex",flexWrap:"wrap",gap:"2vw",marginTop:"2vw",width:"90vw",justifyContent:'center'}}>
        {
            product.length===0?([...Array(8)].map((_,index)=><CardsShimmer key={index}/>)):filterproducts.length===0? <img src={notFound} alt="" />:
            (filterproducts.map(data=>{
                return(
                <Card style={{ width: '18rem',padding:"1vw"}} key={data.id} data-aos="fade-up" className='cards'>
                    {/* wish list */}
                   {
                     ( wishtlist.some(item=>item.id === data.id)) ? <FaHeart color='red' onClick={()=>toggelButton(data)}/>: <FaRegHeart onClick={()=>toggelButton(data)}/>
                   }
                   {
                    (cart.some(item=>item.id === data.id)) ? <FaCartShopping color='darkgreen' className='cart_icon' onClick={()=>toggleCartItems(data)}/> : <FaCartShopping className='cart_icon' onClick={()=>toggleCartItems(data)}/>
                   }
                    <Card.Img variant="top" src={data.image} style={{width:"12vw",height:"11vw",margin:"auto"}} />
                    <Card.Body>
                        <Card.Title>{data.title.slice(0,20)}...</Card.Title>
                        <Card.Text>{data.description.slice(0,40)}...</Card.Text>
                        <Button style={{backgroundColor:"orangered"}} onClick={()=>navigate("/details",{state:data})}>More Details</Button>
                    </Card.Body>
                </Card>
                );
            }))
        }
    </div>
    </center>
  )
}
