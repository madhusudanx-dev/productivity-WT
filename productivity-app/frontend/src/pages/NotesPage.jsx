import { useState, useEffect } from 'react';
import API from '../api';
import { FaTrash, FaPlus } from 'react-icons/fa';

const NotesPage = () => {
    const [notes, setNotes] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [newNote, setNewNote] = useState({ title: '', content: '', category: 'General' });

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const res = await API.get('/notes');
            setNotes(res.data);
        } catch (error) {
            console.error('Error fetching notes', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/notes', newNote);
            setShowModal(false);
            setNewNote({ title: '', content: '', category: 'General' });
            fetchNotes();
        } catch (error) {
            console.error('Error creating note', error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await API.delete(`/notes/${id}`);
            fetchNotes();
        } catch (error) {
            console.error('Error deleting note', error);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Notes</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 flex items-center gap-2"
                >
                    <FaPlus /> Add Note
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {notes.map(note => (
                    <div key={note._id} className="bg-gray-800 p-6 rounded-lg shadow-lg relative group">
                        <h3 className="text-xl font-bold mb-2">{note.title}</h3>
                        <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300 mb-4 inline-block">
                            {note.category}
                        </span>
                        <p className="text-gray-400 whitespace-pre-wrap">{note.content}</p>
                        <button
                            onClick={() => handleDelete(note._id)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <FaTrash />
                        </button>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-gray-800 p-8 rounded-lg w-96">
                        <h2 className="text-2xl font-bold mb-4">Add Note</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Title"
                                className="w-full p-2 rounded bg-gray-700 border border-gray-600"
                                value={newNote.title}
                                onChange={e => setNewNote({ ...newNote, title: e.target.value })}
                                required
                            />
                            <textarea
                                placeholder="Content"
                                rows="4"
                                className="w-full p-2 rounded bg-gray-700 border border-gray-600"
                                value={newNote.content}
                                onChange={e => setNewNote({ ...newNote, content: e.target.value })}
                                required
                            ></textarea>
                            <input
                                type="text"
                                placeholder="Category"
                                className="w-full p-2 rounded bg-gray-700 border border-gray-600"
                                value={newNote.category}
                                onChange={e => setNewNote({ ...newNote, category: e.target.value })}
                            />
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

export default NotesPage;
