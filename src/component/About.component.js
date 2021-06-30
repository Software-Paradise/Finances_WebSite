import React from 'react'
import WebMovil from '../assets/mobile.png'
import Money from '../assets/moneyTime.png'
import TechnicalSupport from '../assets/soport.png'
import '../styles/About.scss'

function About() {
  return (
    <div className="container__about" id="about">
      <section className="content__about">
        <h2 className="title__about">
          ¿Que es <span className="color">Aly</span> Finances?
        </h2>
        <p className="description__about">
          Es un producto financiero con el fin de ser utilizado por todas las
          empresas del mundo,es una herramienta contable <br /> eficaz para
          pequeñas, medianas y grandes empresas.
        </p>
      </section>
      <div className="content__description--img ">
        <section>
          <img src={WebMovil} alt="multiplataforma" />
          <h3 className="title">MultiPlataforma</h3>
          <p className="description">
            Basta con tener un navegador web desde tu ordenador o Smartphone
            para que puedas acceder a toda la información en segundos, en
            cualquier lugar y momento.
          </p>
        </section>
        <section>
          <img src={Money} alt="ahorre dinero" />
          <h3 className="title">Ahorre Tiempo y Dinero</h3>
          <p className="description">
            Con finances puedes ahorrar tiempo en calculo y busqueda de
            informacion o cierre de cuenta directamente con otros sistemas,
            consume menos recursos y evita posibles errores humanos
          </p>
        </section>
        <section>
          <img src={TechnicalSupport} alt="soporte tecnico" />
          <h3 className="title">Soporte Tecnico</h3>
          <p className="description">
            Con la asistencia de servicio al cliente gratuita e ilimitada{' '}
          </p>
        </section>
      </div>
    </div>
  )
}
export default About
