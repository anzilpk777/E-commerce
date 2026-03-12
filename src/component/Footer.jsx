import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
const Footer = () => {
    return (
        <>
            <div className="footer-container">
                <div className="main-footer">
                    <div className="footer-part-1">
                        <div className="company-name">

                            <h1 className='main-heading'>kiddy</h1>
                            <p className='second-heading'>DRESSES</p>
                        </div>
                        <div className="about-company">
                            <p><FaPhone /> 1234567890</p>
                            <p><FaMapMarkerAlt /> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Unde?</p>
                        </div>

                        <div className="social-media">
                            <FaFacebook className='facebook' />
                            <FaInstagram className='facebook' />
                            <FaTwitter className='facebook' />
                            <FaLinkedin className='facebook' />
                        </div>
                    </div>





                    <div className="footer-part-2">
                        <div className="browse">

                            <h1>Browse</h1>
                        </div>
                        <h3>Home</h3>
                        <h3>About Us</h3>
                        <h3>Services</h3>
                        <h3>Contacts</h3>
                    </div>
                    <div className="footer-part-3">
                        <div className="service">

                            <h1>Service</h1>
                        </div>
                        <h4>Service</h4>
                        <h4>Service</h4>
                        <h4>Service</h4>
                        <h4>Service</h4>
                    </div>
                
                </div>
                <div className="copy-rights-footer">
                    <h6>Copyright 2025, All rights reserved.</h6>
                </div>
            </div>
        </>
    )
}

export default Footer