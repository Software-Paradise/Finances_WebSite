import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Producto from '../assets/producto.webp'
import Producto1 from '../assets/producto1.webp'
import Producto2 from '../assets/producto2.webp'
import Producto3 from '../assets/producto3.webp'

function Carrousel() {
  let settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    autoplay: true,
    speed: 500,
    autoplaySpeed: 4000,
    slidesToScroll: 1,
  }
  return (
    <div className="content__carrousel">
      <Slider {...settings}>
        <img src={Producto} alt="Producto" />
        <img src={Producto1} alt="Producto1" />
        <img src={Producto2} alt="Producto2" />
        <img src={Producto3} alt="Producto3" />
      </Slider>
    </div>
  )
}
export default React.memo(Carrousel)
