import React from 'react'
import Quote from "../Component/Quote"
import "../ComponentCSS/TravelAgency.css"
import { Link } from 'react-router-dom';
const TravelAgency = () => {
  return (
    <>

      {/* Home Section of About Page  */}

      <div className="container-fluid travel-section">
        <h1 className='heading'>Travel Agency</h1>
        <p className='travel-details my-5'>Creating a revolution in the travel industry by integration of API with sabre. </p>
        <Link to="#" className='click'>Click Here</Link>
      </div>

      {/* Details Section  */}

      <div className="container home-details">
        <h1>Travel Agency</h1>
        <p>Creating a revolution in the travel industry by integration of API with sabre and other tickting search engines, have a full fun of issuance of tickets directly by agents / customers with online payment system and credit managment.</p>
        <h1>full account system</h1>
        <p>This aaplication have full account system with double entry account technology with assignment of agents/customers to defined SPOs to manage account and sales improvement.</p>
        <h1>Management</h1>
        <p>The application also have second version covering full management of Umrah and Hajj. Which create ease for management to issue vouchers, invoiceing and certificate. Also for end user application allows to design his packge himself with a variety of options.</p>
        <p>Third version of this application covers the rent a car business. Application allow user to select date of his arrival in Pakistan, and availability of car on his required airport with specific dates.</p>
        <h1>Travel Application Integration</h1>
        <p>A travel API allows you to integrate third-party GDS/Wholesaler inventory/feeds into the booking engine on your site</p>
      </div>

      {/* Travel Application */}


      <div className="container text-center">
        <div className="row">

          <div className="col-md-3 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/t_img_1.png"
              alt="Application"
              className="process-icon"
            />
          </div>

          <div className="col-md-3 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/t_img_2.png"
              alt="Interview"
              className="process-icon"
            />
          </div>

          <div className="col-md-3 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/t_img_3.png"
              alt="Offer"
              className="process-icon"
            />
          </div>

          <div className="col-md-3 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/t_img_4.png"
              alt="Offer"
              className="process-icon"
            />
          </div>
        </div>
      </div>



      <Quote />
    </>
  )
}

export default TravelAgency
