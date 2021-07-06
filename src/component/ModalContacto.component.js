import React from 'react'
import Modal from './Modal.component'
import { MdClose as CloseIcon } from 'react-icons/md'
import Logo from '../assets/logo.png'

function ModalContacto({ closeModal }) {
  return (
    <Modal closeModal={closeModal}>
      <div className="container__modal-contact">
        <div className="modal__close--icon">
          <CloseIcon onClick={closeModal} size={32} />
        </div>
        <div className="content__img-logo">
          <img src={Logo} alt="Logo finances" />
        </div>
        <hr className="content__line" />
        <form className="form__container">
          <label className="form__label">Nombre</label>
          <input
            type="text"
            placeholder="Ingrese su nombre completo"
            name="nombre"
            className="form__input"
          />
          <br />
          <label className="form__label">Apellidos</label>
          <input
            type="text"
            placeholder="Ingrese sus apellidos"
            name="apellidos"
            className="form__input"
          />
          <br />
          <label className="form__label">Correo</label>
          <input
            type="email"
            placeholder="Ingrese su correo electronico"
            name="correo"
            className="form__input"
          />
          <button type="button" className="button">
            Enviar
          </button>
        </form>
      </div>
    </Modal>
  )
}
export default React.memo(ModalContacto)
