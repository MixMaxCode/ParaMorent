import React from 'react'
import Quote from "../Component/Quote"
import "../ComponentCSS/WebDevelopment.css"
import { Link } from 'react-router-dom';

const WebDevelopment = () => {
  return (
    <>


      {/* Web Development Section */}

      <div className="container-fluid web-section">
        <h1 className='heading'>Custom Web Development</h1>
        <p className='web-details my-5'>High-performing, intuitive and secure web solutions that support business processes and serve users globally.</p>
        <Link to="#" className='click'>Click Here</Link>
      </div>


      {/* Recruitment Process  */}

      <div className="container text-center my-5">
        <h2 className="web-title">WEB EXPERTISE TO RELY ON</h2>
        <p className="web-subtitle mb-5">
          The "Progressive Marketing Network"provides professional highest quality website design, flash animation, website Redesign templates, logo design and maintenance website projects from brochure sites services.
        </p>

        <div className="row">
          <h2 className="web-title py-5">Our Services inlcude</h2>
          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/c_img_1.png"
              alt="Application"
              className="process-icon"
            />
            <h5 className="process-title mt-3">Planning & Implementation</h5>
            <p className="process-desc">
              A complete website implementation plan will involve customizing the checklist above to suit your business. </p>
          </div>

          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/c_img_2.png"
              alt="Interview"
              className="process-icon"
            />
            <h5 className="process-title mt-3">Redesign Redevelopment</h5>
            <p className="process-desc">
              A complete website implementation plan will involve customizing the checklist above to suit your business. </p>
          </div>

          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/c_img_3.png"
              alt="Offer"
              className="process-icon"
            />
            <h5 className="process-title mt-3">Maintenance & Management </h5>
            <p className="process-desc">
              A complete website implementation plan will involve customizing the checklist above to suit your business. </p>
          </div>
        </div>
      </div>

      <div className="container-fluid description-section py-5 mb-5">
        <p>
          Domain Registration, UNIX Hosting &windows (NT) Webhosting, Our web designer’s highest skilled.  <br />
          Webprofessionals.pk has a large pool of resources <br /> <br />

          Progressive Marketing Network" offers a range of solutions that become a part of your Business on the Web <br />
          throughout the lifecycle.
        </p>
      </div>

      {/* Covering Services */}


      <div className="container text-center">
        <div className="row">
          <h2 className="web-title mb-5">This includes our specialized <br /> services covering</h2>

          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/wd_img_4.png"
              alt="Application"
              className="process-icon"
            />
            <h5 className="process-title mt-3">E-Commerce Solutions & Web Services</h5>
            <p className="process-desc">
              A complete website implementation plan will involve customizing the checklist above to suit your business. </p>
          </div>

          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/wd_img_5.png"
              alt="Interview"
              className="process-icon"
            />
            <h5 className="process-title mt-3">Content Management & Content Management Systems</h5>
            <p className="process-desc">
              A complete website implementation plan will involve customizing the checklist above to suit your business. </p>
          </div>

          <div className="col-md-4">
            <img
              src="https://www.promarnet.com.pk/imgs/wd_img_6.png"
              alt="Offer"
              className="process-icon"
            />
            <h5 className="process-title mt-3">Search Engine Ranking & Optimization</h5>
            <p className="process-desc">
              A complete website implementation plan will involve customizing the checklist above to suit your business. </p>
          </div>
        </div>
      </div>


      <div className="container text-center">
        <div className="row">
          <h2 className="web-title mb-5">Technologies</h2>

          <div className="col-md-3 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/wd_img_7.png"
              alt="Application"
              className="process-icon"
            />
          </div>

          <div className="col-md-3 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/wd_img_8.png"
              alt="Interview"
              className="process-icon"
            />
          </div>

          <div className="col-md-3 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/wd_img_9.png"
              alt="Offer"
              className="process-icon"
            />
          </div>

          <div className="col-md-3 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/wd_img_11.png"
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

export default WebDevelopment
