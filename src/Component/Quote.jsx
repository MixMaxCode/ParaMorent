import React from "react";
import "../ComponentCSS/Quote.css"
import { Link } from 'react-router-dom';


const ContactForm = () => {
  return (
    <>

      {/* Contact  Page  */}
      <div className="contacts mt-5">

        <div className="container">
          <div className="row">
            {/* Left Side Content */}
            <div className="Content col-md-12 col-sm-12 col-lg-6">
              <h1>get in touch</h1>
              <p className='Contact-des'>Feel free to contact us with any questions or concerns. You can use the form on our website, whatsApp us, call us or email us directly. We appreciate your interest and look forward to hearing from you.</p>
              <h2>Email</h2>
              <Link to="#">welcome@technologentsol.com</Link>
              <h2>Phone</h2>
              <Link to="#">+92 332 4778457</Link>
              <h2>Address</h2>
              <Link to="#">167-E2 AWT Ph 2 Near A d a P l o t , Raiwind Road,Lahore, Pakistan</Link>
            </div>
            {/* Right Side Content */}
            <div className="contact-form col-md-6 col-sm-12 p-3">
              <h1>Write a Message to Our Experts</h1>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="Enter Your Full Name" />
              <label htmlFor="email">Email</label>
              <input type="text" id="contact" placeholder="Enter Your Email Address" />
              <label htmlFor="phone">Phone</label>
              <input type="text" id="phone" placeholder="Enter Your Phone Number" />
              <label htmlFor="message">Message</label>
              <textarea rows={7} cols={10} name="message" id="message" placeholder="How can we help you?"></textarea>
              <Link to="#"><button>Send Message</button></Link>
            </div>


          </div>
        </div>
      </div>
    </>
  );
};

export default ContactForm;
