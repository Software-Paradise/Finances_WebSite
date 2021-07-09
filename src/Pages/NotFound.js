import React from 'react'
import { Link } from 'react-router-dom'
import Error from '../assets/error.svg'
import Logo from '../assets/logo.webp'
import { FaHome } from 'react-icons/fa'

function NotFound() {
  return (
    <div>
      <div className="content__error">
        <nav className="nav__error">
          <div className="content__logo">
            <img src={Logo} alt="Logo de finances" />
          </div>
        </nav>
        <h1 className="title__error">Esta página no está disponible.</h1>
        <p className="decription__error">
          Es posible que el enlace que seleccionaste esté roto o que se haya
          eliminado la página.
          <Link className="home" to="/" title="ir a home">
            <FaHome className="icon__home" />
          </Link>
          <Link className="home__text" to="/">
            Ir a home
          </Link>
        </p>
        <img src={Error} alt="404" />
      </div>
    </div>
  )
}
export default React.memo(NotFound)
