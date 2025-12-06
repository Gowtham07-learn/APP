import React, { useState } from 'react';
import { BookOpen, Award, PlayCircle, HelpCircle, Globe, Check } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './LiteracyPage.css';

const LiteracyPage = () => {
    const [language, setLanguage] = useState('English');
    const [activeQuiz, setActiveQuiz] = useState(null);
    const [score, setScore] = useState(0);

    const tutorials = [
        { title: 'How to avoid fraud', duration: '5 mins' },
        { title: 'Understanding UTIN', duration: '3 mins' },
        { title: 'Safe Online Banking', duration: '8 mins' },
    ];

    const quizzes = [
        { id: 1, title: 'Basic Tax Quiz', question: 'What is the full form of GST?', options: ['Goods and Service Tax', 'General Sales Tax', 'Great Service Tax'], answer: 0 },
        { id: 2, title: 'Digital Safety', question: 'Should you share your OTP with anyone?', options: ['Yes, with bank manager', 'No, never', 'Only with family'], answer: 1 },
        { id: 3, title: 'Welfare Awareness', question: 'Which ID is mandatory for most benefits?', options: ['Driving License', 'Passport', 'Aadhaar'], answer: 2 },
    ];

    const handleQuizStart = (quiz) => {
        setActiveQuiz({ ...quiz, state: 'question' });
    };

    const handleAnswer = (optionIndex) => {
        if (activeQuiz.state === 'question') {
            const isCorrect = optionIndex === activeQuiz.answer;
            setActiveQuiz({ ...activeQuiz, state: 'result', isCorrect });
            if (isCorrect) setScore(score + 10);
        }
    };

    return (
        <div className="page-container literacy-page">
            <div className="page-header highlight-yellow">
                <div className="header-content">
                    <div>
                        <h1>Digital Literacy & Inclusion</h1>
                        <p>Learn, play, and grow your financial knowledge.</p>
                    </div>
                    <div className="lang-selector">
                        <Globe size={18} />
                        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                            <option>English</option>
                            <option>Hindi</option>
                            <option>Tamil</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="score-banner">
                <div className="score-chip">
                    <Award size={24} color="#f59e0b" />
                    <span>Your Score: <strong>{score} XP</strong></span>
                </div>
                <p>Keep learning to earn the "Digital Citizen" badge!</p>
            </div>

            <div className="content-grid two-columns">
                <div className="quiz-column">
                    <h2>Gamified Quizzes</h2>
                    <div className="quiz-grid">
                        {quizzes.map((quiz) => (
                            <Card key={quiz.id} className="quiz-card">
                                <div className="quiz-icon"><HelpCircle size={24} /></div>
                                <h3>{quiz.title}</h3>
                                <Button variant="outline" size="sm" onClick={() => handleQuizStart(quiz)}>Start Quiz</Button>
                            </Card>
                        ))}
                    </div>
                </div>

                <div className="tutorial-column">
                    <h2>Interactive Tutorials</h2>
                    <div className="tutorial-list">
                        {tutorials.map((tut, idx) => (
                            <div key={idx} className="tutorial-item">
                                <div className="play-icon"><PlayCircle size={24} /></div>
                                <div className="tut-info">
                                    <h4>{tut.title}</h4>
                                    <span>{tut.duration} • Video Lesson</span>
                                </div>
                                <Button variant="secondary" className="start-btn">Watch</Button>
                            </div>
                        ))}
                    </div>

                    <Card title="Daily Tips" className="tip-card">
                        <ul className="tip-list">
                            <li>• Never share your banking PIN with anyone.</li>
                            <li>• Always check for the lock icon (https) in the browser.</li>
                            <li>• Update your Aadhaar details every 10 years.</li>
                        </ul>
                    </Card>
                </div>
            </div>

            {activeQuiz && (
                <div className="modal-overlay">
                    <div className="modal-content quiz-modal">
                        <div className="modal-header">
                            <h3>{activeQuiz.title}</h3>
                            <button className="close-btn" onClick={() => setActiveQuiz(null)}><X /></button>
                        </div>

                        <div className="modal-body">
                            {activeQuiz.state === 'question' ? (
                                <>
                                    <p className="quiz-question">{activeQuiz.question}</p>
                                    <div className="quiz-options">
                                        {activeQuiz.options.map((opt, idx) => (
                                            <button key={idx} className="quiz-opt-btn" onClick={() => handleAnswer(idx)}>
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div className="quiz-result">
                                    {activeQuiz.isCorrect ? (
                                        <div className="result-icon success">
                                            <Check size={48} />
                                            <h4>Correct!</h4>
                                            <p>You earned +10 XP</p>
                                        </div>
                                    ) : (
                                        <div className="result-icon error">
                                            <X size={48} />
                                            <h4>Incorrect</h4>
                                            <p>The correct answer was: {activeQuiz.options[activeQuiz.answer]}</p>
                                        </div>
                                    )}
                                    <Button onClick={() => setActiveQuiz(null)} className="mt-4">Close</Button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Simple X icon component for close buttons if Lucide X is not imported (It is imported above)
const X = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

export default LiteracyPage;
