import React, { useContext } from 'react'
import CloseBtn from '../assets/image/closeBtn.png'
import QuantityInc from '../assets/image/qtyInc.png'
import QuantityDec from '../assets/image/qtydec.png'
import CloseBtn1 from '../assets/image/Vector (2).png'
import ProductContext from '../context/ProductContext'


const Cart = () => {

    let { cart, quantityDec, onCartAdd, closeCartItem, closeCart,isCartOpen } = useContext(ProductContext)




    return (
        <>  {isCartOpen && (
            <div className="overlay-cart" onClick={closeCart}></div>
        )}
            <div className={`cart-container ${isCartOpen ? "show" : ""}`}>
                <div className="cart-heading">
                    <h1 className='cart-title'>Cart</h1>
                    <button onClick={closeCart}><img src={CloseBtn} alt="" className='cart-close-btn' /></button>
                </div>
                <div className="cart-products">
                    {cart.map((item) => (
                        <div className="cart-item" key={item.id}>
                            <img src={item.image} alt="" className='cart-products-img' />
                            <div className="cart-products-details">
                                <div className="cart-items-close" onClick={() => closeCartItem(item.id, item.title)}><img src={CloseBtn1} alt="" className='cart-items-close-btn' /></div>
                                <div className="products-title-description">
                                    <h1 className='cart-product-title'>{item.title.split(" ").splice(0, 8).join(" ") + ("...")}</h1>
                                    <p className='cart-product-description'>{item.description.split(" ").splice(0, 20).join(" ") + ("...")}</p>
                                </div>
                                <div className="products-price-quantity">
                                    <h1 className='cart-product-price'>Rs ${item.price}</h1>
                                    <div className="products-quantity">
                                        <button className='cart-product-dec-quantity' onClick={() => quantityDec(item.id)}><img src={QuantityDec} alt="" className='cart-close-btn' /></button>
                                        <button className='cart-product-count'>{item.quantity}</button>
                                        <button className='cart-product-inc-quantity' onClick={() => { onCartAdd(item.id) }}><img src={QuantityInc} alt="" className='cart-close-btn' /></button>
                                    </div>

                                </div>

                            </div>

                        </div>
                    ))}


                </div>
                <div className="cart-promocode">
                    <input type="text" placeholder='Enter Your Promocode' className='promocode-input' />
                    <button className='promocode-apply-btn'>Apply</button>
                </div>
                <div className="cart-products-totals">
                    <div className="preTotals">
                        <div className="preTotal">
                            <h3 className='total-text'>Sub Total</h3>
                            <p className='total-amount'>$5512</p>
                        </div>
                        <div className="preTotal">
                            <h3 className='total-text'>Discount</h3>
                            <p className='total-amount'>$56</p>
                        </div>
                        <div className="preTotal">
                            <h3 className='total-text'>Tax</h3>
                            <p className='total-amount'>$0.00</p>
                        </div>
                    </div>
                    <div className="allTotals">
                        <div className="totals">
                            <h3 className='total-text'>Total</h3>
                            <p className='total-amount'>$5624</p>
                        </div>
                    </div>


                    <button className='check-out-btn'>Check Out</button>
                </div>

            </div>
        </>
    )
}

export default Cart