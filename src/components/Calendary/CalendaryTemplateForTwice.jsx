
import timeOperation from "../../shared/utils/timeOptions";
import CalendarBase from "./CalendarBase";

function CalendaryTemplateForTwice ({
  currentDate,
  selectedDates=[],
  onDateClick,
  slideDir,
  existingDateKeys
}){

  const time = timeOperation();
  const { monthYearString } = time.getMonthAndYear(currentDate)


  return (
    <div className={`month`}>
      <span className="monthYear">{monthYearString}</span>

      <CalendarBase 
        slideDir={slideDir}
        date={currentDate}
        selectedDates={selectedDates}
        fn={onDateClick}
        existingDateKeys={existingDateKeys}
        />
    </div>
  );

}

export default CalendaryTemplateForTwice;