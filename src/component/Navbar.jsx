import React, { useContext } from 'react'
import Search from '../assets/icon/Search.svg'
import Shopping from '../assets/icon/Shopping Bag.svg'
import Notification from '../assets/icon/Notification.svg'
import Heart from '../assets/icon/Heart.svg'
import User from '../assets/icon/User.svg'
import Close from '../assets/image/close.png'
import { useState } from 'react'
import ProductContext from '../context/ProductContext'


const Navbar = () => {

    let { openCart, openWishlist } = useContext(ProductContext)

    let [open, setOpen] = useState(false)
    let [active, setActive] = useState(false)

    return (
        <>
            <header>
                <div className="header-container">
                    <nav className="navbar">
                        <div className="left-nav">
                            <h1 className='main-heading'>kiddy</h1>
                            <p className='second-heading'>DRESSES</p>
                        </div>
                        <div className="right-nav">

                            <div className={`hamburger-menu ${active ? "active " : ""}`} onClick={() => setActive(!active)}>
                                <span className="line line-1"></span>
                                <span className="line line-2"></span>
                                <span className="line line-3"></span>
                            </div>

                            <div className={`mobile-menu ${active ? "show" : ""}`}>


                                <div className={`search-box ${open ? "open" : ""}`}>
                                    {open &&
                                        <img src={Close} alt="" className='close-icon' onClick={() => setOpen(false)} />
                                    }
                                    <input type="text" placeholder='Search' className='input-group' />
                                    <img src={Search} alt="" className='search-icon' onClick={() => setOpen(true)} />

                                </div>

                                <div className="icons">
                                    <div className="menu-items">
                                        <img src={Shopping} alt="" className='icon' onClick={openCart} />
                                        <span className='items'>Shopping Cart</span>
                                    </div>
                                    <div className="menu-items">
                                        <img src={Notification} alt="" className='icon' />
                                        <span className='items'>Notifications</span>

                                    </div>
                                    <div className="menu-items">
                                        <img src={Heart} alt="" className='icon' onClick={openWishlist} />
                                        <span className='items'>Wishlist</span>

                                    </div>
                                    <div className="menu-items">
                                        <img src={User} alt="" className='icon' />
                                        <span className='items'>Profile</span>

                                    </div>
                                </div>
                            </div>








                        </div>
                    </nav>
                </div>
            </header>

        </>
    )
}

export default Navbar