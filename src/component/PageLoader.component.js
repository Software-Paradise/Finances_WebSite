import React from 'react'
import Loader from '../component/Loader.component'

function PageLoader() {
  return (
    <div className="PageLoading">
      <Loader />
    </div>
  )
}
export default React.memo(PageLoader)
