import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/logo.webp'
import ModalContacto from './ModalContacto.component'
import useModal from '../hook/useModal'
import { BiMenu } from 'react-icons/bi'
import 'animate.css'

function NavBar() {
  const { modalIsOpen, openModal, closeModal } = useModal()

  return (
    <div>
      <nav role="navigation" id="Home">
        <input type="checkbox" id="check" />
        <label for="check" className="checkbtn">
          <BiMenu />
        </label>
        <section className="content__img--logo animate__animated animate__backInLeft ">
          <img src={Logo} alt="Logo de Aly Finances" />
        </section>
        <ul className="animate__animated animate__bounceInDown">
          <li>
            <a className="color__finances" href="#about">
              Aly Finances
            </a>
          </li>
          <li>
            <a href="#features">Producto</a>
          </li>
          <li>
            <a href="#modulos"> Modulos</a>
          </li>
          <li>
            <Link onClick={openModal} className="Contacto__modal">
              Contáctenos
            </Link>
            {modalIsOpen && <ModalContacto closeModal={closeModal} />}
          </li>
        </ul>
      </nav>

      {/* <section className="container__navbar " id="Home">
        <section className="content__img--logo animate__animated animate__backInLeft ">
          <img src={Logo} alt="Logo de Aly Finances" />
        </section>
        <nav
          role="navigation"
          className="Navbar__content animate__animated animate__bounceInDown"
        >
          <input type="checkbox" id="check" />
          <label for="check" className="checkbtn">
            <BiMenu />
          </label>
          <ul>
            <li>
              <a className="text__finances" rel="noreferrer" href="#about">
                Aly Finances
              </a>
            </li>
            <li>
              <a href="#features" rel="noreferrer">
                Producto
              </a>
            </li>
            <li>
              <a href="#modulos" rel="noreferrer">
                Modulos
              </a>
            </li>
            <li>
              <Link onClick={openModal} className="Contacto__modal">
                Contáctenos
              </Link>
              {modalIsOpen && <ModalContacto closeModal={closeModal} />}
            </li>
          </ul>
        </nav>
      </section> */}
    </div>
  )
}
export default React.memo(NavBar)
