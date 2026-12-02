import { useEffect, useReducer, useState } from "react"
import TimeBlockInCalendary from "../../shared/ui/TimeBlockInCalendary"
import CalendaryOnes from "./CalendaryOnes";
import './NewScheduleDay.scss';
import { useDispatch, useSelector } from "react-redux";
import { setEditingClose, setEditingOpen } from "../../store/calendarySlice";


function NewScheduleDay({ onSave, onCancel }) {
  const dispatch = useDispatch();

  const defaultDay = useSelector(state => state.calendary.selectedDay)
  const {records, isEditing } = useSelector(state => state.calendary)



  const [selectedDate, setSelectedDate] = useState(() => defaultDay ? [defaultDay] : []);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [selectedDates, setSelectedDates] = useState( () => defaultDay ? [defaultDay] : []);
  const [comment, setComment] = useState('');
  const [periods, setPeriods] = useState([
            {
                id: Date.now(),
                start: '',
                end: ''
            }
        ])

  //записи для сохранения
  const [pendingSchedule, setPendingSchedule] = useState([]);
  //записи уже есть в records
  const [conflictDates, setConflictDates] = useState([]);
  //номер даты по которой задаем вопрос
  const [currentConflictIndex, setCurrentConflictIndex] = useState(0);
  //даты апрувнутые на замену
  const [approvedDates, setApprovedDates] = useState([]);
  //показываем ли окно подтверждения
  const [showConfirm, setShowConfirm] = useState(false);

  
  const handleOpenCalendar = () => {
    setSelectedDates([...selectedDate]); 
    setIsCalendarOpen(true)
  }

  const handleConfirmDate = (dates) => {
    if(!dates.length) return;

    setSelectedDate(dates);
    setSelectedDates(dates);
    setIsCalendarOpen(false)

    if(dates.length > 1) {
      dispatch(setEditingClose())
    }
  }

  const formatDate = (dates) => {
    if (!dates.length) return 'Выбрать дату';

    const formattedDates = dates.map(date => {
        const [year, month, day] = date.split('-').map(Number);

        return new Date(year, month - 1, day)
            .toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'short'
            });
    });

    return (
        <>
            Дата:
            <span className="schedule_day__calendary--day">
                {formattedDates.join(', ')}
            </span>
        </>
    );
};

    // Добавляем новый период
  const handleAddPeriod = () => {
    const lastPeriod = periods[periods.length - 1];
    if (!lastPeriod.end) {
        alert('Сначала укажите время окончания предыдущего периода')
        return 
    }


      setPeriods(prev => [
          ...prev,
          {
              id: Date.now(),
              start: "",
              end: ''
          }
      ]);
  };

  // Изменяем время конкретного периода
  const handlePeriodChange = (id, field, value) => {
     setPeriods(prev => {
    const updated = prev.map(period =>
      period.id === id
        ? { ...period, [field]: value }
        : period
    );

    // Если изменили время окончания периода
    if (field === 'end') {
      const changedIndex = updated.findIndex(
        period => period.id === id
      );

      // Проверяем все последующие периоды
      for (let i = changedIndex + 1; i < updated.length; i++) {
        const previousEnd = updated[i - 1].end;
        const currentStart = updated[i].start;

        if (
          previousEnd !== '' &&
          currentStart !== '' &&
          +currentStart <= +previousEnd
        ) {
          updated[i] = {
            ...updated[i],
            start: '',
            end: ''
          };
        }
      }
    }

    return updated;
  });


  };

  // Удаляем период
  const handleRemovePeriod = (id) => {
      setPeriods(prev => prev.filter(period => period.id !== id));
  };

  const formatOneDate = (date) => {
    const [year, month, day] = date.split('-').map(Number);

    return new Date(year, month - 1, day)
        .toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
};

  // Сохраняем рабочий день
