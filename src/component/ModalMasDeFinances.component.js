import React from 'react'
import { MdClose as CloseIcon } from 'react-icons/md'
import Modal from './Modal.component'
import Logo from '../assets/logo.webp'

function ModalFinances({ closeModal }) {
  return (
    <Modal closeModal={closeModal}>
      <div className="modal__close--icon">
        <CloseIcon onClick={closeModal} size={32} />
      </div>
      <h3 className="more__finances--modal">Mas de Finances</h3>
      <div className="container__modal--finances">
        <div className="content__image--modal">
          <img src={Logo} alt="Logo" />
        </div>
        <h4 className="title__secondary--modal">
          Que diferencia a Aly-Finances del resto de software contables:
        </h4>
        <h4 className="title">
          * Base de datos encriptada con algoritmo único.
        </h4>
        <p className="description__modal--finances">
          El encriptado de Aly-Finances fue creado por nuestros desarrolladores,
          permitiendo que su algoritmo sea original de Aly-System, este cuenta
          con una llave única que varía de compañía en compañía, siendo que los
          únicos con el acceso a ver la información sean únicamente las
          compañías dueñas de su información.
        </p>
        <h4 className="title">
          * Actualizaciones y futuras funciones Incluidas.
        </h4>
        <p className="description__modal--finances">
          Por estar alojado en la nube y al ser parte del ecosistema de
          Aly-System, Aly-Finances siempre tendrá un equipo de desarrolladores
          dedicado a sus actualizaciones, incorporando especificaciones, mejoras
          en rendimiento, mantenimiento y actualización de sus tecnologías para
          que Aly-Finances este siempre a la par con los cambios venideros.
        </p>
        <h4 className="title">
          * Compatibilidad y conectividad con el resto de sistemas comerciales.
        </h4>
        <p className="description__modal--finances">
          Por el hecho de tener tecnología que permite el consumo de Api,
          Aly-Finances puede registrar de forma automática los servicios en
          otros sistemas comerciales siendo que, si estos son internos de su
          compañía y esta cuenta con un equipo de IT en ella, puede crear el
          servicio para conectar Aly-Finances con su sistema, o a su vez, el
          equipo de desarrolladores de Aly-System les puede proveer de un
          desarrollo para la conexión de su sistema con el de Aly-Finances.
        </p>
        <h4 className="title">
          * Integrado con un sistema de inteligencia artificial
        </h4>
        <p className="description__modal--finances">
          Integración con el sistema de inteligencia artificial “Aly”, que te
          ayudara a tomar decisiones por medio de análisis estadísticos y
          tendencias en los movimientos de tus cuentas esta inteligencia ira
          creciendo guardando las decisiones tomadas y dándolas como posibles
          caminos a tomar en el rumbo de crecimiento de tu negocio.
        </p>
      </div>
    </Modal>
  )
}
export default React.memo(ModalFinances)
