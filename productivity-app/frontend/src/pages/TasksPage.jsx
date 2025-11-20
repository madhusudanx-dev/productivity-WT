import { useState, useEffect } from 'react';
import API from '../api';
import { FaTrash, FaCheck } from 'react-icons/fa';

const TasksPage = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [priority, setPriority] = useState('medium');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await API.get('/tasks');
            setTasks(res.data);
        } catch (error) {
            console.error('Error fetching tasks', error);
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        try {
            await API.post('/tasks', { text: newTask, priority });
            setNewTask('');
            fetchTasks();
        } catch (error) {
            console.error('Error adding task', error);
        }
    };

    const handleToggleComplete = async (task) => {
        try {
            await API.put(`/tasks/${task._id}`, { completed: !task.completed });
            fetchTasks();
        } catch (error) {
            console.error('Error updating task', error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await API.delete(`/tasks/${id}`);
            fetchTasks();
        } catch (error) {
            console.error('Error deleting task', error);
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Tasks</h1>

            <div className="bg-gray-800 p-6 rounded-lg shadow-lg mb-8">
                <form onSubmit={handleAddTask} className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Add a new task..."
                        className="flex-1 p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-indigo-500"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                    />
                    <select
                        className="p-3 rounded bg-gray-700 border border-gray-600"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                    <button
                        type="submit"
                        className="bg-indigo-600 px-6 py-3 rounded hover:bg-indigo-700 font-bold"
                    >
                        Add
                    </button>
                </form>
            </div>

            <div className="space-y-4">
                {tasks.map(task => (
                    <div
                        key={task._id}
                        className={`bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center ${task.completed ? 'opacity-50' : ''}`}
                    >
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => handleToggleComplete(task)}
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-500 hover:border-indigo-500'
                                    }`}
                            >
                                {task.completed && <FaCheck className="text-white text-xs" />}
                            </button>
                            <span className={task.completed ? 'line-through text-gray-500' : ''}>{task.text}</span>
                            <span className={`text-xs px-2 py-1 rounded uppercase ${task.priority === 'high' ? 'bg-red-500/20 text-red-500' :
                                    task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-500' :
                                        'bg-green-500/20 text-green-500'
                                }`}>
                                {task.priority}
                            </span>
                        </div>
                        <button
                            onClick={() => handleDelete(task._id)}
                            className="text-gray-500 hover:text-red-500 transition-colors"
                        >
                            <FaTrash />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TasksPage;