const handleSave = () => {
    if (selectedDate.length === 0) {
        alert('Выберите даты');
        return;
    }


    const validPeriods = periods.filter(
        period => period.start !== '' && period.end !== ''
    );

    if (!validPeriods.length) {
        alert('Добавьте хотя бы один рабочий период');
        return;
    }

     const formattedPeriods = validPeriods.map(period => ({
        ...period,
        start: Number(period.start),
        end: Number(period.end)
    }));

    //если режим редактирования и дата одна
    if(isEditing && selectedDate.length === 1) {
      const existingRecord = records.find(item => item.date === defaultDay)

      if(!existingRecord) {
        alert('Запись для редактирования не найдена');
          return;
      }

      const updatedRecord = {
        id: existingRecord.id,
        date: selectedDate[0],
        periods: formattedPeriods,
        comment
      }

      onSave([updatedRecord]);
      return

      //данные не попадают
    }

     // Массовое заполнение: формируем запись для каждой даты

    console.log(selectedDate, 'selected 1')
    //зачем set
    const schedule = [...new Set(selectedDate)].map((date, index) => {
        const existingRecord = records.find(
            record => record.date === date
        );

        return {
            id: existingRecord?.id ?? `${date}-${Date.now()}`,
            date,
            periods: formattedPeriods,
            comment
        };
    });

    console.log(schedule, 'schedule 1 для новой записи ')

    // Находим все даты, для которых записи уже существуют
    const conflicts = schedule
        .filter(item => records.some(record => record.date === item.date))
        .map(item => item.date);

    console.log(conflicts, 'conflicts 1')
    //выводить и времена вместе с датой

    // Если совпадений нет — сразу сохраняем
    if (conflicts.length === 0) {
        onSave(schedule);
        return;
    }

    // Если есть совпадения — запускаем подтверждения
    setPendingSchedule(schedule);
    setConflictDates(conflicts);
    setCurrentConflictIndex(0);
    setApprovedDates([]);
    setShowConfirm(true);
};

const handleConflictAnswer = (replace) => {
    const currentDate = conflictDates[currentConflictIndex];

    console.log(currentDate, "currentDate")

    const updatedApprovedDates = replace
        ? [...approvedDates, currentDate]
        : approvedDates;

    // Если остались даты для проверки — переходим к следующей
    if (currentConflictIndex < conflictDates.length - 1) {
        setApprovedDates(updatedApprovedDates);
        setCurrentConflictIndex(prev => prev + 1);
        return;
    }

    console.log(updatedApprovedDates, 'updatedApprovedDates')

    // Все вопросы заданы — формируем итоговый массив
    const scheduleToSave = pendingSchedule.filter(item => {
        const isConflict = conflictDates.includes(item.date);

        return !isConflict || updatedApprovedDates.includes(item.date);
    });

    if (scheduleToSave.length > 0) {
        onSave(scheduleToSave);
    }

    console.log(scheduleToSave, 'scheduleToSave')
    //данные не передаются для замены в LS

    // Сбрасываем состояние подтверждений
    setPendingSchedule([]);
    setConflictDates([]);
    setApprovedDates([]);
    setCurrentConflictIndex(0);
    setShowConfirm(false);
};

//в режиме выбора дат с заноса времени - сразу не подтягиваются данные в кнопку - проверить почему, потому что в консоли массив selectedDate появляется

useEffect(() => {
  if(!isEditing) return ;

  const hasRecord = records.find(item => item.date === defaultDay)
  if(!hasRecord) return;

  setPeriods(hasRecord.periods.length ? hasRecord.periods : [{
      id: Date.now(),
      start: '',
      end: ''
    }])

    setComment(hasRecord.comment ?? '')
}, [defaultDay, isEditing])

// useEffect(() => {
//   console.log(selectedDate, 'date', selectedDates, 'dates')

