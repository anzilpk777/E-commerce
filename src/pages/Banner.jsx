import React from 'react'
import BannerImg from '../assets/image/Bannner.png'
const Banner = () => {
  return (
    <>
      <div className="banner-container">
        <hr />
        <div className="banner-headings">
          <select  className='drop-down'>
            <option className="banner-titles">BABIES</option>
            <option className="banner-titles">T-shirts</option>
            <option className="banner-titles">Shirts</option>
            <option className="banner-titles">Pants</option>
            <option className="banner-titles">Trousers</option>
          </select>
          <select  className='drop-down'>
            <option className="banner-titles">BOYS</option>
            <option className="banner-titles">T-shirts</option>
            <option className="banner-titles">Shirts</option>
            <option className="banner-titles">Pants</option>
            <option className="banner-titles">Trousers</option>
          </select>
          <select className='drop-down'>
            <option className="banner-titles">GIRLS</option>
            <option className="banner-titles">T-shirts</option>
            <option className="banner-titles">Shirts</option>
            <option className="banner-titles">Pants</option>
            <option className="banner-titles">Trousers</option>
          </select>


        </div>
        <hr />
      </div>

      <div className="banner">
        <img src={BannerImg} alt="" className='banner-img' />
      </div>



    </>
  )
}

export default Banner