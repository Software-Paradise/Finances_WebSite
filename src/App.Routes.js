import React, { Suspense, lazy } from 'react'
import { Switch, Route } from 'react-router-dom'
import { HOME } from '../src/Config/paths'
import PageLoader from './component/PageLoader.component'
import NotFound from './Pages/NotFound'

const Home = lazy(() => import('./Pages/Home'))

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route exact path={HOME} component={Home}></Route>
        <Route path="/" component={NotFound} />
      </Switch>
    </Suspense>
  )
}
