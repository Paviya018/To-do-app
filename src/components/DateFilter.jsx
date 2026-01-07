import React from 'react';

const DateFilter = ({ selectedDate, onDateChange }) => {
    const [showCustomPicker, setShowCustomPicker] = React.useState(false);

    const getTodayDate = () => new Date().toISOString().split('T')[0];
    const getTomorrowDate = () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return tomorrow.toISOString().split('T')[0];
    };

    const handleDateSelect = (e) => {
        const value = e.target.value;
        if (value === 'custom') {
            setShowCustomPicker(true);
            onDateChange(''); // Clear date so input is empty initially or keep previous? Better to clear to force pick.
        } else {
            setShowCustomPicker(false);
            onDateChange(value);
        }
    };

    // Determine current select value
    const isToday = selectedDate === getTodayDate();
    const isTomorrow = selectedDate === getTomorrowDate();
    const isCustom = showCustomPicker || (selectedDate && !isToday && !isTomorrow);

    const selectValue = isToday ? getTodayDate() :
        isTomorrow ? getTomorrowDate() :
            isCustom ? 'custom' :
                '';

    return (
        <div className="date-filter dropdown-container">
            <div className="date-dropdown-wrapper">
                <select
                    className="filter-dropdown"
                    value={selectValue}
                    onChange={handleDateSelect}
                >
                    <option value="">📅 All Dates</option>
                    <option value={getTodayDate()}>Today</option>
                    <option value={getTomorrowDate()}>Tomorrow</option>
                    <option value="custom">Pick a Date...</option>
                </select>

                {isCustom && (
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => onDateChange(e.target.value)}
                        className="custom-date-input"
                        autoFocus
                    />
                )}
            </div>
        </div>
    );
};

export default DateFilter;
