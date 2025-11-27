import React, { useState } from 'react';
import './seneriogames.css';

function ScenarioGame() {
    // eslint-disable-next-line no-unused-vars
    const [selectedOption, setSelectedOption] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [resultText, setResultText] = useState('');

    const scenario = {
        image: './images/Screenshot 2024-09-19 at 4.41.03ΓÇ»AM.png', // Replace with the actual path to your image
        question: 'Three thieves have broken into your house, and your mother is in immediate danger. In a tense struggle, you manage to disarm one of the thieves and gain control of their gun. Now, you must make a critical decision: according to the law, can you use the gun to shoot the intruders to protect yourself and your family?',
        options: [
            'Yes, he can shoot the robber legally',
            'No, he cannot shoot the robber as it will be considered murder',
            
        ],
        correct: 0
    };

    const handleOptionClick = (index) => {
        setSelectedOption(index);
        if (index === scenario.correct) {
            setResultText('Congratulations! Right Answer.');
        } else {
            setResultText('Wrong answer, try again.');
        }
        setShowResult(true);
    };

    return (
        <div className="scenario-game">
            <h1 className='he'>Scenario Based Game</h1>
            <img src={scenario.image} alt="Scenario" className="scenario-image" />
            <p>{scenario.question}</p>
            <div className="options">
                {scenario.options.map((option, index) => (
                    <button key={index} onClick={() => handleOptionClick(index)}>
                        {option}
                    </button>
                ))}
            </div>
            {showResult && (
                <div className="result">
                    {resultText}
                    <p>The correct answer is: {scenario.options[scenario.correct]}</p>
                </div>
            )}
        </div>
    );
}

export default ScenarioGame;
