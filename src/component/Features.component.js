import React from 'react'
import Carrousel from '../component/carrousel.component'

function Feature() {
  const $detailsList = document.querySelectorAll('details')
  $detailsList.forEach($details => {
    $details.querySelector('summary').addEventListener('click', expand)
  })
  function expand() {
    $detailsList.forEach($details => {
      $details.removeAttribute('open')
    })
  }

  return (
    <div>
      <div className="container__feature" id="features">
        <section className="content__feature">
          <h2 className="title__feature">Beneficios y Caracteristicas</h2>

          <details>
            <summary className="title__list">
              Gestion optimizada del negocio
            </summary>
            <ul>
              <li className="description__list">
                Aly-Finances no ha sido creado sólo para realizar cálculos o
                llevar un registro de los datos y transacciones de su empresa,
                sino que permite analizar la información que tiene guardada para
                la toma de decisiones de su empresa.
              </li>
            </ul>
          </details>
          <details>
            <summary className="title__list">
              Acceso a la informacion en el dispositivo web y mobile
            </summary>
            <ul>
              <li className="description__list">
                Basta con tener un navegador web desde tu ordenador o Smartphone
                para que puedas acceder a toda la información en segundos, en
                cualquier lugar y momento.
              </li>
            </ul>
          </details>
          <details>
            <summary className="title__list">
              Ahorro de tiempo y dinero en calculo y busqueda de informacion
            </summary>
            <ul>
              <li className="description__list">
                Tras implementar Aly-Finances puedes ahorrar horas de cálculos,
                búsqueda de información o cierre de cuentas. Además de gastar
                menos recursos, evitar posibles errores humanos.
              </li>
              <li className="description__list">
                El sistema está diseñado para el manejo contable de forma
                óptima, gracias a que Aly-Finances conecta directamente con
                otros sistemas que cuenten con una Api y envían el detalle del
                movimiento de cuentas para su inserción en su Base de datos
                encriptada
              </li>
            </ul>
          </details>
          <details>
            <summary className="title__list">
              Respaldo en la nube de tus operaciones
            </summary>
            <ul>
              <li className="description__list">
                Con Aly-Finances toda la información, datos y operaciones
                periódicas del presente año y de anteriores, se encuentran
                almacenada en la nube. Siendo esta un respaldo crucial de
                información por cualquier accidente o perdidas físicas que
                pudiese ocurrir.
              </li>
            </ul>
          </details>
          <details>
            <summary className="title__list">
              Sistematizacion de procesos complejos
            </summary>
            <ul>
              <li className="description__list">
                Conozca en el momento requerido o en un periodo de tiempo
                determinado, los datos y operaciones contables de su empresa,
                estados financieros, cuentas de clientes, de proveedores, etc.
              </li>
            </ul>
          </details>
        </section>
        <Carrousel />
      </div>
    </div>
  )
}
export default React.memo(Feature)
