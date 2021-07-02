import React from 'react'
import Logo from '../assets/logo.png'
import { FaHome } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { HOME } from '../Config/paths'

function Contacto() {
  return (
    <div>
      <div className="content__contact--page">
        <section className="home">
          <FaHome />
          <Link to={HOME}>home</Link>
        </section>

        <form className="content__form--group">
          <img src={Logo} alt="Logo" />
          <label className="form__label">Nombre</label>
          <br />
          <input
            type="text"
            className="form__input"
            placeholder="ingrese su nombre"
          />
          <br />
          <label className="form__label">Apellidos</label>
          <br />
          <input
            type="text"
            className="form__input"
            placeholder="ingrese sus apellidos"
          />
          <br />
          <label className="form__label">Correo Electronico</label>
          <br />
          <input
            type="email"
            className="form__input"
            placeholder="ingrese su correo"
          />
          <br />
          <label className="form__label">Pais</label>
          <br />
          <select className="form__input">
            <option>nicaragua</option>
            <option>nicaragua</option>
            <option>nicaragua</option>
            <option>nicaragua</option>
            <option>nicaragua</option>
          </select>
          <br />
          <label className="form__label">Numero Telefonico</label>
          <br />
          <input
            type="text"
            className="form__input"
            placeholder="ingrese su numero telefonico"
          />
          <button className="button">Enviar</button>
        </form>
      </div>
    </div>
  )
}
export default Contacto
