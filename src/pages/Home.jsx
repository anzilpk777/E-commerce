import React, { useContext } from 'react'
import { useState, useEffect } from 'react'
import Category from '../assets/image/Category.png'
// import Jeans from '../assets/images/Jeans.png'
import Star from '../assets/image/Star.png'
import Bag from '../assets/image/Bag.png'
// import Heart from '../assets/icons/Heart.svg'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProductContext from '../context/ProductContext'
// import { ReactComponent as HeartIcon } from '../assets/icons/Heart.svg'
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const Home = () => {

    let { products, onCartAdd, openCart, openWishlist, onWishlistAdd, activeColor, changeColor } = useContext(ProductContext)



    return (
        <>
            <ToastContainer autoClose={2000} />

            <div className="home-container">
                <div className="categories">
                    <h1 className='category-title'>Our Top Categories</h1>
                    <div className="select-category">
                        <label htmlFor="" className='sorted-category-text'>Sorted By:</label>
                        <button className='sorted-category-btn'>All Category <img src={Category} alt="" className='sorted-category-icon' /></button>
                    </div>

                </div>


                <div className="products">
                    {products.map((product) => (
                        <div className="cards" key={product.id}>
                            <img src={product.image} alt="" className='product-img' />
                            <div
                                className='wishList-icon'
                                onClick={() => {
                                    changeColor(product.id)
                                    onWishlistAdd(product.id)
                                    openWishlist()
                                }}
                            >
                                {activeColor.includes(product.id)
                                    ? <FaHeart className='active' />
                                    : <FaRegHeart />
                                }
                            </div>

                            <h1 className='product-title'>{product.title.split(" ").splice(0, 2).join(" ") + "..."}</h1>
                            <p className='product-description'>{product.description.split(" ").splice(0, 5).join(" ") + "..."}</p>
                            <div className="price-rating">

                                <h3 className='product-price'>{product.price}$</h3>
                                <div className="rating-images">
                                    <img src={Star} alt="" className='rating-star-img' />
                                    <img src={Star} alt="" className='rating-star-img' />
                                    <img src={Star} alt="" className='rating-star-img' />
                                    <img src={Star} alt="" className='rating-star-img' />
                                    <img src={Star} alt="" className='rating-star-img' />
                                </div>

                            </div>


                            <button className='add-to-cart-btn' onClick={() => {
                                onCartAdd(product.id, product.title)
                                openCart()
                                // notify(product.title)
                            }}><img src={Bag} alt="" className='add-to-cart-icon' />Add To Cart</button>

                        </div>
                    ))}
                </div >

            </div>


        </>
    )
}

export default Home