import React from 'react'
import "../ComponentCSS/Career.css"
import Quote from "../Component/Quote"
const Career = () => {
  return (
    <>

      {/* Careers Section */}

      <div className="container-fluid career-section">
        <h1 className='heading'>Careers</h1>
        <p className='career-details my-5'>At PMN, there's always room for brilliant people who are passionate about digital, and are constantly looking ahead to see what's next.</p>
        <a href="#" className='click'>Click Here</a>
      </div>


      {/* Recruitment Process  */}

      <div className="container text-center my-5">
        <h2 className="recruit-title">OUR RECRUITMENT PROCESS</h2>
        <p className="recruit-subtitle mb-5">
          Progressive aims to build high-quality software while also fostering an enjoyable work environment that allows everyone the opportunity to reach their highest potential.
        </p>

        <div className="row">
          <div className="col-md-4 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/c_img_1.png"
              alt="Application"
              className="process-icon"
            />
            <h5 className="process-title mt-3">Application</h5>
            <p className="process-desc">
              Submit your application through our website. <br />
              Your application is being read by real humans.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/c_img_2.png"
              alt="Interview"
              className="process-icon"
            />
            <h5 className="process-title mt-3">Interview</h5>
            <p className="process-desc">
              Let us get familiar with your competencies <br />
              and experience in the field.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <img
              src="https://www.promarnet.com.pk/imgs/c_img_3.png"
              alt="Offer"
              className="process-icon"
            />
            <h5 className="process-title mt-3">Offer</h5>
            <p className="process-desc">
              Congratulations! You have made it. Sign the <br />
              agreement and you are on-board with us.
            </p>
          </div>
        </div>
      </div>


      {/* Apply for Job Form  */}

      <div className="container mt-5">
        <h2 className="text-center mb-4">APPLY FOR JOB</h2>
        <form>
          <div className="row mb-3">
            <div className="col-md-6">
              <input type="text" className="form-control p-3" placeholder="First Name" />
            </div>
            <div className="col-md-6">
              <input type="text" className="form-control p-3" placeholder="Last Name" />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <input type="email" className="form-control p-3" placeholder="Your Email" />
            </div>
            <div className="col-md-6">
              <input type="text" className="form-control p-3" placeholder="Your Phone Number" />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <input type="text" className="form-control p-3" placeholder="Qualification" />
            </div>
            <div className="col-md-6">
              <input type="text" className="form-control p-3" placeholder="Experience" />
            </div>
          </div>

          <div className="mb-3">
            <select className="form-select p-3">
              <option value="">Department</option>
              <option value="hr">Designing</option>
              <option value="tech">Development</option>
              <option value="marketing">Data Feeding</option>
              <option value="marketing">Field Worker</option>
              {/* Add more options as needed */}
            </select>
          </div>

          <div className="mb-3">
            <textarea
              className="form-control p-3"
              rows="4"
              placeholder="Other Information"
            ></textarea>
          </div>

          <div className="mb-3">
            <div className="d-flex align-items-center">
              <label htmlFor="resumeUpload" className="custom-upload-btn me-3">
                Upload Resume
              </label>
              <span className="file-name-text"></span>
              <input
                type="file"
                id="resumeUpload"
                className="d-none"
                accept=".doc,.docx,.rtf,.pdf"
                onChange={(e) => {
                  const fileName = e.target.files[0]?.name || "No file chosen";
                  document.querySelector(".file-name-text").textContent = fileName;
                }}
              />
            </div>
            <small className="text-muted">(Accepted formats: .doc, .docx, .rtf, .pdf)</small>
          </div>

          <div>
            <button type="submit" className="submit px-5">
              Submit
            </button>
          </div>

        </form>
      </div>

      <Quote />


    </>
  )
}

export default Career
