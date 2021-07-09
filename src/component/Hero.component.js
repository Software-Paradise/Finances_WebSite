import React from 'react'
import Multiplataforma from '../assets/multiplataforma.png'
import ModalContacto from './ModalContacto.component'
import useModal from '../hook/useModal'
import 'animate.css'

function Hero() {
  const { modalIsOpen, openModal, closeModal } = useModal()
  return (
    <div>
      <header className="content__hero">
        <section className="content__info animate__animated animate__backInLeft">
          <div className="title__header wrapper">
            <h1 className="typing-effect">
              <span className="color">ALY</span> FINANCES
            </h1>
          </div>
          <h2 className="title__secondary">
            Plataforma Financiera
            <br /> Confiable
          </h2>
          <p className="content__descripcion">
            Nuestro Proposito es ser un producto financiero que <br />
            maneje todas las contabilidades de las empresas del
            <br /> mundo
          </p>
          <button type="button" className="btn__hero" onClick={openModal}>
            Contáctanos
          </button>
          {modalIsOpen && <ModalContacto closeModal={closeModal} />}
        </section>
        <section className="img__header animate__animated animate__fadeInTopRight">
          <img
            src={Multiplataforma}
            alt="imagen del producto en mobile y desktop"
          />
        </section>
      </header>
    </div>
  )
}
export default React.memo(Hero)
