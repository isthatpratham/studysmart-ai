import { motion } from 'framer-motion'

const Card = ({ children, className = '' }) => {
    return (
        <motion.div
            className={`card ${className}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    )
}

export default Card
