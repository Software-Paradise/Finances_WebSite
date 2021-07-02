import React from 'react'
import Logo from '../assets/logo.png'
import ModalContacto from './ModalContacto.component'
import useModal from '../hook/useModal'

function NavBar() {
  const { modalIsOpen, openModal, closeModal } = useModal()
  return (
    <div>
      <section className="container__navbar" id="principio">
        <section className="content__img--logo  ">
          <img src={Logo} alt="Logo de Aly Finances" />
        </section>
        <nav className="Navbar__content animate__animated animate__bounceInDown">
          <ul>
            <li>
              <a href="#about">Acerca de</a>
            </li>
            <li>
              <a href="#features">Producto</a>
            </li>
            <li>
              <button onClick={openModal} className="Contacto__modal">
                Contacto
              </button>
              {modalIsOpen && <ModalContacto closeModal={closeModal} />}
            </li>
          </ul>
        </nav>
      </section>
    </div>
  )
}
export default React.memo(NavBar)
