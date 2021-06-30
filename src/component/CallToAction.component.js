import React from 'react'
import ModalContacto from './ModalContacto.component'
import useModal from '../hook/useModal'
import '../styles/CallToAction.scss'

function CallToAction() {
  const { modalIsOpen, openModal, closeModal } = useModal()
  return (
    <div>
      <div className="content__action">
        <h1 className="title__action">
          ¿Estás Listo Para Administrar Tu Negocio?
        </h1>
        <button onClick={openModal} className="button__action">
          Registrate ya!!!
        </button>
        {modalIsOpen && <ModalContacto closeModal={closeModal} />}
      </div>
    </div>
  )
}
export default CallToAction
