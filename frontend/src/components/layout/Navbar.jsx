import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    return (
        <motion.nav
            className="navbar"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
        >
            <div className="navbar-glass-container">
                <Link to="/" className="navbar-brand">
                    StudySmart AI
                </Link>

                <div className="navbar-links">
                    <Link to="/" className="nav-item">Home</Link>
                    <Link to="/dashboard" className="nav-item">Dashboard</Link>
                    <Link to="/pricing" className="nav-item">Pricing</Link>
                </div>

                <Link to="/login" className="nav-login">
                    Login
                </Link>
            </div>
        </motion.nav>
    )
}

export default Navbar
