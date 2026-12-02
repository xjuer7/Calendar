import { useState, useEffect} from "react";
import timeOperation from "../../shared/utils/timeOptions";
import { WEEK, MONTHS_SHORT, TODAY } from "../../shared/ui/constants";
import CalendarBase from "./CalendarBase";
import './CalendaryOnes.scss';

function CalendaryOnes({
  onClick, 
  selectedDates, 
  onDatesChange,
}){
  const time = timeOperation();

  const [monthYear, setMonthYear] = useState('');
  const [dates, setDates] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [slideDir, setSlideDir] = useState('next');
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(currentDate.getFullYear());

  const {monthYearString, days} = time.getMonthAndYear(currentDate)

  useEffect(() => {
    setMonthYear(monthYearString);
    setDates(days);
  }, [currentDate]);


  function onPrevBtn() {
    setSlideDir('prev');
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
  }
  function onNextBtn() {
    setSlideDir('next')
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
  }

  const handleDateClick = (date) => {
    const dataKey = time.formatDate(date);

    onDatesChange(prev => {
      if(prev.includes(dataKey)) {
        return prev.filter(it => it !== dataKey);
      }

      return [...prev, dataKey].sort();
    })
  }

  return (
     <div className={`calendary`}>
         <div className='header'>
          <button className='btn_click' onClick={onPrevBtn}>‹</button>
          <div className='monthYear_wrap'>
             <button className='monthYear' onClick={()=> {
              setPickerYear(currentDate.getFullYear());
              setIsPickerOpen(!isPickerOpen);
              setSlideDir(!isPickerOpen ? 'down' : 'up');
            }}>{monthYear}<span className={`btn_click-down ${isPickerOpen ? 'up': ''}`}>›</span></button>
          </div>
          <button className='btn_click' onClick={onNextBtn}>›</button>
        </div>
        {isPickerOpen && (
    <div className={`month-picker slide-${slideDir}`}>

        <div className='picker-year'>
            <button onClick={() => setPickerYear(y => y - 1)}>
                ‹
            </button>

            <span>{pickerYear}</span>

            <button onClick={() => setPickerYear(y => y + 1)}>
                ›
            </button>
        </div>

        <div className="picker-months">
            {MONTHS_SHORT.map((month, index) => (
                <button
                    key={index}
                    className={
                        currentDate.getMonth() === index &&
                        currentDate.getFullYear() === pickerYear
                            ? 'active'
                            : ''
                    }
                    onClick={() => {
                        setCurrentDate(
                            new Date(pickerYear, index, 1)
                        );
                        setIsPickerOpen(false);
                    }}
                >
                    {month}
                </button>
            ))}
        </div>

    </div>
)}
       {!isPickerOpen && ( 
        <CalendarBase 
          slideDir={slideDir}
          date={currentDate}
          selectedDates={selectedDates}
          fn={handleDateClick}
        />
       )}
        <div className="footer">
          <button 
          className="btn_confirm" 
          onClick={() => onClick(selectedDates)} 
          disabled={selectedDates.length === 0}>Подтвердить</button>
        </div>
      </div>
  );
}

export default CalendaryOnes;