import React from 'react'
import "../ComponentCSS/SolutionCards.css"

const SolutionCards = () => {
    return (
        <>
        <h1 className='solution-head my-5'>Our Solutions</h1>
            <div class="container">
                <div class="row g-4">
                    <div class="col-lg-3 col-md-6 col-sm-12 mb-4">
                        <a href="#" class="card-link">
                            <div class="solution-card">
                                <div class="solution-icon">
                                    <svg viewBox="0 0 24 24">
                                        <rect x="3" y="3" width="18" height="18" rx="2" />
                                        <rect x="7" y="7" width="10" height="6" />
                                        <line x1="7" y1="16" x2="17" y2="16" />
                                        <line x1="12" y1="7" x2="12" y2="13" />
                                        <path d="M8 7v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                        <path d="M9 17v2" />
                                        <path d="M15 17v2" />
                                    </svg>
                                </div>
                                <h3 class="solution-title">E-COMMERCE</h3>
                                <p class="solution-description">We provide you a best online solution to sell your products directly to your customers with a branded look and unique id</p>
                            </div>
                        </a>
                    </div>

                    <div class="col-lg-3 col-md-6 col-sm-12 mb-4">
                        <a href="#" class="card-link">
                            <div class="solution-card">
                                <div class="solution-icon">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M21 2L2 11l3.5 2L16 8l-7.5 7.5L13 21l8-19z" />
                                    </svg>
                                </div>
                                <h3 class="solution-title">TRAVEL AGENCY</h3>
                                <p class="solution-description">Creating a revolution in the travel industry by integration of API with sabre and other tickting search engines, have a</p>
                            </div>
                        </a>
                    </div>

                    <div class="col-lg-3 col-md-6 col-sm-12 mb-4">
                        <a href="#" class="card-link">
                            <div class="solution-card">
                                <div class="solution-icon">
                                    <svg viewBox="0 0 24 24">
                                        <circle cx="16" cy="15" r="6" />
                                        <path d="M16 12v3l2 2" />
                                        <path d="M19 15h2" />
                                        <path d="M13 15h2" />
                                        <path d="M16 18v2" />
                                        <path d="M16 12v-2" />
                                        <rect x="4" y="4" width="6" height="2" />
                                        <rect x="4" y="8" width="9" height="2" />
                                        <rect x="4" y="12" width="6" height="2" />
                                        <path d="M15 12c-2.8 0-5-2.2-5-5V3" />
                                    </svg>
                                </div>
                                <h3 class="solution-title">EXCHANGE</h3>
                                <p class="solution-description">Our unique Application exchange business, covering all complaince requirements of UK and International market,</p>
                            </div>
                        </a>
                    </div>

                    <div class="col-lg-3 col-md-6 col-sm-12 mb-4">
                        <a href="#" class="card-link">
                            <div class="solution-card">
                                <div class="solution-icon">
                                    <svg viewBox="0 0 24 24">
                                        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                                        <line x1="12" y1="10" x2="16" y2="10" />
                                        <line x1="12" y1="14" x2="16" y2="14" />
                                        <path d="M9 10l-2 2 2 2" />
                                        <path d="M18 18l4 4" />
                                        <path d="M20 18h2v2" />
                                    </svg>
                                </div>
                                <h3 class="solution-title">JOB MANAGEMENT</h3>
                                <p class="solution-description">We provide you a best online solution to sell your products directly to your customers with a branded look and unique id</p>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SolutionCards
