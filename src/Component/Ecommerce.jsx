import React from 'react'
import "../ComponentCSS/Ecommerce.css"
import Quote from "../Component/Quote"

const Ecommerce = () => {
  return (
    <>


      {/* Ecommerce Solution Section */}

      <div className="container-fluid ecommerce-section">
        <h1 className='heading'>E-Commerce Solutions</h1>
        <p className='online-details my-5'>A seasoned integration services provider, Progressive makes all your software data, and processes work together, maximizing. </p>
        <a href="#" className='click'>Click Here</a>
      </div>

      {/* Ecommerce Solution */}

      <div className="container text-center ecommerce-head">
        <h1 className='ecommerce-title'>E -commerce will be able to sell your products or services over the Internet.</h1>
        <p className='ecommerce-subtitle'>Progressive helps you create your online store so you can distribute your products or services on the network, automating sales processes and reducing management time workers.</p>
      </div>

      {/* Details of Ecommerce Solution */}

      <div className="container details-ecommerce">
        <h1 className='ecommerce-title'>When creating your online shop you will find the following services</h1>

        <div className="row">
          <div className="left-content col-md-6 col-sm-12 col-lg-6 ">
            <ul>
              <li>Intuitive and easy to self-manage from an integrated on your website professional manager interface.</li>
              <li>Analysis Tools visits.</li>
              <li>Integrated Logistics.  </li>
              <li>Data on the network accessible from any computer connected to the Internet.  </li>
              <li>Store Accommodation in our private server.  </li>
              <li>Https security protocol.  </li>
              <li>Software updates.  </li>
              <li>For any small or medium business today is essential to provide your products or services over the Internet. E -commerce is growing and becoming more accepted among users is that since large companies are beginning to appreciate the advantages of having an online store for your business: </li>
              <li>Provides the ability to extend the range of the public in an efficient, simple and above all economic. </li>
              <li>Time management staff working in that trade improves, thereby increasing their performance.</li>
              <li>All this is because the processes can be automated.</li>
              <li>Promotes the work of management and administration, as our online store will have a registry tool purchasing and billing. </li>
              <li>Can you measure customer traffic entering your E -commerce, analyzing statistics and further defining the profiles of the same.  </li>

            </ul>
          </div>
          <div className="right-image col-md-6 col-sm-12 col-lg-6">
            <img src="https://www.promarnet.com.pk/imgs/e-led.png" alt="" />
          </div>
        </div>
      </div>

      <Quote />


    </>
  )
}

export default Ecommerce
