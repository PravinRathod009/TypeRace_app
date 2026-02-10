import React from 'react';
import { TrendingUp, Target, Award, Calendar, BarChart3, Trash2 } from 'lucide-react';
import { getTestHistory, getPersonalBests, getAverageStats, clearHistory } from '../utils/stats';
import { formatTime } from '../utils/stats';

const Statistics = () => {
  const [history, setHistory] = React.useState([]);
  const [personalBests, setPersonalBests] = React.useState({});
  const [averageStats, setAverageStats] = React.useState({});

  React.useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    setHistory(getTestHistory());
    setPersonalBests(getPersonalBests());
    setAverageStats(getAverageStats());
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all test history? This cannot be undone.')) {
      clearHistory();
      loadStats();
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-5xl font-display font-black neon-text-blue mb-2">
          Your Statistics
        </h2>
        <p className="text-xl font-body text-gray-400">
          Track your progress and improvement over time
        </p>
      </div>

      {/* Personal Bests */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card-glow p-6 rounded-lg text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TrendingUp className="w-6 h-6 text-neon-pink" />
            <h3 className="text-lg font-display text-gray-400 uppercase">Best WPM</h3>
          </div>
          <div className="text-5xl font-display font-bold neon-text-pink mb-2">
            {personalBests.bestWPM || 0}
          </div>
          <div className="text-sm text-gray-500">Words Per Minute</div>
        </div>

        <div className="card-glow p-6 rounded-lg text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Target className="w-6 h-6 text-neon-green" />
            <h3 className="text-lg font-display text-gray-400 uppercase">Best Accuracy</h3>
          </div>
          <div className="text-5xl font-display font-bold neon-text-green mb-2">
            {personalBests.bestAccuracy || 0}%
          </div>
          <div className="text-sm text-gray-500">Correct Keystrokes</div>
        </div>

        <div className="card-glow p-6 rounded-lg text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Award className="w-6 h-6 text-neon-yellow" />
            <h3 className="text-lg font-display text-gray-400 uppercase">Total Tests</h3>
          </div>
          <div className="text-5xl font-display font-bold text-neon-yellow mb-2">
            {personalBests.totalTests || 0}
          </div>
          <div className="text-sm text-gray-500">Tests Completed</div>
        </div>
      </div>

      {/* Average Stats */}
      <div className="card-glow p-6 rounded-lg">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-6 h-6 text-neon-blue" />
            <h3 className="text-2xl font-display font-bold text-neon-blue">
              Average Performance
            </h3>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 bg-dark-700 rounded-lg border border-neon-blue/30">
            <div className="text-sm text-gray-400 mb-2">Average WPM</div>
            <div className="text-4xl font-display font-bold text-white">
              {averageStats.avgWPM || 0}
            </div>
          </div>
          <div className="p-4 bg-dark-700 rounded-lg border border-neon-green/30">
            <div className="text-sm text-gray-400 mb-2">Average Accuracy</div>
            <div className="text-4xl font-display font-bold text-white">
              {averageStats.avgAccuracy || 0}%
            </div>
          </div>
        </div>
      </div>

      {/* Test History */}
      <div className="card-glow p-6 rounded-lg">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Calendar className="w-6 h-6 text-neon-green" />
            <h3 className="text-2xl font-display font-bold text-neon-green">
              Recent Tests
            </h3>
          </div>
          {history.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="flex items-center space-x-2 px-4 py-2 border-2 border-neon-pink text-neon-pink rounded-lg hover:bg-neon-pink hover:text-dark-900 transition-colors font-body"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear History</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4 opacity-50">📊</div>
            <p className="text-xl text-gray-400 font-body">
              No test history yet. Complete a test to see your stats!
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-neon-blue/30">
                  <th className="text-left py-3 px-4 font-display text-neon-blue uppercase text-sm">Date</th>
                  <th className="text-center py-3 px-4 font-display text-neon-blue uppercase text-sm">WPM</th>
                  <th className="text-center py-3 px-4 font-display text-neon-blue uppercase text-sm">Accuracy</th>
                  <th className="text-center py-3 px-4 font-display text-neon-blue uppercase text-sm">Time</th>
                  <th className="text-center py-3 px-4 font-display text-neon-blue uppercase text-sm">Difficulty</th>
                  <th className="text-center py-3 px-4 font-display text-neon-blue uppercase text-sm">Errors</th>
                </tr>
              </thead>
              <tbody>
                {history.slice().reverse().slice(0, 20).map((test, index) => (
                  <tr 
                    key={index} 
                    className="border-b border-neon-blue/10 hover:bg-dark-700/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-gray-300 font-body text-sm">
                      {formatDate(test.timestamp)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-display font-bold text-lg ${
                        test.wpm >= 60 ? 'text-neon-pink' :
                        test.wpm >= 40 ? 'text-neon-yellow' :
                        'text-neon-blue'
                      }`}>
                        {test.wpm}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-display font-bold text-lg ${
                        test.accuracy >= 95 ? 'text-neon-green' :
                        test.accuracy >= 85 ? 'text-neon-blue' :
                        'text-neon-yellow'
                      }`}>
                        {test.accuracy}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center text-gray-300 font-mono">
                      {formatTime(test.time)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="difficulty-badge text-xs border-neon-blue text-neon-blue capitalize">
                        {test.difficulty}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-body text-neon-pink">
                      {test.errors}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Tips Section */}
      <div className="card-glow p-6 rounded-lg bg-gradient-to-r from-dark-800 to-dark-700">
        <h3 className="text-2xl font-display font-bold text-neon-yellow mb-4">
          💡 Tips to Improve
        </h3>
        <ul className="space-y-3 text-gray-300 font-body">
          <li className="flex items-start space-x-3">
            <span className="text-neon-green">▸</span>
            <span>Practice regularly - consistency is key to improvement</span>
          </li>
          <li className="flex items-start space-x-3">
            <span className="text-neon-green">▸</span>
            <span>Focus on accuracy first, speed will come naturally</span>
          </li>
          <li className="flex items-start space-x-3">
            <span className="text-neon-green">▸</span>
            <span>Use proper finger placement and technique</span>
          </li>
          <li className="flex items-start space-x-3">
            <span className="text-neon-green">▸</span>
            <span>Take breaks to avoid fatigue and maintain performance</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Statistics;
