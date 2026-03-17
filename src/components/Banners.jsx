import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import bear from "../assets/bear_toy.jpg";
import cycle from "../assets/cycle.jpg";
import shoe from "../assets/shoes.jpg";
import { Cards } from './Cards';
export const Banners = () => {
  return (
   <div  style={{width:"100%",marginTop:"4vw"}}>
    <center>
      <Carousel>
      <Carousel.Item>
    <img src={bear} alt="" className="carousel" />
  <Carousel.Caption>
    <h3>Taddy Bear</h3>
    <p>Nulla vitae elit libero.</p>
  </Carousel.Caption>
</Carousel.Item>
      <Carousel.Item>
         <img src={cycle} alt="" className='carousel'/>
        <Carousel.Caption>
          <h3>Cycle</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
         <img src={shoe} alt="" className='carousel'/>
        <Carousel.Caption>
          <h3>Style shoes</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    <Cards/>
    </center>
   </div>
  );
}
