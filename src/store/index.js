import {configureStore} from '@reduxjs/toolkit';
import calendaryReducer from './calendarySlice';
import timeOperation from '../shared/utils/timeOptions';

const loadState = () => {
  try {
    const saved = localStorage.getItem('dates');
    return saved ? {
      ...JSON.parse(saved),
      selectedDay: JSON.parse(saved).selectedDay || timeOperation().formatDate(new Date())
    }
  : {
      records: [],
      isEditing: false,
      editindDayId: null,
      selectedDay: timeOperation().formatDate(new Date())
    }; ;
  } catch (error) {
    console.error('Ошибка загрузки данных')
    return {records: []}
  }
}

export const store = configureStore({
  reducer: {
    calendary: calendaryReducer
  },
  preloadedState: {
    calendary: loadState()
  }
});

// Сохраняем изменения Redux в localStorage
store.subscribe(() => {
  localStorage.setItem(
    'dates',
    JSON.stringify(store.getState().calendary)
  );
});