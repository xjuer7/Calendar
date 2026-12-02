import CustomTimeSelect from '../../components/Calendary/CustomTimeSelect'
import timeOperation from '../utils/timeOptions';


function TimeBlockInCalendary({
    startTime,
    endTime,
    onStartChange,
    onEndChange,
    minStartTime = ''
}) {

  const time = timeOperation();

  const timeOptions = time.generateTimeOption(9 * 60, 23 * 60)
  const startOption = timeOptions.filter(t => t.value < 23 * 60 && (minStartTime === '' || t.value > +minStartTime))


  const endOption = timeOptions.filter(t => startTime !== '' && t.value > +startTime);

  const handleStartChange = (value) => {
    onStartChange(value);
    if(endTime !== '' && +endTime <= +value) onEndChange('')
  }

  return (
    <div className="timeEdit">
      <CustomTimeSelect 
        value={startTime} 
        onChange={handleStartChange}
        options={startOption}
        />

        <span>-</span>

       <CustomTimeSelect 
          value={endTime} 
          onChange={onEndChange}
          options={endOption}
          disabled={!startTime}
                 />
    </div>
  )

}

export default TimeBlockInCalendary