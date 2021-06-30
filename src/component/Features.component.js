import React from 'react'
import Carrousel from '../component/carrousel.component'
import '../styles/Features.scss'

function Feature() {
  return (
    <div className="container__feature" id="features">
      <section className="content__feature">
        <h2 className="title__feature">Beneficios y Caracteristicas</h2>
        <ul className="content__list">
          <li>Gestion optimizada del negocio</li>
          <li>Acceso a la informacion en el dispositivo web y mobile</li>
          <li>
            Ahorro de tiempo y dinero en calculo y busqueda de informacion{' '}
          </li>
          <li>Respaldo en la nube de tus operaciones</li>
          <li>Sistematizacion de procesos complejos</li>
        </ul>
        <a href="/">Leer mas..</a>
      </section>
      <Carrousel />
    </div>
  )
}
export default Feature
