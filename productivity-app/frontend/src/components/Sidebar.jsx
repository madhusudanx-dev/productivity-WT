import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaCalendar, FaTasks, FaStickyNote, FaUserFriends, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();
    const location = useLocation();

    const menuItems = [
        { path: '/', name: 'Dashboard', icon: <FaHome /> },
        { path: '/calendar', name: 'Calendar', icon: <FaCalendar /> },
        { path: '/tasks', name: 'Tasks', icon: <FaTasks /> },
        { path: '/notes', name: 'Notes', icon: <FaStickyNote /> },
        { path: '/visitors', name: 'Visitors', icon: <FaUserFriends /> },
    ];

    return (
        <div className="h-screen w-64 bg-gray-800 text-white flex flex-col fixed left-0 top-0">
            <div className="p-6 text-2xl font-bold text-center border-b border-gray-700">
                Productivity
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center p-3 rounded-lg transition-colors ${location.pathname === item.path
                                ? 'bg-indigo-600 text-white'
                                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                            }`}
                    >
                        <span className="mr-3 text-xl">{item.icon}</span>
                        <span>{item.name}</span>
                    </Link>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-700">
                <button
                    onClick={logout}
                    className="flex items-center w-full p-3 text-gray-400 hover:bg-red-600 hover:text-white rounded-lg transition-colors"
                >
                    <span className="mr-3 text-xl"><FaSignOutAlt /></span>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
