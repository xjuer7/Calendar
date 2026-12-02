

function TimeInfo({activeMonths}) {


  return (
    <div className="time-info">
      <div className="time-info_wrap time-info__months">
        <span className="time-info__title">Ваше рабочее время</span>
        <form className="form__two-months">
          <label><input type="radio" name="month" value='янв' checked/>{activeMonths[0]}</label>
          <label><input type="radio" name="month" value='фев' />{activeMonths[1]}</label>
        </form>
      </div>
      <div className="time-info_wrap time-info__worked">
        <span className="time-info__heading">Отработано</span>
        <span className="time-info__nums">86ч</span>
      </div>
      <div className="time-info_wrap time-info__days">
        <span className="time-info__heading">Рабочих дней</span>
        <span className="time-info__nums">12</span>
      </div>
    </div>
  )

}

export default TimeInfo