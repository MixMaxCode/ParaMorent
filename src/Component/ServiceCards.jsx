import React from 'react'
import "../ComponentCSS/ServiceCards.css"

const ServiceCards = () => {
    return (
        <>
<h1 className='service-head my-2'>Our Services</h1>
            <div class="services-container">

                <div class="service-card card-1-img">
                    <div class="card-content">
                        <div class="icon">&lt;/&gt;</div>
                        <h3 class="service-title">WEB DEVELOPMENT</h3>
                        <div class="technologies">
                            <span class="tech">PHP</span>
                            <span class="tech">.NET</span>
                            <span class="tech">JAVA</span>
                        </div>
                        <p class="description">Our web development team creates stunning, responsive websites and web applications using cutting-edge technologies and best practices. We focus on performance, security, and user experience.</p>
                        <a href="#" class="read-more">READ MORE <span class="arrow">»</span></a>
                    </div>
                </div>

                <div class="service-card card-2-img">
                    <div class="card-content">
                        <div className="icon">
                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: '2px',
                                    width: '24px',
                                    height: '24px'
                                }}
                            >
                                <div style={{ background: 'white', width: '10px', height: '10px' }}></div>
                                <div style={{ background: 'white', width: '10px', height: '10px' }}></div>
                                <div style={{ background: 'white', width: '10px', height: '10px' }}></div>
                                <div style={{ background: 'white', width: '10px', height: '10px' }}></div>
                            </div>
                        </div>

                        <h3 class="service-title">ONLINE APPLICATION</h3>
                        <div class="technologies">
                            <span class="tech">PHP</span>
                            <span class="tech">LARAVEL</span>
                        </div>
                        <p class="description">We build scalable, robust online applications to meet your business needs. Our solutions are designed for performance, security, and seamless integrations with your existing systems.</p>
                        <a href="#" class="read-more">READ MORE <span class="arrow">»</span></a>
                    </div>
                </div>

                <div class="service-card card-3-img">
                    <div class="card-content">
                        <div class="icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                                <circle cx="12" cy="18" r="1"></circle>
                                <path d="M12 2a9 9 0 0 1 9 9"></path>
                                <path d="M12 2a9 9 0 0 0-9 9"></path>
                            </svg>
                        </div>
                        <h3 class="service-title">MOBILE APPLICATION</h3>
                        <div class="technologies">
                            <span class="tech">ANDROID</span>
                            <span class="tech">IPHONE</span>
                        </div>
                        <p class="description">Our mobile app development services offer modern, feature-rich solutions for iOS, Android and cross-platform mobile apps. We also build amazing wearable solutions.</p>
                        <a href="#" class="read-more">READ MORE <span class="arrow">»</span></a>
                    </div>
                </div>

                <div class="service-card card-4-img">
                    <div class="card-content">
                        <div class="icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                <polyline points="9 22 9 12 15 12 15 22"></polyline>
                            </svg>
                        </div>
                        <h3 class="service-title">E-COMMERCE SOLUTIONS</h3>
                        <div class="technologies">
                            <span class="tech">OPENCART</span>
                            <span class="tech">WORDPRESS</span>
                        </div>
                        <p class="description">Transform your business with our powerful e-commerce solutions. We help you build online stores that drive sales, provide excellent user experience and integrate with payment gateways seamlessly.</p>
                        <a href="#" class="read-more">READ MORE <span class="arrow">»</span></a>
                    </div>
                </div>
            </div>


        </>
    )
}

export default ServiceCards
