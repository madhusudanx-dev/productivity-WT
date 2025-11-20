import { useState, useEffect } from 'react';
import API from '../api';
import { format } from 'date-fns';

const VisitorsPage = () => {
    const [visitors, setVisitors] = useState([]);
    const [newVisitor, setNewVisitor] = useState({ name: '', purpose: '' });

    useEffect(() => {
        fetchVisitors();
    }, []);

    const fetchVisitors = async () => {
        try {
            const res = await API.get('/visitors');
            setVisitors(res.data);
        } catch (error) {
            console.error('Error fetching visitors', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/visitors', newVisitor);
            setNewVisitor({ name: '', purpose: '' });
            fetchVisitors();
        } catch (error) {
            console.error('Error logging visitor', error);
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Visitor Log</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4">Log Visitor</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-400 mb-1">Name</label>
                                <input
                                    type="text"
                                    className="w-full p-2 rounded bg-gray-700 border border-gray-600"
                                    value={newVisitor.name}
                                    onChange={e => setNewVisitor({ ...newVisitor, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 mb-1">Purpose</label>
                                <input
                                    type="text"
                                    className="w-full p-2 rounded bg-gray-700 border border-gray-600"
                                    value={newVisitor.purpose}
                                    onChange={e => setNewVisitor({ ...newVisitor, purpose: e.target.value })}
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-indigo-600 py-2 rounded hover:bg-indigo-700"
                            >
                                Log Visitor
                            </button>
                        </form>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-700">
                                <tr>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Purpose</th>
                                    <th className="p-4">Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {visitors.map(visitor => (
                                    <tr key={visitor._id}>
                                        <td className="p-4">{visitor.name}</td>
                                        <td className="p-4">{visitor.purpose}</td>
                                        <td className="p-4 text-gray-400">
                                            {format(new Date(visitor.date), 'PP p')}
                                        </td>
                                    </tr>
                                ))}
                                {visitors.length === 0 && (
                                    <tr>
                                        <td colSpan="3" className="p-4 text-center text-gray-400">No visitors logged.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisitorsPage;
