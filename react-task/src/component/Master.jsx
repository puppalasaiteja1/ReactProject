import React from 'react'
import {Route,Routes} from "react-router-dom"
import Home from './Home'
import Edit from './Edit'
import Create from './create'


const Master = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/edit/:userid' element={<Edit/>}></Route>
        <Route path='/create' element={<Create/>}></Route>
      </Routes>
    </div>
  )
}

export default Master