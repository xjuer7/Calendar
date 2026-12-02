import timeOperation from "../../shared/utils/timeOptions";
import CalendaryTemplateForTwice from "./CalendaryTemplateForTwice";
import { useEffect, useState } from "react";


function CalendaryTwice({
  selectedDates, 
  existingDateKeys,
  onDatesChange,
  setMonths
}){
  const time = timeOperation();
  const [slideDir, setSlideDir] = useState('next');

  const [currentDate, setCurrentDate] = useState(() => {
    const date = new Date();
    return new Date(date.getFullYear(), date.getMonth(), 1)
  });

  const nextMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)


  function onPrevBtn() {
    setSlideDir('prev');
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 2, 1))

  }
  function onNextBtn() {
    setSlideDir('next')
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 2, 1))
  }

  const handleDateClick = (date) => onDatesChange(time.formatDate(date))

  useEffect(() => {
    setMonths([currentDate.toLocaleString('ru-RU', {month: 'long'}), nextMonth.toLocaleString('ru-RU', {month: 'long'})])
  },[currentDate])



  return (
     <div className='calendary-twice'>
      <button className='btn_click' onClick={onPrevBtn}>‹</button>

      <div className="calendary-twice__months">
        <CalendaryTemplateForTwice 
          currentDate={currentDate}
          selectedDates={selectedDates}
          onDateClick={handleDateClick}
          slideDir={slideDir}
          existingDateKeys={existingDateKeys}
        />

        <CalendaryTemplateForTwice 
          currentDate={nextMonth}
          selectedDates={selectedDates}
          onDateClick={handleDateClick}
          slideDir={slideDir}
          existingDateKeys={existingDateKeys}
        />
      </div>

      <button className='btn_click' onClick={onNextBtn}>›</button>
      </div>
  );

}

export default CalendaryTwice;