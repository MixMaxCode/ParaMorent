import React from 'react'
import "../ComponentCSS/Contact.css"
import Quote from "../Component/Quote"
import { Link } from 'react-router-dom';


const Contact = () => {
  return (
    <>


      {/* Landing Page of Contact  */}
      <div className="container-fluid landing-page">
        <div className="row">
          <h1>Contact Us</h1>
          <p>Talk to us for project development, building business partnerships, staffing requirements and anything technology. </p>
          <a href="#" className='click'>Click Here</a>
        </div>
      </div>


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


      {/* Location Section */}
      <div className="map-container my-5" style={{ width: '100%', height: '400px' }}>
        <iframe
          title="company-location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6802.932706340593!2d74.30778289581451!3d31.511349043621173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919047fb2717127%3A0x2d6cc85a0a81d71d!2sMuslim%20Town%2C%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1744895081656!5m2!1sen!2s" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
          width="100%"
          height="100%"
          style={{ border: 0 }}
        ></iframe>
      </div>

<Quote />

    </>
  )
}

export default Contact
