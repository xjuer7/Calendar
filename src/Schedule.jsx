

import { useState } from 'react';
import NewScheduleDay from './components/Calendary/NewScheduleDay'
import timeOperation from './shared/utils/timeOptions';


function Schedule() {
    const [scheduleDays, setScheduleDays] = useState([]);
    const [isAddingDay, setIsAddingDay] = useState(false);
    const timeEdit = timeOperation();
    
    const formatDate = (date) => {
    if (!date) return '';

    const [year, month, day] = date.split('-').map(Number);

    return new Date(year, month - 1, day)
        .toLocaleDateString('ru-RU');
};

    const handleSaveDay = (days) => {
    // Проверяем, есть ли уже добавленные даты
    const existingDates = new Set(
        scheduleDays.map(item => item.date)
    );

    // Проверяем новые даты на совпадения
    const hasDuplicates = days.some(day =>
        existingDates.has(day.date)
    );

    if (hasDuplicates) {
        alert('Одна или несколько выбранных дат уже добавлены');
        return;
    }

    setScheduleDays(prev => [...prev, ...days]);
    setIsAddingDay(false);
};


    return (
        <div className="schedule">
            {scheduleDays.map(day => (
                <div key={day.id} className="saved_day">
                    <h3>{formatDate(day.date)}</h3>

                    {day.periods.map(period => (
                        <div key={period.id}>
                            {timeEdit.toHoursAndMin(period.start)} — {timeEdit.toHoursAndMin(period.end)}
                        </div>
                    ))}
                    <span>{day.comment}</span>
                </div>
            ))}

            {isAddingDay ? (
                <NewScheduleDay
                    onSave={handleSaveDay}
                    onCancel={() => setIsAddingDay(false)}
                />
            ) : (
                <button
                    type="button"
                    onClick={() => setIsAddingDay(true)}
                >
                    + Добавить день
                </button>
            )}

        </div>
    );
}

export default Schedule;