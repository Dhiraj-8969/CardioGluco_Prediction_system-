import { Route, Routes } from 'react-router-dom'
import DiabetesPrediction from './page/DiabetesPrediction'
import Home from './page/Home'
import HeartDiseasePrediction from './page/HeartDiseasePrediction'
import NotFound from './page/NotFound'
import PredictionResult from './page/PredictionResult'
import DoctorDashboard from './page/DoctorDashboard/DoctorDashboard'
import DoctorLogin from './page/DoctorLogin'
import AppProvider from './context/AppContext'

const App = () => {
  return (
    <div className=''>
      <AppProvider>
      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='*' element={<NotFound/>}/>
      <Route path='/DiabetesPrediction' element={<DiabetesPrediction/>}/>
      <Route path='/HeartDiseasePrediction' element={<HeartDiseasePrediction/>}/>
      <Route path='/result' element={<PredictionResult/>}/>
      <Route path='/DoctorDashboard' element={<DoctorDashboard/>}/>
      <Route path='/DoctorLogin' element={<DoctorLogin/>}/>
     </Routes>
     </AppProvider>
    </div>
  )
}

export default App