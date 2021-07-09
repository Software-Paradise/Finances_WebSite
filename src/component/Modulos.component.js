import React from 'react'
import Clientes from '../assets/01_CLIENTES.svg'
import Contabilidad from '../assets/02_CONTABILIDAD.svg'
import CRM from '../assets/03_CRM.svg'
import Finanzas from '../assets/04_FINANZAS.svg'
import Gerencia from '../assets/10_GERENCIA.svg'
import Importaciones from '../assets/11_IMPORTACIONES.svg'
import Inventario from '../assets/05_INVENTARIO.svg'
import Nomina from '../assets/07_NÓMINA.svg'
import Presupuesto from '../assets/06_PRESUPUESTO.svg'
import Produccion from '../assets/08_PRODUCCIÓN.svg'
import Proveedores from '../assets/09_PROVEEDORES.svg'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

function Modulos() {
  let settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 2,
    cssEase: 'linear',
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          centerMode: false,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          centerMode: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          centerMode: true,
        },
      },
    ],
  }
  return (
    <div>
      <div className="content__modulos" id="modulos">
        <h1 className="title__modulos">Modulos</h1>

        <Slider {...settings}>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Clientes} alt="clientes" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Contabilidad} alt="Contabilidad" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={CRM} alt="CRM" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Finanzas} alt="Finanzas" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Gerencia} alt="Gerencia" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Importaciones} alt="Importaciones" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Inventario} alt="Inventario" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Nomina} alt="Nomina" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Presupuesto} alt="Presupuesto" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Produccion} alt="Produccion" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
          <div className="card-wrapper">
            <div className="card">
              <div className="card-image">
                <img src={Proveedores} alt="Proveedores" />
              </div>

              <div className="details">
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Nobis odit accusantium omnis amet autem reiciendis eum sequi
                </p>
              </div>
            </div>
          </div>
        </Slider>
      </div>
    </div>
  )
}
export default React.memo(Modulos)
