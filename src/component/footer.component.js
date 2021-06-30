import React from 'react'
import { MdLocationOn } from 'react-icons/md'
import { FaTwitter } from 'react-icons/fa'
import { FaFacebook } from 'react-icons/fa'
import { IoLogoWhatsapp } from 'react-icons/io5'
import { FaInstagram } from 'react-icons/fa'
import Flecha from '../assets/arrow-up.306b62a9.svg'
// import Ubicacion from '../assets/ubicacion.png'
import '../styles/footer.scss'

function Footer() {
  return (
    <div className="container__footer">
      <div className="content__footer">
        <aside className="aside__content">
          <article className="article">
            <MdLocationOn className="icons" />
            <p className="text">
              Frente el club terraza edificio
              <br /> Discover Empresa Aly System
            </p>
          </article>
          <article className="article1">
            <a href="/" className="text">
              2250-3020
            </a>
            <a className="text" href="/">
              www.alySystem.com
            </a>
            <a className="text" href="/">
              Mas acerca de Finances
            </a>
          </article>
          <article className="article2">
            <a className="text" href="/">
              Otros Productos
            </a>
            <a className="text" href="/">
              Soporte Tecnico
            </a>
            <a className="text" href="/">
              Terminos y Condiciones
            </a>
          </article>
        </aside>

        <footer className="content__footer-Description">
          <div className="redes__footer">
            <FaTwitter className="icons__redes1 Twitter" />
            <FaFacebook className="icons__redes1 Facebook" />
            <IoLogoWhatsapp className="icons__redes1 Whatsapp" />
            <FaInstagram className="icons__redes1 Instagram" />
          </div>
          <div className="content__text">
            <p className="text">Copyright © 2021 Aly System</p>
          </div>
          <div className="content__Finances">
            <p className="text__border">
              <span className="color">Aly</span> Finances
            </p>
            <p className="text__border2">Politica de Privacidad</p>
          </div>
          {/* <div className="content__img--ubication">
            <img
              className="img__ubication"
              src={Ubicacion}
              alt="ubicacion aly system"
            />
          </div> */}
          <a href="#principio">
            <img
              src={Flecha}
              class="boton-arriba"
              alt="arrow up"
              title="Ir al inicio"
            />
          </a>
        </footer>
      </div>
    </div>
  )
}
export default Footer
