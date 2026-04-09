import React, { useState } from 'react';
import './Calendar.css';

const Calendar = () => {
  const [selectedRange, setSelectedRange] = useState({ start: null, end: null });

  const handleDateClick = (date) => {
    if (!selectedRange.start || (selectedRange.start && selectedRange.end)) {
      setSelectedRange({ start: date, end: null });
    } else {
      setSelectedRange({ ...selectedRange, end: date });
    }
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <h2>April 2026</h2>
      </div>
      <div className="calendar-grid">
        {/* Placeholder for calendar grid */}
        {[...Array(30)].map((_, index) => (
          <div
            key={index}
            className={`calendar-day ${
              selectedRange.start === index + 1
                ? 'start-date'
                : selectedRange.end === index + 1
                ? 'end-date'
                : ''
            }`}
            onClick={() => handleDateClick(index + 1)}
          >
            {index + 1}
          </div>
        ))}
      </div>
      <div className="notes-section">
        <textarea
          placeholder="Add your notes here..."
          rows="5"
          cols="30"
        ></textarea>
      </div>
    </div>
  );
};

export default Calendar;