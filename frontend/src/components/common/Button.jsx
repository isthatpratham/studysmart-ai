import { motion } from 'framer-motion'

const Button = ({
    children,
    onClick,
    type = 'button',
    variant = 'primary',
    size = 'default',
    className = ''
}) => {
    const variantClass = variant === 'secondary' ? 'btn-secondary' : 'btn-primary'
    const sizeClass = size === 'large' ? 'btn-large' : ''

    return (
        <motion.button
            type={type}
            onClick={onClick}
            className={`btn ${variantClass} ${sizeClass} ${className}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
        >
            {children}
        </motion.button>
    )
}

export default Button
