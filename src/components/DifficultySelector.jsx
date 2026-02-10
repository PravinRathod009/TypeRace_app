import React from 'react';
import { difficultyDescriptions } from '../data/textSamples';

const DifficultySelector = ({ onSelect }) => {
  const difficulties = Object.keys(difficultyDescriptions);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12 animate-slide-down">
        <h2 className="text-6xl font-display font-black neon-text-pink mb-4">
          Choose Your Level
        </h2>
        <p className="text-2xl font-body text-neon-blue">
          Select a difficulty level to start your typing test
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {difficulties.map((difficulty, index) => {
          const info = difficultyDescriptions[difficulty];
          return (
            <button
              key={difficulty}
              onClick={() => onSelect(difficulty)}
              className="card-glow p-8 rounded-lg text-left group transform hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl mb-2">{info.icon}</div>
                <div className={`difficulty-badge ${info.color} border-current`}>
                  Level {index + 1}
                </div>
              </div>

              <h3 className={`text-3xl font-display font-bold mb-3 ${
                info.color === 'neon-green' ? 'text-neon-green' :
                info.color === 'neon-blue' ? 'text-neon-blue' :
                info.color === 'neon-yellow' ? 'text-neon-yellow' :
                'text-neon-pink'
              } group-hover:neon-text transition-all`}>
                {info.name}
              </h3>

              <p className="text-gray-400 font-body text-lg mb-4">
                {info.description}
              </p>

              <div className="flex items-center space-x-2 text-sm text-gray-500 font-mono">
                <span>Recommended for:</span>
                <span className="text-neon-blue">
                  {difficulty === 'easy' ? '0-30 WPM' :
                   difficulty === 'medium' ? '30-50 WPM' :
                   difficulty === 'hard' ? '50-70 WPM' :
                   '70+ WPM'}
                </span>
              </div>

              <div className="mt-4 pt-4 border-t border-neon-blue/20">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Click to start</span>
                  <span className="text-neon-pink group-hover:translate-x-2 transition-transform">
                    →
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Tips */}
      <div className="mt-12 card-glow p-6 rounded-lg animate-slide-up">
        <div className="flex items-start space-x-4">
          <div className="text-3xl">💡</div>
          <div>
            <h4 className="text-xl font-display font-bold text-neon-yellow mb-2">
              Before You Start
            </h4>
            <ul className="space-y-2 text-gray-400 font-body">
              <li className="flex items-center space-x-2">
                <span className="text-neon-green">✓</span>
                <span>Position your fingers on the home row</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-neon-green">✓</span>
                <span>Keep your eyes on the screen, not the keyboard</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-neon-green">✓</span>
                <span>Type at a comfortable pace - accuracy is more important than speed</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DifficultySelector;
