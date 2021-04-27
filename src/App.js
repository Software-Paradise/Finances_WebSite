import { useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'

// import styles
import 'styles/index.scss'

// import routes
import AppRoutes from './App.routes'

// import components
import {} from 'components'

// import hooks
import { useLoader } from 'hooks'
import { AppAlerts } from 'utils'

export default function App() {
    // configuring app loader
    const [loader, enableLoader] = useLoader()
    // init AppAlerts config
    const { 1: enableAlerts } = AppAlerts(AppErrorAlert)

    // Initial config for app
    const initComponent = _ => {
        enableLoader()
        enableAlerts()
    }

    useEffect(_ => {
        initComponent()
    }, [])

    return (
        <main className='App'>
            <Router>
                <AppRoutes />
            </Router>

            {loader.render()}
        </main>
    )
}
