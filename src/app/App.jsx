import './App.css';
import { useEffect, useState } from 'react';
import Schedule from '../Schedule';
import MainPage from '../pages/MainPage/MainPage';


function App() {
  const [schedule, setScedule] = useState([])


  return (

    <MainPage/>
    // <div className='schedule'>
    //   <Schedule />
    // </div>
  )
  
}

export default App;


//учет рабочего времени - загрузка часов
//
