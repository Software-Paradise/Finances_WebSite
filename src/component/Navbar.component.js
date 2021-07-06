import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/logo.png'
import ModalContacto from './ModalContacto.component'
import useModal from '../hook/useModal'
import { BiMenu } from 'react-icons/bi'

function NavBar() {
  const { modalIsOpen, openModal, closeModal } = useModal()
  return (
    <div>
      <section className="container__navbar" id="Home">
        <section className="content__img--logo  ">
          <img src={Logo} alt="Logo de Aly Finances" />
        </section>
        <nav role="navigation" className="Navbar__content">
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
      </section>
    </div>
  )
}
export default React.memo(NavBar)
