import React from 'react'
import closeBtn from '../assets/image/closeBtn.png'
import Jean from '../assets/image/Jeans.png'
import CloseBtn1 from '../assets/image/Vector (2).png'
import { useContext } from 'react'
import ProductContext from '../context/ProductContext'


const Wishlist = () => {

    let { wishlist,isWishlistOpen, closeWishlist,closeWishlistItem } = useContext(ProductContext)

    return (
        <>  {isWishlistOpen &&
            <div className="overlay-wishlist" onClick={closeWishlist}></div>
        }
            <div className={`wishlist-container ${isWishlistOpen ? "open" : ""}`}>
                <div className="wishlist-heading">
                    <h1 className='wishlist-title'>Wishlist</h1>
                    <button onClick={closeWishlist}><img src={closeBtn} alt="" className='wishlist-close-btn' /></button>
                </div>
                <div className="wishlist-products">
                    {wishlist.map((item) => (
                        <div className="wishlist-item">
                            <img src={item.image} alt="" className='wishlist-item-img' />
                            <div className="wishlist-item-details">
                                <button onClick={()=>closeWishlistItem(item.id)}><img src={CloseBtn1} alt="" className='wishlist-item-close-btn' /></button>
                                <div className="title-and-description">
                                    <h2 className='wishlist-item-title'>{item.title.split(" ").splice(0,3).join(" ")+"..."}</h2>
                                    <p className='wishlist-item-description'>{item.description.split(" ").splice(0,15).join(" ")+"..."}</p>
                                </div>
                                <div className="wishlist-price">
                                    <h5 className='wishlist-item-price'>${item.price}</h5>
                                </div>
                            </div>
                        </div>
                    ))}



                </div>
            </div>
        </>
    )
}

export default Wishlist