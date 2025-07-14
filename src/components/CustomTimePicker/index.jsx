import React from 'react'

const NumericTimePicker = ({ hours, minutes, onTimeChange }) => {
  const handleHoursChange = (value) => {
    const newHours = Math.min(Math.max(parseInt(value) || 0, 0), 11)
    onTimeChange(newHours, minutes)
  }

  const handleMinutesChange = (value) => {
    const newMinutes = Math.min(Math.max(parseInt(value) || 0, 0), 59)
    onTimeChange(hours, newMinutes)
  }

  const incrementHours = () => {
    onTimeChange((hours + 1) % 12, minutes)
  }

  const decrementHours = () => {
    onTimeChange((hours - 1 + 12) % 12, minutes)
  }

  const incrementMinutes = () => {
    const newMinutes = (minutes + 1) % 60
    const newHours = newMinutes === 0 ? (hours + 1) % 12 : hours
    onTimeChange(newHours, newMinutes)
  }

  const decrementMinutes = () => {
    const newMinutes = (minutes - 1 + 60) % 60
    const newHours = minutes === 0 ? (hours - 1 + 12) % 12 : hours
    onTimeChange(newHours, newMinutes)
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: ' 30px',
      padding: '10px',
      flexDirection: 'row',
      flexWrap: 'nowrap',
      alignContent: 'center',
      justifyContent: 'center'
    }}
    >
      <div style={{ textAlign: 'center' }}>
        <p>Hours</p>
        <div>
          <button onClick={decrementHours}>-</button>
          <input
            type='number'
            value={hours}
            onChange={(e) => handleHoursChange(e.target.value)}
            style={{ width: '50px', textAlign: 'center' }}
          />
          <button onClick={incrementHours}>+</button>
        </div>
      </div>

      <span style={{ fontSize: '24px' }}>:</span>

      <div style={{ textAlign: 'center' }}>
        <p>Minutes</p>
        <div>
          <button onClick={decrementMinutes}>-</button>
          <input
            type='number'
            value={minutes}
            onChange={(e) => handleMinutesChange(e.target.value)}
            style={{ width: '50px', textAlign: 'center' }}
          />
          <button onClick={incrementMinutes}>+</button>
        </div>
      </div>
    </div>
  )
}

export default NumericTimePicker
