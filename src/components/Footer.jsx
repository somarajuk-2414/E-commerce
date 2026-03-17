import React from 'react'

export const Footer = () => {
  return (
   <footer className="bg-dark text-light text-center text-lg-start mt-5">
      <div className="container p-4">
        <div className="row">
          
          {/* About Section */}
          <div className="col-lg-4 ">
            <h5 className="text-uppercase">My Store</h5>
            <p>
              We provide the best quality products at affordable prices.
              Thank you for visiting our website.
            </p>
          </div>

          {/* Links Section */}
          <div className="col-lg-4">
            <h5 className="text-uppercase">Quick Links</h5>
            <ul className="list-unstyled mb-0">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-lg-4 ">
            <h5 className="text-uppercase">Follow Us</h5>
            <i className="fa-brands fa-facebook me-3"></i>
            <i className="fa-brands fa-instagram me-3"></i>
            <i className="fa-brands fa-twitter"></i>
          </div>

        </div>
      </div>

      <div className="text-center p-3 bg-secondary">
        © {new Date().getFullYear()} My Store | All Rights Reserved
      </div>
    </footer>
  )
}
