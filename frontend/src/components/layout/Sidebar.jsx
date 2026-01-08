import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = () => {
    const location = useLocation()

    const menuItems = [
        { path: '/dashboard', label: 'Dashboard', icon: '📊' },
        { path: '/dashboard/upload', label: 'Upload Notes', icon: '📤' },
        { path: '/dashboard/results', label: 'Results', icon: '📝' },
        { path: '/dashboard/summary', label: 'Summary', icon: '📋' },
        { path: '/dashboard/mindmap', label: 'Mind Map', icon: '🧠' },
        { path: '/dashboard/history', label: 'History', icon: '📚' },
        { path: '/dashboard/profile', label: 'Profile', icon: '👤' },
        { path: '/dashboard/settings', label: 'Settings', icon: '⚙️' },
    ]

    return (
        <motion.aside
            className="sidebar"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
        >
            <nav className="sidebar-nav">
                <ul className="sidebar-menu">
                    {menuItems.map((item, index) => {
                        const isActive = location.pathname === item.path

                        return (
                            <motion.li
                                key={item.path}
                                initial={{ x: -10, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{
                                    duration: 0.3,
                                    ease: 'easeOut',
                                    delay: 0.1 + (index * 0.05)
                                }}
                            >
                                <Link
                                    to={item.path}
                                    className={`sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
                                >
                                    <span className="sidebar-icon">{item.icon}</span>
                                    <span className="sidebar-label">{item.label}</span>
                                </Link>
                            </motion.li>
                        )
                    })}
                </ul>
            </nav>
        </motion.aside>
    )
}

export default Sidebar
