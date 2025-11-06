import React from 'react'
import "../ComponentCSS/Home.css"
import ServiceCards from './ServiceCards'
import Quote from './Quote'
import SolutionCards from './SolutionCards'

const Home = () => {
  return (
    <>

      {/* Landing Page  */}
      <div className="container-fluid landing-page">
        <div className="row">
          <h1>We Create Value For You Business</h1>
          <p>By Creating Value For Your Customers</p>
          <a href="#" className='click'>Click Here</a>
        </div>
      </div>

      {/* 20 Years Experience Section */}

      <div className="container py-5">
        <div className="row align-items-center text-center text-md-start">
          {/* Left Section */}
          <div className="col-md-3 mb-4 mb-md-0">
            <div>
              <img src="https://www.promarnet.com.pk/imgs/20.png" alt="Years" />
            </div>
          </div>

          {/* Divider */}
          <div className="col-md-1 d-none d-md-block">
            <div className="vr h-100 mx-auto" style={{ borderColor: "#ccc" }}></div>
          </div>

          {/* Right Section */}
          <div className="col-md-8 experience-right">
            <h4 className="fw-semibold">
              If we combine us we have 20 years of experience together!
            </h4>
            <p className="text-muted">
              We have professional team with 20 years of experience and handle technology challenges to serve our client in their digital transformation.
            </p>
          </div>
        </div>
      </div>

      <ServiceCards />

      <SolutionCards />
      {/* Professional Web Development Company */}

      <div className="container my-5 py-5">
        <div className="row">
          {/* Left Content Side */}
          <div className="left-content col-lg-7 col-sm-12 col-md-6">

            <div class="company-info">
              <div class="text-block">
                <p>PROFESSIONAL WEB</p>
                <p>DEVELOPMENT</p>
                <p>COMPANY</p>
                <p>SINCE</p>
              </div>
              <div class="year">1999</div>
            </div>

            <p className='detail'>Our mission is to deliver top-tier web solutions and services, backed by exceptional customer support. We empower our clients with the robust online capabilities typically reserved for large enterprises—without the need for heavy infrastructure and at a cost-effective price. With over two decades of industry experience, Progressive Marketing Network has established itself as a trusted provider of affordable web solutions for small to medium-sized businesses and individuals. Our broad expertise across multiple domains is available to you, and our diverse range of customizable plans ensures you’ll find the perfect fit for your needs.</p>
            <p className='btn learn-more'>Learn More</p>
          </div>
          {/* Right Side Image */}

          <div className='right-image col-lg-5 col-sm-12 col-md-6'>
            <img src="/Images/100.png" alt="" />
          </div>



        </div>
      </div>


      <Quote />

    </>
  )
}

export default Home