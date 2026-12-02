import { MONTHS_SHORT } from "../ui/constants";


function timeOperation() {
    function generateTimeOption (start, end, step = 30) {
      const option = []

      for(let min = start; min <= end; min += step) {
        option.push({
          value: min,
          label: `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`
        })
      }

      return option
  }

  function formatDate (date) {
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');

          return `${year}-${month}-${day}`;
  };

  function toHoursAndMin (num) {
    const hours = Math.floor(num / 60);
    const mins = num % 60
    return `${hours}:${String(mins).padStart(2, '0')}`
  }

  function toHoursAndMinString (num) {
    const hours = Math.floor(num / 60);
    const mins = num % 60
    return  mins > 0 ? `${hours} ч ${String(mins).padStart(2, '0')} мин` : `${hours} ч`;
  }

  function getMonthAndYear (currentDate) {
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    const firstDay = new Date(currentYear, currentMonth, 1)
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
  
    const totalDays = lastDay.getDate();
    const emptyCells = (firstDay.getDay() + 6) % 7;
    const days = [];
  
    for(let i = 1; i <= totalDays; i++) {
      const date = new Date(currentYear, currentMonth, i);
      days.push({day: i, date})
    }
  
    const monthYearString = `${MONTHS_SHORT[currentMonth]} ${currentYear}`;
  
    return {
      monthYearString,
      days,
      emptyCells
    }
  }

  function formatObjDate (obj) {
    const [year, month, day] = obj.date.split('-');
    const monthName = new Date(+year, +(month - 1), +day).toLocaleDateString('ru-RU', {day: 'numeric', month: 'long'});

    const periods = obj.periods.map(it => {
      const startStr = toHoursAndMin(it.start);
      const endStr = toHoursAndMin(it.end);
      const duration = toHoursAndMinString(it.end - it.start);

      return {
        ...it, 
        startStr,
        endStr,
        duration
      }

    })

    return {...obj, dateStr: monthName, periods}
  }

  function addTotalHours(obj) {
    //obj.periods = [ {id: start: num, end: num}, {}]
    const totalHours = obj.periods.reduce((acc, val) => acc + (val.end - val.start), 0)
    

    return {
      ...obj,
      totalHours
    }
  }

  return {
    generateTimeOption,
    formatDate,
    toHoursAndMin,
    getMonthAndYear,
    formatObjDate,
    addTotalHours,
    toHoursAndMinString
  };
}
export default timeOperation;