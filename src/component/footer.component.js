import React from 'react'
import { MdLocationOn } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { FaTwitter } from 'react-icons/fa'
import { FaFacebook } from 'react-icons/fa'
import { IoLogoWhatsapp } from 'react-icons/io5'
import MasDeFinances from '../component/ModalMasDeFinances.component'
import { FaInstagram } from 'react-icons/fa'
// import Flecha from '../assets/arrow-up.306b62a9.webp'
import { IoIosArrowUp } from 'react-icons/io'
import useModal from '../hook/useModal'

function Footer() {
  const { modalIsOpen, openModal, closeModal } = useModal()
  return (
    <div className="container__footer">
      <div className="content__footer">
        <aside className="aside__content">
          <article className="article">
            <h2 className="title__ubicaction">Ubicación</h2>
            <MdLocationOn className="icon" />
            <p className="text__ubicaton">
              Frente el club terraza <br /> edificio Discover Empresa Aly System
            </p>
            <MdLocationOn className="icon" />
            <p className="text__ubicaton">
              Edificio Torrez, Paseo Colón.
              <br /> Piso No.9, Oficina No.909. San José, Costa Rica
            </p>
          </article>
          <article className="article1">
            <Link onClick={openModal} className="text">
              Mas acerca de Finances
            </Link>
            {modalIsOpen && <MasDeFinances closeModal={closeModal} />}

            <Link className="text" to="/">
              Otros Productos
            </Link>

            <Link to="/" className="text">
              Terminos y Condiciones
            </Link>
          </article>
          <section className="redes__footer">
            <h2 className="title__redes">Redes</h2>
            <div className="redes">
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
            </div>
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

          <a href="#Home">
            <IoIosArrowUp className="boton-arriba" />
          </a>
        </footer>
      </div>
    </div>
  )
}
export default React.memo(Footer)
