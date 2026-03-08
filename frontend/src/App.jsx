import React from 'react'
import Navbar from './components/Navbar.jsx'
import { Route,Routes } from 'react-router-dom'
import ViewMovie from './components/ViewMovie.jsx'
import Register from './components/Register.jsx'
import Login from './components/Login.jsx'
import PrivateRoutes from './components/PrivateRoutes.jsx'

const App = () => {
  return (
    <>
    <div>
     <Navbar/>
     <Routes>
        <Route path='/' element={<ViewMovie/>}></Route>
         <Route path='/login' element={<Login/>}></Route>
          <Route element={<PrivateRoutes/>}>
         <Route path='/register' element={<Register/>}></Route>
        </Route>
        {/* <Route path='/logout' element={<Loginout/>}></Route>  */}
     </Routes>
    </div>
    </>
  )
}

export default App