// }, [selectedDate, selectedDates])

  return (
    <div className="schedule_day">
      <div className="schedule_day__date">
        <div className="schedule_day__calendary">
          <button type="button" className="schedule_day__date-btn" onClick={handleOpenCalendar}>
          <span className="schedule_day__btn-icon"><svg xmlns="http://www.w3.org/2000/svg" width="15px" height="15px" viewBox="0 0 24 24" fill="none">
<path d="M3 10H21M7 3V5M17 3V5M6.2 21H17.8C18.9201 21 19.4802 21 19.908 20.782C20.2843 20.5903 20.5903 20.2843 20.782 19.908C21 19.4802 21 18.9201 21 17.8V8.2C21 7.07989 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg></span>
{formatDate(selectedDate)}</button>

        {isCalendarOpen && (
          <CalendaryOnes 
              onClick={handleConfirmDate}
              selectedDates={selectedDates}
              onDatesChange={setSelectedDates}
            />
        )}</div>

         <ul className="period_list">
        {periods.map((p, i) => (
          <li className="time_wrapper" key={p.id}>
            <TimeBlockInCalendary 
            startTime={p.start}
            endTime={p.end}
            onStartChange={(value) => handlePeriodChange(p.id, 'start', value)}
            onEndChange={(value) => handlePeriodChange(p.id, 'end', value)}
            minStartTime={i > 0 ? periods[i - 1].end : ''}/>

            {periods.length > 1 && (
              <button type="button" className="period__btn-delete" onClick={() => handleRemovePeriod(p.id)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 -0.5 25 25" fill="none">
<path d="M6.96967 16.4697C6.67678 16.7626 6.67678 17.2374 6.96967 17.5303C7.26256 17.8232 7.73744 17.8232 8.03033 17.5303L6.96967 16.4697ZM13.0303 12.5303C13.3232 12.2374 13.3232 11.7626 13.0303 11.4697C12.7374 11.1768 12.2626 11.1768 11.9697 11.4697L13.0303 12.5303ZM11.9697 11.4697C11.6768 11.7626 11.6768 12.2374 11.9697 12.5303C12.2626 12.8232 12.7374 12.8232 13.0303 12.5303L11.9697 11.4697ZM18.0303 7.53033C18.3232 7.23744 18.3232 6.76256 18.0303 6.46967C17.7374 6.17678 17.2626 6.17678 16.9697 6.46967L18.0303 7.53033ZM13.0303 11.4697C12.7374 11.1768 12.2626 11.1768 11.9697 11.4697C11.6768 11.7626 11.6768 12.2374 11.9697 12.5303L13.0303 11.4697ZM16.9697 17.5303C17.2626 17.8232 17.7374 17.8232 18.0303 17.5303C18.3232 17.2374 18.3232 16.7626 18.0303 16.4697L16.9697 17.5303ZM11.9697 12.5303C12.2626 12.8232 12.7374 12.8232 13.0303 12.5303C13.3232 12.2374 13.3232 11.7626 13.0303 11.4697L11.9697 12.5303ZM8.03033 6.46967C7.73744 6.17678 7.26256 6.17678 6.96967 6.46967C6.67678 6.76256 6.67678 7.23744 6.96967 7.53033L8.03033 6.46967ZM8.03033 17.5303L13.0303 12.5303L11.9697 11.4697L6.96967 16.4697L8.03033 17.5303ZM13.0303 12.5303L18.0303 7.53033L16.9697 6.46967L11.9697 11.4697L13.0303 12.5303ZM11.9697 12.5303L16.9697 17.5303L18.0303 16.4697L13.0303 11.4697L11.9697 12.5303ZM13.0303 11.4697L8.03033 6.46967L6.96967 7.53033L11.9697 12.5303L13.0303 11.4697Z" fill="#000000"/>
                </svg>
              </button>
            )}
          </li>
        ))}
      </ul>
      </div>
           <button
                type="button"
                className="add_period"
                onClick={handleAddPeriod}
            >
                +
            </button>
            <div className="schedule_day__comments">
                <span className="schedule_day__heading">Комментарии</span>
                <textarea 
                className="schedule_day__textarea" 
                value={comment} 
                onChange={(e) => setComment(e.target.value)}
                placeholder="Если есть, что дополнить"
                rows={3}/>
            </div>
            <div className="schedule_day__actions">
                <button type="button" onClick={handleSave}>
                    Сохранить день
                </button>

                <button type="button" onClick={onCancel}>
                    Отмена
                </button>
            </div>
    {showConfirm && (
    <div className="confirm-overlay">
        <div className="confirm-modal">
            <h3>Запись уже существует</h3>

            <p>
                На дату {formatOneDate(
                    conflictDates[currentConflictIndex]
                )} уже внесено рабочее время.
            </p>

            <p>Заменить существующую запись?</p>

            <div className="confirm-modal__actions">
                <button
                    type="button"
                    onClick={() => handleConflictAnswer(true)}
                >
                    Заменить
                </button>

                <button
                    type="button"
                    onClick={() => handleConflictAnswer(false)}
                >
                    Оставить прежнюю
                </button>
            </div>

            <span>
                Проверка {currentConflictIndex + 1} из {conflictDates.length}
            </span>
        </div>
    </div>
)}
    
    </div>
  )

}

export default NewScheduleDay