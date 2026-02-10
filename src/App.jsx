import React, { useState } from 'react';
import { Keyboard, BarChart3, Home, Award } from 'lucide-react';
import DifficultySelector from './components/DifficultySelector';
import TypingTest from './components/TypingTest';
import Results from './components/Results';
import Statistics from './components/Statistics';
import './styles/global.css';

function App() {
  const [view, setView] = useState('menu'); // menu, difficulty, test, results, stats
  const [difficulty, setDifficulty] = useState('medium');
  const [testResult, setTestResult] = useState(null);

  const handleStartTest = () => {
    setView('difficulty');
  };

  const handleDifficultySelect = (selectedDifficulty) => {
    setDifficulty(selectedDifficulty);
    setView('test');
  };

  const handleTestComplete = (result) => {
    setTestResult(result);
    setView('results');
  };

  const handleRestart = () => {
    setTestResult(null);
    setView('test');
  };

  const handleBackToMenu = () => {
    setTestResult(null);
    setView('menu');
  };

  const handleViewStats = () => {
    setView('stats');
  };

  return (
    <div className="min-h-screen relative z-10">
      {/* Header */}
      <header className="border-b-2 border-neon-blue/30 backdrop-blur-sm bg-dark-900/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={handleBackToMenu}>
              <div className="relative">
                <Keyboard className="w-10 h-10 text-neon-pink group-hover:animate-glow" />
                <div className="absolute inset-0 bg-neon-pink blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              </div>
              <div>
                <h1 className="text-3xl font-display font-black neon-text-pink glitch">
                  TYPE<span className="text-neon-blue">RACER</span>
                </h1>
                <p className="text-xs font-mono text-gray-400 tracking-wider">PRO EDITION</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex items-center space-x-4">
              <button
                onClick={handleBackToMenu}
                className={`px-4 py-2 rounded-lg font-body font-semibold transition-all ${
                  view === 'menu' || view === 'difficulty'
                    ? 'bg-neon-pink text-dark-900'
                    : 'text-neon-pink hover:bg-neon-pink/10'
                }`}
              >
                <Home className="w-5 h-5 inline mr-2" />
                Home
              </button>
              <button
                onClick={handleViewStats}
                className={`px-4 py-2 rounded-lg font-body font-semibold transition-all ${
                  view === 'stats'
                    ? 'bg-neon-blue text-dark-900'
                    : 'text-neon-blue hover:bg-neon-blue/10'
                }`}
              >
                <BarChart3 className="w-5 h-5 inline mr-2" />
                Stats
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {view === 'menu' && (
          <div className="max-w-4xl mx-auto text-center">
            {/* Hero Section */}
            <div className="mb-12 animate-fade-in">
              <div className="mb-8 relative inline-block">
                <div className="text-9xl animate-pulse-slow">⌨️</div>
                <div className="absolute inset-0 blur-3xl bg-neon-pink/30 animate-glow"></div>
              </div>
              
              <h2 className="text-7xl font-display font-black mb-6 leading-tight">
                <span className="neon-text-pink">Master</span>
                <br />
                <span className="neon-text-blue">Your Typing</span>
                <br />
                <span className="neon-text-green">Skills</span>
              </h2>
              
              <p className="text-2xl font-body text-gray-400 mb-12 max-w-2xl mx-auto">
                Test your typing speed and accuracy with our retro-themed typing challenge.
                Track your progress and become a keyboard warrior!
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <button
                  onClick={handleStartTest}
                  className="retro-btn border-neon-pink text-neon-pink hover:bg-neon-pink hover:text-dark-900 text-xl px-12 py-4"
                >
                  <span className="flex items-center space-x-3">
                    <Keyboard className="w-6 h-6" />
                    <span>Start Typing Test</span>
                  </span>
                </button>

                <button
                  onClick={handleViewStats}
                  className="retro-btn border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-dark-900 text-xl px-12 py-4"
                >
                  <span className="flex items-center space-x-3">
                    <BarChart3 className="w-6 h-6" />
                    <span>View Statistics</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              <div className="card-glow p-6 rounded-lg animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-xl font-display font-bold text-neon-green mb-2">
                  Track Progress
                </h3>
                <p className="text-gray-400 font-body">
                  Monitor your WPM and accuracy over time with detailed statistics
                </p>
              </div>

              <div className="card-glow p-6 rounded-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="text-5xl mb-4">🏆</div>
                <h3 className="text-xl font-display font-bold text-neon-yellow mb-2">
                  Multiple Levels
                </h3>
                <p className="text-gray-400 font-body">
                  Choose from 4 difficulty levels to match your skill
                </p>
              </div>

              <div className="card-glow p-6 rounded-lg animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <div className="text-5xl mb-4">⚡</div>
                <h3 className="text-xl font-display font-bold text-neon-pink mb-2">
                  Real-time Feedback
                </h3>
                <p className="text-gray-400 font-body">
                  See your speed and accuracy update as you type
                </p>
              </div>
            </div>
          </div>
        )}

        {view === 'difficulty' && (
          <DifficultySelector onSelect={handleDifficultySelect} />
        )}

        {view === 'test' && (
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-display font-black neon-text-blue mb-2">
                Typing Test
              </h2>
              <p className="text-lg font-body text-gray-400 capitalize">
                Difficulty: <span className="text-neon-pink">{difficulty}</span>
              </p>
            </div>
            <TypingTest 
              difficulty={difficulty} 
              onComplete={handleTestComplete}
            />
            <div className="text-center mt-6">
              <button
                onClick={handleBackToMenu}
                className="text-neon-blue hover:text-neon-pink transition-colors font-body"
              >
                ← Back to Menu
              </button>
            </div>
          </div>
        )}

        {view === 'results' && testResult && (
          <Results
            result={testResult}
            onRestart={handleRestart}
            onBackToMenu={handleBackToMenu}
          />
        )}

        {view === 'stats' && (
          <Statistics />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-neon-blue/30 mt-20 py-8 backdrop-blur-sm bg-dark-900/50">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Award className="w-5 h-5 text-neon-yellow" />
            <p className="font-display text-gray-400">
              Built for typing enthusiasts
            </p>
          </div>
          <p className="text-sm text-gray-600 font-mono">
            TypeRacer Pro v1.0 - Your journey to typing mastery starts here
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
