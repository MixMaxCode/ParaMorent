import React from 'react'
import "../ComponentCSS/OnlineApplication.css"
import Quote from "../Component/Quote"

const OnlineApplication = () => {
  return (
    <>

      {/* Online Application Section */}

      <div className="container-fluid online-section">
        <h1 className='heading'>Online Applications</h1>
        <p className='online-details my-5'>Whether you are making an online We Application Development for internal use or a new website.</p>
        <a href="#" className='click'>Click Here</a>
      </div>

      {/* Online Applictions  */}

      <div className="container text-center online-head">
        <h1 className='online-title'>Online Applications</h1>
        <p className='online-subtitle'>Many businesses have already embraced this vision and are reaping its benefits. Each day, the promotion of online services—such as tax applications, credit repair, e-commerce websites, bidding systems, job boards, and more—becomes increasingly widespread.</p>
      </div>

      {/* Business Online  */}

      <div className="container text-center business-head">
        <h1 className='business-title'>Your Business Online</h1>
        <p className='business-subtitle'>So why not take your business online and start reclaiming the profits your competitors have been capturing? This kind of digital presence is valuable for nearly every industry—whether you're running a retail store, law firm, auction house, service-based business, hotel, or entertainment venue. Just browse some of the top websites today, and you'll quickly see how vast and promising this market truly is.</p>
      </div>

      {/* Details of Online Business */}
      <div className="container details-business">
        <div className="row">
          <div className="left-content col-md-6 col-sm-12 col-lg-6 ">
            <p>Examples of successful online applications include major platforms like Google, Yahoo, YouTube, MySpace, Facebook, Amazon, and eBay. These businesses quickly rose to prominence, generating massive profits and transforming into multimillion-dollar companies in a relatively short period of time.</p>
            <h2>These are just samples, your online application will be created specifically for your business.  </h2>
            <p>Feel free to inquire about our online application development services. We have the expertise to create, manage, and develop the solutions you need to ensure your business thrives and becomes more profitable.</p>
          </div>
          <div className="right-image col-md-6 col-sm-12 col-lg-6">
            <img src="https://www.promarnet.com.pk/imgs/e-led.png" alt="" />
          </div>
        </div>
        <p>Let us know your doubts and hesitations, we will be more than happy on guide you through the process of making your business accessible to the world.</p>
      </div>

<Quote />

    </>
  )
}

export default OnlineApplication
