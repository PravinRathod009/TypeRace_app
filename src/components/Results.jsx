import React from 'react';
import { Trophy, Target, Clock, TrendingUp, RotateCcw, Home } from 'lucide-react';
import { getPerformanceRating, formatTime } from '../utils/stats';

const Results = ({ result, onRestart, onBackToMenu }) => {
  const rating = getPerformanceRating(result.wpm);

  return (
    <div className="max-w-4xl mx-auto animate-bounce-in">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-8xl mb-4 animate-pulse-slow">{rating.icon}</div>
        <h2 className="text-5xl font-display font-black neon-text-pink mb-2">
          Test Complete!
        </h2>
        <p className="text-2xl font-body text-neon-blue">
          {rating.message}
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* WPM Card */}
        <div className="card-glow p-8 rounded-lg text-center transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <TrendingUp className="w-8 h-8 text-neon-pink" />
            <h3 className="text-xl font-display text-gray-400 uppercase tracking-wider">
              Typing Speed
            </h3>
          </div>
          <div className="stat-display mb-2">
            {result.wpm}
          </div>
          <div className="text-2xl font-body text-neon-blue">
            Words Per Minute
          </div>
          <div className={`mt-4 difficulty-badge ${rating.color} border-current`}>
            {rating.rating}
          </div>
        </div>

        {/* Accuracy Card */}
        <div className="card-glow p-8 rounded-lg text-center transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Target className="w-8 h-8 text-neon-green" />
            <h3 className="text-xl font-display text-gray-400 uppercase tracking-wider">
              Accuracy
            </h3>
          </div>
          <div className="stat-display mb-2">
            {result.accuracy}%
          </div>
          <div className="text-2xl font-body text-neon-green">
            Correct Keystrokes
          </div>
          <div className={`mt-4 difficulty-badge ${
            result.accuracy >= 95 ? 'text-neon-green border-neon-green' :
            result.accuracy >= 90 ? 'text-neon-blue border-neon-blue' :
            result.accuracy >= 80 ? 'text-neon-yellow border-neon-yellow' :
            'text-neon-pink border-neon-pink'
          }`}>
            {result.accuracy >= 95 ? 'Perfect' :
             result.accuracy >= 90 ? 'Excellent' :
             result.accuracy >= 80 ? 'Good' : 'Needs Work'}
          </div>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="card-glow p-6 rounded-lg mb-8">
        <h3 className="text-2xl font-display font-bold text-neon-blue mb-6 text-center">
          Detailed Statistics
        </h3>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-dark-700 rounded-lg border border-neon-blue/30">
            <Clock className="w-6 h-6 text-neon-yellow mx-auto mb-2" />
            <div className="text-sm text-gray-400 mb-1">Time Taken</div>
            <div className="text-2xl font-display font-bold text-white">
              {formatTime(result.time)}
            </div>
          </div>

          <div className="text-center p-4 bg-dark-700 rounded-lg border border-neon-blue/30">
            <Trophy className="w-6 h-6 text-neon-pink mx-auto mb-2" />
            <div className="text-sm text-gray-400 mb-1">Characters</div>
            <div className="text-2xl font-display font-bold text-white">
              {result.textLength}
            </div>
          </div>

          <div className="text-center p-4 bg-dark-700 rounded-lg border border-neon-blue/30">
            <Target className="w-6 h-6 text-neon-green mx-auto mb-2" />
            <div className="text-sm text-gray-400 mb-1">Errors</div>
            <div className="text-2xl font-display font-bold text-white">
              {result.errors}
            </div>
          </div>

          <div className="text-center p-4 bg-dark-700 rounded-lg border border-neon-blue/30">
            <TrendingUp className="w-6 h-6 text-neon-blue mx-auto mb-2" />
            <div className="text-sm text-gray-400 mb-1">Difficulty</div>
            <div className="text-xl font-display font-bold text-white capitalize">
              {result.difficulty}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Breakdown */}
      <div className="card-glow p-6 rounded-lg mb-8">
        <h3 className="text-2xl font-display font-bold text-neon-green mb-4 text-center">
          Performance Breakdown
        </h3>
        <div className="space-y-4">
          {/* Speed Rating */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-body text-gray-300">Speed</span>
              <span className="font-display text-neon-pink">
                {result.wpm >= 60 ? 'Excellent' : result.wpm >= 40 ? 'Good' : 'Average'}
              </span>
            </div>
            <div className="progress-bar rounded-full">
              <div 
                className="progress-fill"
                style={{ width: `${Math.min((result.wpm / 100) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Accuracy Rating */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-body text-gray-300">Accuracy</span>
              <span className="font-display text-neon-green">
                {result.accuracy}%
              </span>
            </div>
            <div className="progress-bar rounded-full">
              <div 
                className="progress-fill"
                style={{ width: `${result.accuracy}%` }}
              />
            </div>
          </div>

          {/* Consistency (based on error rate) */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-body text-gray-300">Consistency</span>
              <span className="font-display text-neon-blue">
                {result.errors === 0 ? 'Perfect' : result.errors <= 5 ? 'Great' : 'Good'}
              </span>
            </div>
            <div className="progress-bar rounded-full">
              <div 
                className="progress-fill"
                style={{ width: `${Math.max(100 - (result.errors * 5), 0)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
        <button
          onClick={onRestart}
          className="retro-btn border-neon-green text-neon-green hover:bg-neon-green hover:text-dark-900 flex items-center space-x-2 w-full sm:w-auto justify-center"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Try Again</span>
        </button>

        <button
          onClick={onBackToMenu}
          className="retro-btn border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-dark-900 flex items-center space-x-2 w-full sm:w-auto justify-center"
        >
          <Home className="w-5 h-5" />
          <span>Main Menu</span>
        </button>
      </div>
    </div>
  );
};

export default Results;
