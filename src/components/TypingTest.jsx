import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Play, Trophy, Target, Zap } from 'lucide-react';
import { textSamples } from '../data/textSamples';
import { calculateWPM, calculateAccuracy, formatTime, saveTestResult } from '../utils/stats';

const TypingTest = ({ difficulty, onComplete }) => {
  const [text, setText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [errors, setErrors] = useState(0);
  const [currentWPM, setCurrentWPM] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    // Select random text based on difficulty
    const samples = textSamples[difficulty];
    const randomText = samples[Math.floor(Math.random() * samples.length)];
    setText(randomText);
  }, [difficulty]);

  useEffect(() => {
    let interval = null;
    if (isActive && !endTime) {
      interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        setTimeElapsed(elapsed);
        
        // Calculate current WPM
        if (userInput.length > 0) {
          const wpm = calculateWPM(userInput.length, elapsed || 1);
          setCurrentWPM(wpm);
        }
      }, 100);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, endTime, startTime, userInput.length]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    
    // Start timer on first keystroke
    if (!isActive && !startTime) {
      setStartTime(Date.now());
      setIsActive(true);
    }

    // Count errors
    let errorCount = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] !== text[i]) {
        errorCount++;
      }
    }
    setErrors(errorCount);

    setUserInput(value);

    // Check if test is complete
    if (value === text) {
      handleComplete();
    }
  };

  const handleComplete = () => {
    const end = Date.now();
    setEndTime(end);
    setIsActive(false);

    const totalTime = Math.floor((end - startTime) / 1000);
    const wpm = calculateWPM(text.length, totalTime);
    const accuracy = calculateAccuracy(text.length - errors, userInput.length);

    const result = {
      wpm,
      accuracy,
      time: totalTime,
      difficulty,
      errors,
      textLength: text.length
    };

    saveTestResult(result);
    onComplete(result);
  };

  const handleRestart = () => {
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setIsActive(false);
    setTimeElapsed(0);
    setErrors(0);
    setCurrentWPM(0);
    
    // Select new random text
    const samples = textSamples[difficulty];
    const randomText = samples[Math.floor(Math.random() * samples.length)];
    setText(randomText);
    
    inputRef.current?.focus();
  };

  const handleStart = () => {
    inputRef.current?.focus();
  };

  const getCharacterClass = (index) => {
    if (index >= userInput.length) {
      return 'text-gray-500'; // Not yet typed
    }
    if (userInput[index] === text[index]) {
      return 'text-neon-green'; // Correct
    }
    return 'text-neon-pink'; // Error
  };

  const progress = (userInput.length / text.length) * 100;

  return (
    <div className="space-y-6">
      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card-glow p-4 rounded-lg text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Zap className="w-5 h-5 text-neon-blue" />
            <span className="text-sm font-body text-gray-400 uppercase tracking-wider">WPM</span>
          </div>
          <div className="text-3xl font-display font-bold neon-text-blue">
            {currentWPM}
          </div>
        </div>

        <div className="card-glow p-4 rounded-lg text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Target className="w-5 h-5 text-neon-green" />
            <span className="text-sm font-body text-gray-400 uppercase tracking-wider">Accuracy</span>
          </div>
          <div className="text-3xl font-display font-bold neon-text-green">
            {calculateAccuracy(userInput.length - errors, userInput.length)}%
          </div>
        </div>

        <div className="card-glow p-4 rounded-lg text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Trophy className="w-5 h-5 text-neon-yellow" />
            <span className="text-sm font-body text-gray-400 uppercase tracking-wider">Time</span>
          </div>
          <div className="text-3xl font-display font-bold text-neon-yellow">
            {formatTime(timeElapsed)}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar rounded-full">
        <div 
          className="progress-fill transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Text Display */}
      <div className="card-glow p-8 rounded-lg">
        <div className="font-mono text-2xl leading-relaxed select-none">
          {text.split('').map((char, index) => (
            <span key={index} className={getCharacterClass(index)}>
              {char}
            </span>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="relative">
        <textarea
          ref={inputRef}
          value={userInput}
          onChange={handleInputChange}
          disabled={endTime !== null}
          className="w-full p-6 bg-dark-700 border-2 border-neon-blue rounded-lg font-mono text-xl text-white focus:outline-none focus:border-neon-pink transition-colors resize-none"
          rows="4"
          placeholder={!isActive ? "Click here or press START to begin typing..." : ""}
          spellCheck="false"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />
        {!isActive && !endTime && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="typing-cursor text-neon-blue opacity-50 text-4xl font-mono"></div>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center space-x-4">
        {!isActive && !endTime && (
          <button
            onClick={handleStart}
            className="retro-btn border-neon-green text-neon-green hover:bg-neon-green hover:text-dark-900 flex items-center space-x-2"
          >
            <Play className="w-5 h-5" />
            <span>Start Test</span>
          </button>
        )}
        
        <button
          onClick={handleRestart}
          className="retro-btn border-neon-pink text-neon-pink hover:bg-neon-pink hover:text-dark-900 flex items-center space-x-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Error Counter */}
      {errors > 0 && (
        <div className="text-center">
          <span className="text-neon-pink font-body text-lg">
            Errors: {errors}
          </span>
        </div>
      )}
    </div>
  );
};

export default TypingTest;
