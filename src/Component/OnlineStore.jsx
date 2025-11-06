import React from 'react'
import "../ComponentCSS/OnlineStore.css"
import Quote from "../Component/Quote"

const OnlineStore = () => {
  return (
    <>


      {/* Online Store Section */}

      <div className="container-fluid online-store">
        <h1 className='heading'>E-Commerce Development</h1>
        <p className='online-details my-5'>We help ecommerce businesses grow their revenue ana insreasy theiv custome reach through the optimal combination of omnichannel presence. </p>
        <a href="#" className='click'>Click Here</a>
      </div>


      {/* Online Store   */}

      <div className="container text-center my-5">
        <h2 className="online-store-title">FULL-FEATURED SOLUTIONS FOR <br /> DIVERSIFIED ECOMMERCE </h2>
        <p className="online-subtitle mb-5"> We provide you a best online solution to sell your products directly to your customers with a branded look and unique identity. Our online shop solution have an unique design and responsive (Mobile Friendly) environment for your customers to choose your products with latest technology on any device he have in his hand. </p>

        {/* Online Store Cards Section  */}
        <div className="row">
          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/ed-imag-1.png"
              alt="Application"
              className="online-icon"
            />
            <h5 className="online-title mt-3">Online Stores</h5>
            <p className="online-desc">
              We deliver device-agnostic web stores, coupon and drop shipping websites to ensure a consistent positive buying experience for your customers at any location.</p>
          </div>

          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/ed-imag-2.png"
              alt="Interview"
              className="online-icon"
            />
            <h5 className="online-title mt-3">B2C Marketplaces</h5>
            <p className="online-desc"> We implement multi-lingual and multi-currency marketplaces as an optimal medium for an interrupted collaboration between various sellers and their clients.</p>
          </div>

          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/ed-imag-3.png"
              alt="Offer"
              className="online-icon"
            />
            <h5 className="online-title mt-3"> B2B Trade Portals</h5>
            <p className="online-desc">We create feature-rich B2B portals to unite all the trading stakeholders, such as suppliers, manufacturers, wholesalers, and their subsidiaries, within a centralized hub.</p>
          </div>
        </div>
      </div>

{/* Technology Platforms Work Cards SEction  */}
      <div className="container text-center">
        <h1 className='technology-head pb-5'>TECHNOLOGY PLATFORMS WE WORK WITH</h1>
        <div className="row">
          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/ed-imag-4.png"
              alt="Application"
              className="online-icon"
            />
            <h5 className="online-title mt-3">Wordpress</h5>
            <p className="online-desc">
              Choose From a Wide Selection Of Responsive Themes That Look Great Everywhere. Easily Create Your Website Using Our Stunning Templates & Get Your Ideas Online.</p>
          </div>

          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/ed-imag-5.png"
              alt="Interview"
              className="online-icon"
            />
            <h5 className="online-title mt-3">OpenCart Platform</h5>
            <p className="online-desc">OpenCart is a very reliable online store management system and open source eCommerce platform which is based on Model View Controller aka MVC pattern.</p>
          </div>

          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/ed-imag-6.png"
              alt="Offer"
              className="online-icon"
            />
            <h5 className="online-title mt-3">Magento Platform</h5>
            <p className="online-desc">A complete website implementation plan will involve customizing the checklist above to suit your business.</p>
          </div>
        </div>
      </div>

<Quote />

    </>
  )
}

export default OnlineStore
