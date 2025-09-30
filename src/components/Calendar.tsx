import { useState } from 'react';
import plusIcon from '../icons/plus_icon.svg';
import chevronLeftIcon from '../icons/chevron_left_icon.svg';
import chevronRightIcon from '../icons/chevron_right_icon.svg';

export const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);

  const months = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    const prevMonth = new Date(year, month - 1, 0);
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: prevMonth.getDate() - i,
        isCurrentMonth: false,
        isSelected: false
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = selectedDates.some(selectedDate =>
        selectedDate.getDate() === day &&
        selectedDate.getMonth() === month &&
        selectedDate.getFullYear() === year
      );

      days.push({
        date: day,
        isCurrentMonth: true,
        isSelected
      });
    }

    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        date: day,
        isCurrentMonth: false,
        isSelected: false
      });
    }

    return days;
  };

  const handleDateClick = (day: number, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return;

    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const isAlreadySelected = selectedDates.some(date =>
      date.getTime() === clickedDate.getTime()
    );

    if (isAlreadySelected) {
      setSelectedDates(selectedDates.filter(date =>
        date.getTime() !== clickedDate.getTime()
      ));
    } else {
      setSelectedDates([...selectedDates, clickedDate]);
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const days = getDaysInMonth(currentDate);

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 w-full max-w-md mx-auto lg:mx-0">
      <button className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-lg mb-6 hover:bg-gray-50 transition-colors duration-200">
        <img src={plusIcon} alt="plus" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(246deg) brightness(89%) contrast(97%)' }} />
        <span className="text-primary font-medium">Купити квиток</span>
      </button>

      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">
          {months[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-1 hover:bg-gray-100 rounded transition-colors duration-200"
          >
            <img src={chevronLeftIcon} alt="previous" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(246deg) brightness(89%) contrast(97%)' }} />
          </button>
          <button
            onClick={() => navigateMonth('next')}
            className="p-1 hover:bg-gray-100 rounded transition-colors duration-200"
          >
            <img src={chevronRightIcon} alt="next" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(246deg) brightness(89%) contrast(97%)' }} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-center text-xs sm:text-sm text-gray-500 font-normal py-1 sm:py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => (
          <button
            key={index}
            onClick={() => handleDateClick(day.date, day.isCurrentMonth)}
            className={`
              w-8 h-8 sm:w-10 sm:h-10 rounded-full text-xs sm:text-sm font-medium transition-all duration-200
              ${day.isCurrentMonth
                ? day.isSelected
                  ? 'bg-primary text-white font-bold'
                  : 'text-gray-800 hover:bg-gray-100'
                : 'text-gray-300 cursor-default'
              }
              ${day.isSelected ? 'shadow-md' : ''}
            `}
            disabled={!day.isCurrentMonth}
          >
            {day.date}
          </button>
        ))}
      </div>
    </div>
  );
};
