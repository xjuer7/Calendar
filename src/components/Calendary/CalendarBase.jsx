
import { WEEK,TODAY } from "../../shared/ui/constants";
import timeOperation from "../../shared/utils/timeOptions";


function CalendarBase ({
  slideDir,
  date,
  selectedDates,
  fn,
  existingDateKeys=[]
}) {

  const time = timeOperation();
  const {days, emptyCells} = time.getMonthAndYear(date);

  return (
     <div className="calendar_wrapper">

        <ul className="days">
            {WEEK.map((el, i) => (
                <li className="day" key={i}>
                    {el}
                </li>
            ))}
        </ul>

        <div className="calendar__content">
            <div
                className={`dates slide-${slideDir}`}
                key={`${date.getFullYear()}-${date.getMonth()}`}
            >

                {/* Пустые ячейки перед первым числом */}
                {Array.from({ length: emptyCells }).map((_, index) => (
                    <div
                        key={`empty-${index}`}
                        className="calendar_empty"
                    />
                ))}

                {/* Дни текущего месяца */}
                {days.map(item => {

                    const dateKey = time.formatDate(item.date);

                    const isToday =
                        item.date.getTime() === TODAY.getTime();

                    const isSelected =
                        selectedDates.includes(dateKey);

                    const hasRecord =
                        existingDateKeys.includes(dateKey);

                    return (
                        <button
                            type="button"
                            className={`date
                                ${isToday ? 'active' : ''}
                                ${isSelected ? 'select' : ''}
                                ${hasRecord ? 'has-record' : ''}
                            `}
                            key={dateKey}
                            onClick={() => fn(item.date)}
                        >
                            {item.day}
                        </button>
                    );
                })}

            </div>
        </div>
    </div>
  )
}


export default CalendarBase