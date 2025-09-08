import React, { useState } from 'react';

const Booking = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [counselor, setCounselor] = useState('');

  const counselors = [
    { id: 1, name: 'Dr. Sarah Johnson', specialization: 'Anxiety & Stress' },
    { id: 2, name: 'Dr. Michael Chen', specialization: 'Academic Pressure' },
    { id: 3, name: 'Dr. Lisa Rodriguez', specialization: 'Relationship Issues' },
    { id: 4, name: 'Dr. James Wilson', specialization: 'Depression & Mood' }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', 
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  const handleBooking = (e) => {
    e.preventDefault();
    alert(`Booking confirmed with ${counselor} on ${selectedDate} at ${selectedTime}`);
  };

  return (
    <section className="booking">
      <div className="container">
        <h2 className="section-title">Book a Counseling Session</h2>
        <div className="booking-container">
          <form onSubmit={handleBooking} className="booking-form">
            <div className="form-group">
              <label>Select Counselor:</label>
              <select 
                value={counselor} 
                onChange={(e) => setCounselor(e.target.value)}
                required
              >
                <option value="">Choose a counselor</option>
                {counselors.map(c => (
                  <option key={c.id} value={c.name}>
                    {c.name} - {c.specialization}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label>Select Date:</label>
              <input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Select Time:</label>
              <select 
                value={selectedTime} 
                onChange={(e) => setSelectedTime(e.target.value)}
                required
              >
                <option value="">Choose a time slot</option>
                {timeSlots.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>
            
            <button type="submit" className="btn btn-primary">
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;