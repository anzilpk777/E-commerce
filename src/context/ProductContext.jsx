import React, { createContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const ProductContext = createContext()

export const ProductProvider = ({ children }) => {


  let [products, setProducts] = useState([])
  let [cart, setCart] = useState([])
  let [wishlist, setWishlist] = useState([])


  let [isCartOpen, setIsCartOpen] = useState(false)

  let openCart = () => setIsCartOpen(true)
  let closeCart = () => setIsCartOpen(false)



  let onCartAdd = (id, title) => {

    let p = products.find((product) => product.id === id)

    let exist = cart.find((item) => item.id === id)

    if (!exist) {

      setCart([...cart, { ...p, quantity: 1 }])

      toast.success(`Added "${title}" `)

    } else {

      setCart(cart.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item))

      toast.warning(`Already Added ${exist.title}`)
    }
  }




  let quantityDec = (id) => {

    let exist = cart.find((item) => item.id === id)

    if (exist.quantity === 1) {

      setCart(cart.filter((item) => item.id !== id))

      toast.error(`Remove ${exist.title}`)

    }
    else {

      setCart(cart.map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item))

    }
  }

  let closeCartItem = (id, title) => {

    setCart(cart.filter((item) => item.id !== id))
    toast.error(`Remove ${title}`)

  }


  let [isWishlistOpen, setIsWishlistOpen] = useState(false)

  let openWishlist = () => setIsWishlistOpen(true)
  let closeWishlist = () => setIsWishlistOpen(false)

  let onWishlistAdd = (id) => {

    setWishlist(prev => {

      let exist = prev.find((item) => item.id === id)

      if (exist) {

        toast.error("Remove from the Wishlist")
        return prev.filter((item) => item.id !== id)
 
      } else {

        let productId = products.find((item) => item.id === id)

        toast.success("Added to the Wishlist")
        return [...prev, productId]

      }
    })

  }

  
  let [activeColor, setActiveColor] = useState([])

  let closeWishlistItem = (id) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
    setActiveColor(prev => prev.filter(i => i !== id));  // remove heart color
    toast.error("Removed from wishlist");
  }
  


  let changeColor = (id) => {
      setActiveColor(previous =>
          previous.includes(id) ? previous.filter((i) => i !== id) : [...previous, id]
      )
  }



  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(json => setProducts(json))
  }, [])



  useEffect(() => {

    if (cart.length === 0) {
      closeCart()
    }
  }, [cart])


  useEffect(() => {

    if (wishlist.length === 0) {
      closeWishlist()
    }
  }, [wishlist])



  return <ProductContext.Provider value={{ products, cart, wishlist, isCartOpen, isWishlistOpen,activeColor, onCartAdd, quantityDec, closeCartItem, closeCart, openCart, openWishlist, closeWishlist, onWishlistAdd, closeWishlistItem ,changeColor}}>{children}</ProductContext.Provider>
}

export default ProductContext