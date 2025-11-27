import React, { useState, useEffect } from 'react';
import './quiz-game.css';

const questions = [
  {
    question: "How many fundamental rights are there in the Constitution?",
    options: ["3", "6", "7", "None of these"],
    answer: 1
  },
  {
    question: "Which of the following is currently not a fundamental right in the Constitution?",
    options: ["Right to Equality", "Right to Property", "Right to Constitutional Remedies", "Right against Exploitation"],
    answer: 1
  },
  {
    question: "Which of the following is NOT a Directive Principle of State Policy?",
    options: ["Equal pay for equal work", "Equal pay for equal work", "Promotion of international peace", "Promotion of cottage industries"],
    answer: 1
  },
  {
    question: "Which part of the Indian Constitution deals with Fundamental Rights?",
    options: ["To protect the sovereignty and integrity of India", "To provide opportunities for education to children between the ages of 6 and 14 years", "To safeguard public property", "To cherish and follow the noble ideals of the freedom struggle"],
    answer: 1
  },
  {
    question: "How many Fundamental Duties are listed in the Indian Constitution?",
    options: ["8", "10", "11", "12"],
    answer: 2
  },
  {
    question: "Which of the following is a Fundamental Duty according to the Indian Constitution?",
    options: ["To develop scientific temper, humanism, and spirit of inquiry", "To ensure gender equality", "To ensure free and compulsory education for children", "To provide public health care"],
    answer: 0
  },
  {
    question: "Who is regarded as the principal architect of the Indian Constitution?",
    options: ["Jawaharlal Nehru", "Mahatma Gandhi", "B.R. Ambedkar", "Sardar Vallabhbhai Patel"],
    answer: 2
  },
  {
    question: "In which part of the Indian Constitution are Fundamental Duties mentioned?",
    options: ["Part II", "Part IV", "Part IVA", "Part III"],
    answer: 2
  },
  {
    question: "Which of the following laws deals with the protection of women from domestic violence in India?",
    options: ["Indian Penal Code, 1860", "Protection of Women from Domestic Violence Act, 2005", "Dowry Prohibition Act, 1961", "Sexual Harassment of Women at Workplace Act, 2013"],
    answer: 1
  }
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [showScore, setShowScore] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      handleNextQuestion();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  const handleAnswerOptionClick = (index) => {
    if (index === questions[currentQuestion].answer) {
      setScore(score + 1);
    } else {
      setScore(score - 1);
    }
    handleNextQuestion();
  };

  const handleNextQuestion = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setTimeLeft(15);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="quiz-container">
      {showScore ? (
        <div className="score-section">
          You scored {score} out of {questions.length}
        </div>
      ) : (
        <>
          <div className="timer">Time left: {timeLeft} seconds</div>
          <div className="question-section">
            <div className="question-count">
              <span>Question {currentQuestion + 1}</span>/{questions.length}
            </div>
            <div className="question-text">{questions[currentQuestion].question}</div>
          </div>
          <div className="answer-section">
            {questions[currentQuestion].options.map((option, index) => (
              <button key={index} onClick={() => handleAnswerOptionClick(index)}>
                {option}
              </button>
            ))}
          </div>
          <button className="next-button" onClick={handleNextQuestion}>Next &gt;</button>
        </>
      )}
    </div>
  );
}

export default Quiz;
