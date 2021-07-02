import React from 'react'
import { Link } from 'react-router-dom'
import Error from '../assets/error.svg'
import { FaHome } from 'react-icons/fa'

function NotFound() {
  return (
    <div>
      <div className="content__error">
        <nav className="nav__error">
          <Link className="home" to="/" title="ir a home">
            <FaHome className="icon__home" />
          </Link>
        </nav>
        <img src={Error} alt="404" />
      </div>
    </div>
  )
}
export default React.memo(NotFound)
