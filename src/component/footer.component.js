import React from 'react'
import { MdLocationOn } from 'react-icons/md'
import { FaTwitter } from 'react-icons/fa'
import { FaFacebook } from 'react-icons/fa'
import { IoLogoWhatsapp } from 'react-icons/io5'
import { FaInstagram } from 'react-icons/fa'
import Flecha from '../assets/arrow-up.306b62a9.svg'

function Footer() {
  return (
    <div className="container__footer">
      <div className="content__footer">
        <aside className="aside__content">
          <article className="article">
            <MdLocationOn className="icon__ubicacion" />
            <h2 className="title__ubicaction">Ubicacion</h2>
            <MdLocationOn className="icon" />
            <p className="text">
              Frente el club terraza edificio Discover Empresa Aly System
            </p>
            <MdLocationOn className="icon" />
            <p className="text">
              Edificio Torrez, Paseo Colón. Piso No.9, Oficina No.909. San José,
              Costa Rica
            </p>
          </article>
          <article className="article1">
            <a className="text" href="/">
              Mas acerca de Finances
            </a>

            <a className="text" href="/">
              Otros Productos
            </a>

            <a className="text" href="/">
              Terminos y Condiciones
            </a>
          </article>
          <section className="redes__footer">
            <h2 className="title__redes">Redes</h2>
            <a
              href="https://twitter.com/AlySystem_1?s=09"
              rel="noreferrer"
              target="_blank"
            >
              <FaTwitter className="icons__redes1 Twitter" />
            </a>
            <a
              href="https://www.facebook.com/AlySystemTechnology"
              rel="noreferrer"
              target="_blank"
            >
              <FaFacebook className="icons__redes1 Facebook" />
            </a>

            <a
              href="https://www.instagram.com/alysystem_1/"
              rel="noreferrer"
              target="_blank"
            >
              <FaInstagram className="icons__redes1 Instagram" />
            </a>
            <a
              className="soporte"
              href="https://api.whatsapp.com/send/?phone=%2B50660727720&text&app_absent=0"
              rel="noreferrer"
              target="_blank"
            >
              <IoLogoWhatsapp className="icons__redes1 Whatsapp" />
              Contactar a soporte
            </a>
          </section>
        </aside>
        <footer className="content__footer-Description">
          <div className="content__text">
            <p className="text">Copyright © 2021 Aly System</p>
          </div>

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
export default React.memo(Footer)
