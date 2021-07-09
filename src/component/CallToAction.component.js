import React from 'react'
import ModalContacto from './ModalContacto.component'
import useModal from '../hook/useModal'
import 'animate.css'

function CallToAction() {
  const { modalIsOpen, openModal, closeModal } = useModal()

  return (
    <div>
      <div className="content__action">
        <h1 className="title__action">
          ¿Estás listo para administrar tu negocio?
        </h1>
        <button
          type="button"
          onClick={openModal}
          className="button__action animate__animated animate__pulse animate__infinite	infinite"
        >
          Registrate ya!!!
        </button>
        {modalIsOpen && <ModalContacto closeModal={closeModal} />}
      </div>
    </div>
  )
}
export default React.memo(CallToAction)
