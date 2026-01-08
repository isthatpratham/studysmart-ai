import { motion } from 'framer-motion'
import PageLayout from '../../components/layout/PageLayout'
import Card from '../../components/common/Card'
import './Dashboard.css'

const History = () => {
    const mockHistory = [
        { id: 1, title: 'Biology Notes - Chapter 5', action: 'Generated Summary', date: 'Jan 8, 2026' },
        { id: 2, title: 'Physics Formulas', action: 'Created Mind Map', date: 'Jan 7, 2026' },
        { id: 3, title: 'History Timeline', action: 'Generated Summary', date: 'Jan 6, 2026' },
        { id: 4, title: 'Chemistry Lab Report', action: 'Created Mind Map', date: 'Jan 5, 2026' },
        { id: 5, title: 'Math Equations', action: 'Generated Summary', date: 'Jan 4, 2026' },
    ]

    return (
        <PageLayout showSidebar={true}>
            <motion.div
                className="page-header"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
            >
                <h1>History</h1>
                <p>View your past uploads and generated content</p>
            </motion.div>

            <Card className="history-card">
                <div className="history-list">
                    {mockHistory.map((item, index) => (
                        <motion.div
                            key={item.id}
                            className="history-item"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                duration: 0.3,
                                ease: 'easeOut',
                                delay: index * 0.05
                            }}
                        >
                            <div className="history-icon">📄</div>
                            <div className="history-content">
                                <h4>{item.title}</h4>
                                <p className="history-action">{item.action}</p>
                            </div>
                            <div className="history-date">{item.date}</div>
                        </motion.div>
                    ))}
                </div>
            </Card>

            {mockHistory.length === 0 && (
                <Card className="empty-state">
                    <div className="empty-icon">📚</div>
                    <h3>No history yet</h3>
                    <p>Your upload history will appear here</p>
                </Card>
            )}
        </PageLayout>
    )
}

export default History
