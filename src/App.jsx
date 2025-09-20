import React from 'react'
import { Route, Routes } from 'react-router-dom'
import DiabetesPrediction from './page/DiabetesPrediction'
import Home from './page/Home'
import HeartDiseasePrediction from './page/HeartDiseasePrediction'
import NotFound from './page/NotFound'
import PredictionResult from './page/PredictionResult'

const App = () => {
  return (
    <div className=''>
      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/DiabetesPrediction' element={<DiabetesPrediction/>}/>
      <Route path='/HeartDiseasePrediction' element={<HeartDiseasePrediction/>}/>
      <Route path='/result' element={<PredictionResult/>}/>
      <Route path='*' element={<NotFound/>}/>
     </Routes>
    </div>
  )
}

export default App