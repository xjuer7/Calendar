import {  useEffect, useState } from 'react'

import './MainPage.scss'
import NewScheduleDay from '../../components/Calendary/NewScheduleDay'
import TimeInfo from '../../components/TimeInfo/TimeInfo'
import CalendaryMain from '../../components/CalendaryMain/CalendaryMain';
import { useDispatch, useSelector } from 'react-redux';
import { setOpenRecord, saveRecords } from '../../store/calendarySlice';



function MainPage() {
  const [activeMonths, setActiveMonths] = useState([])
  // const [isEditDay, setIsEditDay] = useState(false);

  const dispatch = useDispatch()

  const { records, isOpenRecord } = useSelector(state => state.calendary)

  const handleSaveDay = (days) => {

    //массив на вход приходит!

    console.log(days, 'handleSaveDay, Mainpage')

    dispatch(saveRecords(days))
    dispatch(setOpenRecord());
};



  return (
    <div className="page">
      <div className='page__content'>
        <aside className="aside">
          <img className="aside_logo" src='/icons/header-icon/logo_timo.png' alt='logo timo' />
           <form>
              <label><input type="radio" name="mode" value='main' checked/>Главная</label>
              <label><input type="radio" name="mode" value='history'/>История данных</label>
              <label><input type="radio" name="mode" value='support'/>Поддержка</label>
            </form>
      </aside>
      <div className='right_block'>
        <header className="header">
        <div className="header_welcome">
          <h2 className="header_welcome--heading">Добрый день, Ирина!</h2>
          <span className="header_welcome--descr">Здесь ведется ваш учет рабочего времени</span>
        </div>
        <nav className="header_nav">
          <ul>
            <li>
              <button type="button" className="header-nav__btn" aria-label='Открыть учет времени'><svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 11.5H28M1 11.5V8.8C1 7.11983 1 6.27976 1.32698 5.63803C1.61459 5.07353 2.07354 4.61459 2.63803 4.32698C3.27976 4 4.11985 4 5.8 4H7M1 11.5V23.2C1 24.8801 1 25.7203 1.32698 26.362C1.61459 26.9265 2.07354 27.3854 2.63803 27.673C3.27976 28 4.11983 28 5.8 28H23.2C24.8801 28 25.7203 28 26.362 27.673C26.9265 27.3854 27.3854 26.9265 27.673 26.362C28 25.7203 28 24.8801 28 23.2V11.5M28 11.5V8.8C28 7.11983 28 6.27976 27.673 5.63803C27.3854 5.07353 26.9265 4.61459 26.362 4.32698C25.7203 4 24.8801 4 23.2 4H22M7 1V4M7 4H22M22 1V4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
</svg>
</button>
            </li>
            <li>
              <button type="button" className="header-nav__btn" aria-label='Открыть уведомления'><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M25.7595 20.3856V14.6739C25.7595 9.64676 22.2942 5.4143 17.627 4.23832C17.8227 3.84533 17.9334 3.40289 17.9334 2.93484C17.9334 1.31654 16.6169 0 14.9986 0C13.3804 0 12.0638 1.31654 12.0638 2.93479C12.0638 3.40283 12.1745 3.84527 12.3702 4.23826C7.70299 5.41424 4.23775 9.64676 4.23775 14.6739V20.3856C3.0991 20.7894 2.28125 21.8768 2.28125 23.1521C2.28125 24.7703 3.59779 26.0869 5.21603 26.0869H10.2058C10.6602 28.3169 12.6365 30 14.9986 30C17.3608 30 19.337 28.3169 19.7915 26.0869H24.7812C26.3995 26.0869 27.716 24.7704 27.716 23.1521C27.716 21.8769 26.8981 20.7895 25.7595 20.3856ZM14.9986 1.9565C15.538 1.9565 15.9769 2.39537 15.9769 2.93479C15.9769 3.4742 15.538 3.91307 14.9986 3.91307C14.4592 3.91307 14.0203 3.4742 14.0203 2.93479C14.0203 2.39537 14.4592 1.9565 14.9986 1.9565ZM14.9986 28.0435C13.7233 28.0435 12.6359 27.2191 12.2321 26.0804H17.7652C17.3613 27.2191 16.274 28.0435 14.9986 28.0435ZM24.7812 24.1304H5.21603C4.67662 24.1304 4.23775 23.6916 4.23775 23.1521C4.23775 22.6127 4.67662 22.1739 5.21603 22.1739H7.1726C7.71283 22.1739 8.15088 21.7359 8.15088 21.1956C8.15088 20.6553 7.71289 20.2173 7.1726 20.2173H6.19426V14.6738C6.19426 9.81908 10.1439 5.86945 14.9986 5.86945C19.8533 5.86945 23.803 9.81908 23.803 14.6738V20.2173H22.8239C22.2836 20.2173 21.8456 20.6553 21.8456 21.1956C21.8456 21.7359 22.2836 22.1739 22.8239 22.1739H24.7812C25.3207 22.1739 25.7595 22.6127 25.7595 23.1521C25.7595 23.6916 25.3206 24.1304 24.7812 24.1304Z" fill="black"/>
<path d="M14.9963 7.82617C11.2204 7.82617 8.14844 10.8981 8.14844 14.674C8.14844 15.2143 8.58643 15.6523 9.12672 15.6523C9.66701 15.6523 10.105 15.2143 10.105 14.674C10.105 11.977 12.2992 9.78273 14.9963 9.78273C15.5365 9.78273 15.9746 9.34475 15.9746 8.80445C15.9746 8.26416 15.5365 7.82617 14.9963 7.82617Z" fill="black"/>
</svg>
</button>
            </li>
            <li><a href="#" className="header-nav__btn" aria-label='Личный кабинет'><svg width="22" height="26" viewBox="0 0 22 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.74219 8.25607C2.74219 12.7969 6.45742 16.5121 10.9983 16.5121C15.5391 16.5121 19.2543 12.7969 19.2543 8.25607C19.2543 3.71523 15.5391 0 10.9983 0C6.45742 0 2.74219 3.71523 2.74219 8.25607ZM17.3117 8.25607C17.3117 11.7285 14.4707 14.5695 10.9983 14.5695C7.52585 14.5695 4.68479 11.7285 4.68479 8.25607C4.68479 4.78366 7.52585 1.9426 10.9983 1.9426C14.4707 1.9426 17.3117 4.78366 17.3117 8.25607Z" fill="black"/>
<path d="M1.38411 25.3517C3.95806 22.7778 7.35762 21.3694 11 21.3694C14.6424 21.3694 18.0419 22.7778 20.6159 25.3517L22 23.9676C19.0618 21.0537 15.1523 19.4268 11 19.4268C6.84768 19.4268 2.93819 21.0537 0 23.9676L1.38411 25.3517Z" fill="black"/>
</svg>
</a></li>
          </ul>
        </nav>
      </header>
     {!isOpenRecord && (
      <div className="content_schedule">
          <TimeInfo 
          activeMonths={activeMonths}/>
          <CalendaryMain 
          // handleOpenEdit={handleOpenEdit}
          existingDates={records}
          setActiveMonths={setActiveMonths}
          />

        </div>
     )}

     {isOpenRecord && (
      <NewScheduleDay 
      onSave={handleSaveDay}
      onCancel={() => dispatch(setOpenRecord())}
      />
     )}
      </div>
      </div>
    </div>
  )


}

export default MainPage