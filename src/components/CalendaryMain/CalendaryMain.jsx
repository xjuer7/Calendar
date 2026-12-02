import { useEffect, useState } from "react";
import timeOperation from '../../shared/utils/timeOptions'
import CalendaryTwice from '../../components/Calendary/CalendaryTwice'
import { useDispatch, useSelector } from "react-redux";
import { changeSelectedDay, setEditingClose, setEditingOpen, setOpenRecord } from "../../store/calendarySlice";



function CalendaryMain ({existingDates, setActiveMonths}) {
  const time = timeOperation()
  const dispatch = useDispatch();

  const defaultDate  = useSelector(
    state => state.calendary.selectedDay
  )
  const records = useSelector(
    state => state.calendary.records
  )

  const infoSelectedDate = records.find(
    item => item.date === defaultDate
  )


  const formattedSelectedDate = new Date(
    `${defaultDate}T00:00:00`
  ).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long'
  });

  const workPeriods = infoSelectedDate?.periods ?? [];


  return (
    <div className="calendary_elems">
            <div className="calendares">
              <CalendaryTwice
                selectedDates={[defaultDate]}
                existingDateKeys={existingDates.map(it => it.date)}
                onDatesChange={(date) => dispatch(changeSelectedDay(date))}
                setMonths={setActiveMonths}
              />
            </div>
            <div className="show-info">
              <span className='selected_day'>
                {formattedSelectedDate}
                </span>
              <span className='status_day'>Подтверждено</span>
              <div className='intervals'>
                <span className='intervals_title'>Рабочие интервалы</span>
                <ul>
                {workPeriods.length > 0 ? (
                  time.formatObjDate(infoSelectedDate).periods.map((t, index) => (
                    <li key={t.id ?? index}>
                      <span>{t.startStr} – {t.endStr}</span>
                      <span>{t.duration}</span>
                    </li>
                  ))
                ) : (
                  <li>
                    <span>Нет данных</span>
                  </li>
                )}
                {infoSelectedDate?.totalHours && (
                    <li key={`total-${Date.now()}`}>
                      <span>Итого часов</span>
                      <span>{time.toHoursAndMinString(infoSelectedDate.totalHours)}</span>
                    </li>
                  )}
              </ul>
              </div>
              <div className='comments'>
                <span className='comments_title'>Комментарий</span>
                <span className='comments_text'>{infoSelectedDate?.comment.length ? `${infoSelectedDate.comment}` : "Нет данных"}</span>
              </div>
              <button className='comments_btn' onClick={() => {
                dispatch(setOpenRecord())
                infoSelectedDate ? dispatch(setEditingOpen()) : dispatch(setEditingClose())
              }}>
                <span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.9696 3.33618L6.93825 9.36664C6.33764 9.96716 4.55476 10.2453 4.15646 9.84705C3.75816 9.44881 4.03001 7.66621 4.63062 7.06569L10.6684 1.02889C10.8172 0.866476 10.9975 0.735916 11.1983 0.64508C11.399 0.554243 11.6161 0.505001 11.8365 0.500361C12.0567 0.495727 12.2757 0.535766 12.4801 0.618075C12.6845 0.700385 12.8701 0.82327 13.0257 0.979279C13.1813 1.13529 13.3037 1.3212 13.3855 1.52579C13.4672 1.73039 13.5067 1.94942 13.5015 2.16969C13.4962 2.38995 13.4463 2.60689 13.355 2.80737C13.2636 3.00785 13.1325 3.18775 12.9696 3.33618Z" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
<path d="M6.34991 1.7998H3.09996C2.4104 1.7998 1.74914 2.07372 1.26155 2.56131C0.773964 3.0489 0.5 3.71021 0.5 4.39976V10.8997C0.5 11.5892 0.773964 12.2505 1.26155 12.7381C1.74914 13.2257 2.4104 13.4996 3.09996 13.4996H10.2498C11.6863 13.4996 12.1998 12.3296 12.1998 10.8997V7.64971" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
</svg>
</span>{infoSelectedDate ? `Редактировать запись`:`Создать запись`}</button>
            </div>
          </div>
  )
}

export default CalendaryMain