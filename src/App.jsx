
import './App.css'
import Header from './component/Header'
import SignUp from './component/SignUp'
import Profile from './component/Profile'
import {Routes,Route} from 'react-router-dom'


function App() {
  

  return (
    <div className='app-container' >
      <Header/>
        <Routes>
          <Route path='/' element={<SignUp/>}/>
          <Route path='/profile' element={<Profile/>}/>
        </Routes>
     
    </div>
  )
}

export default App
