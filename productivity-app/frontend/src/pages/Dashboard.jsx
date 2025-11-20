import { useEffect, useState } from 'react';
import API from '../api';
import { format } from 'date-fns';

const Dashboard = () => {
    const [events, setEvents] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [notes, setNotes] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const eventsRes = await API.get('/events');
                const tasksRes = await API.get('/tasks');
                const notesRes = await API.get('/notes');

                setEvents(eventsRes.data);
                setTasks(tasksRes.data);
                setNotes(notesRes.data);
            } catch (error) {
                console.error('Error fetching dashboard data', error);
            }
        };
        fetchData();
    }, []);

    const todayEvents = events.filter(event =>
        new Date(event.start).toDateString() === new Date().toDateString()
    );

    const pendingTasks = tasks.filter(task => !task.completed);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Today's Agenda */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-indigo-400">Today's Agenda</h2>
                    {todayEvents.length > 0 ? (
                        <ul className="space-y-3">
                            {todayEvents.map(event => (
                                <li key={event._id} className="flex justify-between items-center bg-gray-700 p-3 rounded">
                                    <div>
                                        <p className="font-medium">{event.title}</p>
                                        <p className="text-sm text-gray-400">
                                            {format(new Date(event.start), 'h:mm a')} - {format(new Date(event.end), 'h:mm a')}
                                        </p>
                                    </div>
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: event.color }}></div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-400">No events for today.</p>
                    )}
                </div>

                {/* Pending Tasks */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-pink-500">Pending Tasks</h2>
                    {pendingTasks.length > 0 ? (
                        <ul className="space-y-3">
                            {pendingTasks.slice(0, 5).map(task => (
                                <li key={task._id} className="flex items-center justify-between bg-gray-700 p-3 rounded">
                                    <span>{task.text}</span>
                                    <span className={`text-xs px-2 py-1 rounded ${task.priority === 'high' ? 'bg-red-500/20 text-red-500' :
                                            task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-500' :
                                                'bg-green-500/20 text-green-500'
                                        }`}>
                                        {task.priority}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-400">No pending tasks.</p>
                    )}
                </div>

                {/* Recent Notes */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-green-400">Recent Notes</h2>
                    {notes.length > 0 ? (
                        <ul className="space-y-3">
                            {notes.slice(0, 5).map(note => (
                                <li key={note._id} className="bg-gray-700 p-3 rounded">
                                    <p className="font-medium">{note.title}</p>
                                    <p className="text-sm text-gray-400 truncate">{note.content}</p>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-400">No notes yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
