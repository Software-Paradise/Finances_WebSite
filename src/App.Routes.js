import React, { Suspense, lazy } from 'react'
import { Switch, Route } from 'react-router-dom'
import { CONTACTO, HOME } from '../src/Config/paths'
import PageLoader from './component/PageLoader.component'
import NotFound from './Pages/NotFound'

const Home = lazy(() => import('./Pages/Home'))
const Contacto = lazy(() => import('./Pages/Contacto'))

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route exact path={HOME} component={Home}></Route>
        <Route exact path={CONTACTO} component={Contacto}></Route>
        <Route path="/" component={NotFound} />
      </Switch>
    </Suspense>
  )
}
