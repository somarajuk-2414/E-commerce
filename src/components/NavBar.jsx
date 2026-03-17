import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { FaRegHeart, FaShoppingCart } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

export const NavBar = ({count}) => {
  let cartCount=JSON.parse(localStorage.getItem("cartItems"));
  let wishList=JSON.parse(localStorage.getItem("wishItems"));
  let navigate=useNavigate();
  
  return (
     <div className='main_container'>
        <Navbar expand="lg" className="bg-body-tertiary w-100 position-fixed top-0 z-1">
      <Container fluid>
        <Navbar.Brand ><b>My Store</b></Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
          <Nav.Link href="/">Home</Nav.Link>
          </Nav>
          <FaShoppingCart fontSize={"1.5vw"} className='nav_cart_icon' onClick={()=>navigate("/cartpage")}/>
          <sup style={{color:"red",fontSize:"1.2vw",fontWeight:"bold"}}>{cartCount.length>0?cartCount.length:true}</sup>
           &nbsp;
          &nbsp;
          <FaRegHeart fontSize={"1.5vw"} className='nav_heart_icon' onClick={()=>navigate("/wishlist")}/>
          <sup style={{color:"red",fontSize:"1.2vw",fontWeight:"bold"}}>{wishList.length>0?wishList.length:true}</sup>
          &nbsp;
          &nbsp;
           <Link to="/login"> <Button variant="outline-success">Login</Button></Link>
           &nbsp;
           <Link to="/reg"> <Button variant="outline-success">Register</Button></Link>
        </Navbar.Collapse>
      </Container>
    </Navbar>
     </div>
  )
}
