import { useState, useEffect } from 'react';
import API from '../api';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, addMonths, subMonths } from 'date-fns';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const CalendarPage = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [events, setEvents] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [newEvent, setNewEvent] = useState({
        title: '',
        start: '',
        end: '',
        type: 'work',
        priority: 'medium',
        color: '#3b82f6'
    });

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await API.get('/events');
            setEvents(res.data);
        } catch (error) {
            console.error('Error fetching events', error);
        }
    };

    const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));

    const daysInMonth = eachDayOfInterval({
        start: startOfMonth(currentDate),
        end: endOfMonth(currentDate)
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/events', newEvent);
            setShowModal(false);
            fetchEvents();
            setNewEvent({ title: '', start: '', end: '', type: 'work', priority: 'medium', color: '#3b82f6' });
        } catch (error) {
            console.error('Error creating event', error);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Calendar</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                >
                    Add Event
                </button>
            </div>

            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold">
                        {format(currentDate, 'MMMM yyyy')}
                    </h2>
                    <div className="flex space-x-2">
                        <button onClick={handlePrevMonth} className="p-2 hover:bg-gray-700 rounded"><FaChevronLeft /></button>
                        <button onClick={handleNextMonth} className="p-2 hover:bg-gray-700 rounded"><FaChevronRight /></button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-4 mb-4 text-center text-gray-400">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day}>{day}</div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-4">
                    {daysInMonth.map((day, idx) => {
                        const dayEvents = events.filter(event => isSameDay(new Date(event.start), day));
                        return (
                            <div
                                key={day.toString()}
                                className={`min-h-[100px] bg-gray-700 p-2 rounded border ${isSameDay(day, new Date()) ? 'border-indigo-500' : 'border-transparent'
                                    }`}
                            >
                                <div className="text-right mb-2 text-gray-400">{format(day, 'd')}</div>
                                <div className="space-y-1">
                                    {dayEvents.map(event => (
                                        <div
                                            key={event._id}
                                            className="text-xs p-1 rounded truncate text-white"
                                            style={{ backgroundColor: event.color }}
                                            title={event.title}
                                        >
                                            {event.title}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-gray-800 p-8 rounded-lg w-96">
                        <h2 className="text-2xl font-bold mb-4">Add Event</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Title"
                                className="w-full p-2 rounded bg-gray-700 border border-gray-600"
                                value={newEvent.title}
                                onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                                required
                            />
                            <input
                                type="datetime-local"
                                className="w-full p-2 rounded bg-gray-700 border border-gray-600 text-white"
                                value={newEvent.start}
                                onChange={e => setNewEvent({ ...newEvent, start: e.target.value })}
                                required
                            />
                            <input
                                type="datetime-local"
                                className="w-full p-2 rounded bg-gray-700 border border-gray-600 text-white"
                                value={newEvent.end}
                                onChange={e => setNewEvent({ ...newEvent, end: e.target.value })}
                                required
                            />
                            <select
                                className="w-full p-2 rounded bg-gray-700 border border-gray-600"
                                value={newEvent.type}
                                onChange={e => setNewEvent({ ...newEvent, type: e.target.value })}
                            >
                                <option value="work">Work</option>
                                <option value="personal">Personal</option>
                                <option value="other">Other</option>
                            </select>
                            <div className="flex justify-end space-x-2">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 text-gray-400 hover:text-white"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-indigo-600 rounded hover:bg-indigo-700"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CalendarPage;
