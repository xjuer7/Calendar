import {createSlice } from '@reduxjs/toolkit';
import timeOperation from '../shared/utils/timeOptions';


const initialState = {
  records: [],
  isEditing: false,
  isOpenRecord: false,
  selectedDay: timeOperation().formatDate(new Date()),
};
const calendarySlice = createSlice({
  name: 'calendary',
  initialState,
  reducers: {

    saveRecords(state, action) {
    action.payload.forEach(newRecord => {
        const index = state.records.findIndex(
            record => record.date === newRecord.date
        );

        const newRecordWithTotalTime = timeOperation().addTotalHours(newRecord)

        if (index !== -1) {
            state.records[index] = newRecordWithTotalTime;
        } else {
            state.records.push(newRecordWithTotalTime);
        }
    });


},
    

    deleteWordDay(state, action) {
      state.records = state.records.filter (it => it.id !== action.payload)
    },

    setEditingOpen(state) {
      state.isEditing = true;
    },

    setEditingClose(state) {
      state.isEditing = false;
    },

    changeSelectedDay(state, action) {
      state.selectedDay = action.payload
    },

    setOpenRecord(state) {
      state.isOpenRecord = !state.isOpenRecord
    },
}
})

export const { deleteWordDay, setEditingOpen, setEditingClose, changeSelectedDay, setOpenRecord, saveRecords } = calendarySlice.actions;
export default calendarySlice.reducer;