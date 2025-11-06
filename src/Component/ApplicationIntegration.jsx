import React from 'react'
import "../ComponentCSS/ApplicationIntegration.css"
import Quote from "../Component/Quote"


const integrationItems = [
  "Backend INTEGRATION",
  "Data INTEGRATION",
  "Website Services INTEGRATION",
  "API-Based INTEGRATION",
];


const ApplicationIntegration = () => {
  return (
    <>

      {/* Application Integration Section */}

      <div className="container-fluid application-section">
        <h1 className='heading'>Application Integration</h1>
        <p className='application-details my-5'>A seasoned integration services provider, Progressive makes all your software data, and processes work together, maximizing.</p>
        <a href="#" className='click'>Click Here</a>
      </div>


{/* Why Integrate */}
<div className="container">
      <h2 className="text-center why-title">WHY INTEGRATE?</h2>
      <div className="row">

        <div className="col-md-4">
          <div className="card h-100 why-card">
            <div className="card-body">
              <div className="icon mb-3">
                <img src="https://www.promarnet.com.pk/imgs/oa_img_1.png" alt="" />
              </div>
              <h5 className="card-title">Higher Organizational Efficiency</h5>
              <p className="card-text">
                Through consolidation of disparate solutions into a single ecosystem,
                you ensure the ongoing maintenance and support simplification and TCO reduction.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 why-card">
            <div className="card-body">
              <div className="icon mb-3">
                <img src="https://www.promarnet.com.pk/imgs/oa_img_2.png" alt="" />
              </div>
              <h5 className="card-title">Increased Business Agility</h5>
              <p className="card-text">
                Through consolidation of disparate solutions into a single ecosystem,
                you ensure the ongoing maintenance and support simplification and TCO reduction.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 why-card">
            <div className="card-body">
              <div className="icon mb-3">
                <img src="https://www.promarnet.com.pk/imgs/oa_img_3.png" alt="" />
              </div>
              <h5 className="card-title">Efficient B2B Relationships</h5>
              <p className="card-text">
                Through consolidation of disparate solutions into a single ecosystem,
                you ensure the ongoing maintenance and support simplification and TCO reduction.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>

      {/* For any Integration Scenerio */}

      <div className="container">
        <h2 className="text-center integration-title mb-5">FOR ANY INTEGRATION SCENARIO</h2>

        {integrationItems.map((title, index) => (
          <div className="row integration-row mb-3" key={index}>
            <div className="col-md-3 integration-label d-flex align-items-center justify-content-center text-white text-center">
              <strong>{title}</strong>
            </div>
            <div className="col-md-9 integration-description d-flex align-items-center">
              <p className="mb-0">
                Progressive helps you deliver a rich set of services by integrating new software with
                existing corporate back office systems. Depending on your needs, we can create a
                consolidated backend for disparate solutions or integrate specific backend elements of
                different applications into one another.
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Last Section  */}
      <div className="container last-section">
        <p>Many business had this vision already and they are taking advantage of it. Every day the advertising of online services such as Taxes applications,Credit repair, E-commerce web sites, Bids Systems, Job Boarding and much more becomes more common.</p>
      </div>

      <Quote />

    </>
  )
}

export default ApplicationIntegration
