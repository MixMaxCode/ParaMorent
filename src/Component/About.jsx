import React from 'react'
import "../ComponentCSS/About.css"
import Quote from "../Component/Quote"

const About = () => {
  return (
    <>

      {/* Home Section of About Page  */}

      <div className="container-fluid home-section">
        <h1 className='heading'>Company Overiew</h1>
        <p className='home-details my-5'>Established in 2019 and registered with the Securities and Exchange Commission of Pakistan, Technologent Solutions is committed to becoming a premier provider of next-generation technological solutions. Our focus is on delivering solutions that significantly enhance business performance and create lasting value for our clients.        </p>
        <a href="#" className='click'>Click Here</a>
      </div>

      {/* Details Section  */}

      <div className="container home-details">
        <h1>500+ CUSTOMERS FROM STARTUPS <br />TO FORTUNE 500 ENTERPRISES</h1>
        <p>Our clients are different, but they all share the need to have a software solution built to generate revenue streams, establish communication channels or streamline business operations.</p>
        <h1>Our Mission</h1>
        <p>Our Mission is to optimize operations by integrating cutting-edge technology and crafting customized digital strategies that boost efficiency, reduce costs, and drive sustainable growth. By understanding each client’s unique goals, we deliver smart, scalable solutions that keep businesses competitive in a fast-evolving digital world.</p>
        <h1>A Vision For A Better Future</h1>
        <p>Our vision is to lead the industry in ERP solutions, advanced technology, outsourcing, and digital marketing by consistently pushing the boundaries of innovation. We strive to develop intelligent, scalable systems that streamline business operations and enhance overall performance. Through our expertise, we empower organizations to adapt, grow, and thrive in an increasingly digital world. By combining strategic insight with technical excellence, we deliver transformative results that position our clients for long-term success.</p>
        <h1>Our Experience</h1>
        <p>With more than 19 years of experience, Progressive Marketing Network has established itself as a leading provider of affordable web solutions for small to medium-sized enterprises and individuals. Our extensive expertise across multiple domains is readily available to support your unique needs. We offer a diverse selection of plans and services, making it easy for you to choose the perfect solution tailored to your requirements.</p>
        <h1>Technology</h1>
        <p>Our dedicated engineers consistently enhance and upgrade our systems and network to stay aligned with the latest technological advancements. We continuously develop innovative tools to ensure your online presence is dependable and easy to manage. Our data center, located in Los Angeles, CA, is equipped with advanced infrastructure to deliver maximum reliability and security, keeping your website fully operational around the clock, every day of the year. Proudly, we stand among Pakistan’s leading hosting providers.</p>
      </div>

<Quote />
    </>
  )
}

export default About
