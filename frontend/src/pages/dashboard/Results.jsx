import { motion } from 'framer-motion'
import PageLayout from '../../components/layout/PageLayout'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import './Dashboard.css'

const Results = () => {
    const mockResults = [
        { id: 1, title: 'Introduction to Biology', type: 'Summary', date: '2 hours ago' },
        { id: 2, title: 'Physics Chapter 3', type: 'Mind Map', date: '5 hours ago' },
        { id: 3, title: 'History Notes', type: 'Summary', date: '1 day ago' },
    ]

    return (
        <PageLayout showSidebar={true}>
            <motion.div
                className="page-header"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
            >
                <h1>Results</h1>
                <p>View your generated summaries and mind maps</p>
            </motion.div>

            <div className="results-grid">
                {mockResults.map((result, index) => (
                    <motion.div
                        key={result.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.3,
                            ease: 'easeOut',
                            delay: index * 0.1
                        }}
                    >
                        <Card className="result-card">
                            <div className="result-header">
                                <h3>{result.title}</h3>
                                <span className="result-badge">{result.type}</span>
                            </div>
                            <p className="result-date">{result.date}</p>
                            <div className="result-actions">
                                <Button variant="primary">View</Button>
                                <Button variant="secondary">Download</Button>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {mockResults.length === 0 && (
                <Card className="empty-state">
                    <div className="empty-icon">📝</div>
                    <h3>No results yet</h3>
                    <p>Upload your notes to generate summaries and mind maps</p>
                    <Button variant="primary">Upload Notes</Button>
                </Card>
            )}
        </PageLayout>
    )
}

export default Results
