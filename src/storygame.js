import React, { useState } from 'react';
import './storygame.css';

function StoryGame() {
    const [currentView, setCurrentView] = useState('home');
    const [selectedChapter, setSelectedChapter] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [resultText, setResultText] = useState('');

    const chapters = [
        { id: 'chapter1', title: 'Chapter 1' },
        { id: 'chapter2', title: 'Chapter 2', disabled: true },
        { id: 'chapter3', title: 'Chapter 3', disabled: true }
    ];

    const videoUrl = './video/story1.mp4'; // Replace with the actual video URL

    const handleChapterSelect = (chapter) => {
        setSelectedChapter(chapter);
        setCurrentView('chapter');
    };

    const handleOptionClick = (index) => {
        if (index === 2) { // Assuming index 2 is the correct answer
            setResultText('Congratulations! Right Answer.');
        } else {
            setResultText('Wrong answer, try again.');
        }
        setShowResult(true);
    };

    return (
        <div className="story-game">
            {currentView === 'home' && (
                <>
                    <h1>Story Based Game</h1>
                    <div className="chapters">
                        {chapters.map((chapter) => (
                            <button 
                                key={chapter.id} 
                                onClick={() => handleChapterSelect(chapter.id)} 
                                disabled={chapter.disabled}
                            >
                                {chapter.title}
                            </button>
                        ))}
                    </div>
                </>
            )}
            {currentView === 'chapter' && (
                <>
                    <h1>{selectedChapter}</h1><br/><h2>of Story Based Game</h2>
                    <h2 className=''>The Post Office Murder Case</h2>
                    <video className="story-video" controls>
                        <source src={videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    <p>What will happen next?</p>
                    <div className="options">
                        <button onClick={() => handleOptionClick(0)}>1. He will be booked for murder</button>
                        <button onClick={() => handleOptionClick(1)}>4. He will be found guilty for both murder and robbery</button>
                        <button onClick={() => handleOptionClick(2)}>2. He will be booked for robbery</button>
                        <button onClick={() => handleOptionClick(3)}>3. He will be set free and declared innocent</button>
                    </div>
                    
                    {showResult && <div className="result">{resultText}<h2>Barendra Kumar Ghose was not directly involved in the murder or robbery but was charged under Section 34 for common intention.</h2>
                    <br></br>
                    <h4 className='result'>Relevant Laws:<br/>
                                   1.Section 34 - Common Intention<br/>
                                   2.Section 302 - Punishment for Murder<br/>
                                   3.Section 394 - Voluntarily causing hurt in committing robbery<br/>
                                   4.Even though Barendra Kumar Ghose didn't personally commit the murder or robbery, Section 34 of the IPC allows for prosecution under common intention. He was found guilty for both the murder and robbery under this section.</h4></div>}
                </>
            )}
        </div>
    );
}

export default StoryGame;
