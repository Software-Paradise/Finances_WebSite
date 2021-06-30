import React from 'react'
import Multiplataforma from '../assets/multiplataforma.png'
import ModalContacto from './ModalContacto.component'
import useModal from '../hook/useModal'
import '../styles/Hero.scss'

function Hero() {
  const { modalIsOpen, openModal, closeModal } = useModal()
  return (
    <div className="content__hero">
      <section className="content__info animate__animated animate__bounceInLeft">
        <h1 className="title__header">
          <span className="color">ALY</span> FINANCES
        </h1>
        <h3 className="title__secondary">
          Plataforma Financiera
          <br /> Confiable
        </h3>
        <p className="content__text">
          Nuestro Proposito es ser un producto financiero que <br />
          maneje todas las contabilidades de las empresas del
          <br /> mundo
        </p>
        <button className="btn__hero" onClick={openModal}>
          Contáctanos
        </button>
        {modalIsOpen && <ModalContacto closeModal={closeModal} />}
      </section>
      <section className="img__header animate__animated animate__lightSpeedInLeft">
        <img
          src={Multiplataforma}
          alt="imagen del producto en mobile y desktop"
        />
      </section>
    </div>
  )
}
export default Hero
