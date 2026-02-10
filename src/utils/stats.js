/**
 * Calculate Words Per Minute (WPM)
 * @param {number} charactersTyped - Number of characters typed
 * @param {number} timeInSeconds - Time elapsed in seconds
 * @returns {number} WPM score
 */
export const calculateWPM = (charactersTyped, timeInSeconds) => {
  if (timeInSeconds === 0) return 0;
  const minutes = timeInSeconds / 60;
  const words = charactersTyped / 5; // Standard: 5 characters = 1 word
  return Math.round(words / minutes);
};

/**
 * Calculate accuracy percentage
 * @param {number} correctChars - Number of correct characters
 * @param {number} totalChars - Total characters typed
 * @returns {number} Accuracy percentage
 */
export const calculateAccuracy = (correctChars, totalChars) => {
  if (totalChars === 0) return 100;
  return Math.round((correctChars / totalChars) * 100);
};

/**
 * Get performance rating based on WPM
 * @param {number} wpm - Words per minute
 * @returns {object} Rating information
 */
export const getPerformanceRating = (wpm) => {
  if (wpm >= 80) {
    return { 
      rating: 'Expert', 
      color: 'neon-pink', 
      message: 'Outstanding! You type like a pro!',
      icon: '🏆'
    };
  } else if (wpm >= 60) {
    return { 
      rating: 'Advanced', 
      color: 'neon-yellow', 
      message: 'Excellent typing speed!',
      icon: '⭐'
    };
  } else if (wpm >= 40) {
    return { 
      rating: 'Intermediate', 
      color: 'neon-blue', 
      message: 'Good job! Keep practicing!',
      icon: '💪'
    };
  } else if (wpm >= 20) {
    return { 
      rating: 'Beginner', 
      color: 'neon-green', 
      message: 'Nice start! Practice more!',
      icon: '🌟'
    };
  } else {
    return { 
      rating: 'Novice', 
      color: 'text-gray-400', 
      message: 'Keep trying! You will improve!',
      icon: '📝'
    };
  }
};

/**
 * Format time in MM:SS format
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string
 */
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Calculate consistency score based on WPM variation
 * @param {array} wpmHistory - Array of WPM values over time
 * @returns {number} Consistency score (0-100)
 */
export const calculateConsistency = (wpmHistory) => {
  if (wpmHistory.length < 2) return 100;
  
  const avg = wpmHistory.reduce((a, b) => a + b, 0) / wpmHistory.length;
  const variance = wpmHistory.reduce((sum, wpm) => sum + Math.pow(wpm - avg, 2), 0) / wpmHistory.length;
  const stdDev = Math.sqrt(variance);
  
  // Lower standard deviation = higher consistency
  const consistencyScore = Math.max(0, 100 - (stdDev * 2));
  return Math.round(consistencyScore);
};

/**
 * Save test result to localStorage
 * @param {object} result - Test result object
 */
export const saveTestResult = (result) => {
  const results = getTestHistory();
  results.push({
    ...result,
    timestamp: new Date().toISOString()
  });
  
  // Keep only last 50 results
  const recentResults = results.slice(-50);
  localStorage.setItem('typingTestResults', JSON.stringify(recentResults));
};

/**
 * Get test history from localStorage
 * @returns {array} Array of test results
 */
export const getTestHistory = () => {
  const results = localStorage.getItem('typingTestResults');
  return results ? JSON.parse(results) : [];
};

/**
 * Get personal best scores
 * @returns {object} Best scores
 */
export const getPersonalBests = () => {
  const history = getTestHistory();
  
  if (history.length === 0) {
    return {
      bestWPM: 0,
      bestAccuracy: 0,
      totalTests: 0
    };
  }
  
  return {
    bestWPM: Math.max(...history.map(r => r.wpm)),
    bestAccuracy: Math.max(...history.map(r => r.accuracy)),
    totalTests: history.length
  };
};

/**
 * Get average stats from history
 * @returns {object} Average statistics
 */
export const getAverageStats = () => {
  const history = getTestHistory();
  
  if (history.length === 0) {
    return {
      avgWPM: 0,
      avgAccuracy: 0
    };
  }
  
  const totalWPM = history.reduce((sum, r) => sum + r.wpm, 0);
  const totalAccuracy = history.reduce((sum, r) => sum + r.accuracy, 0);
  
  return {
    avgWPM: Math.round(totalWPM / history.length),
    avgAccuracy: Math.round(totalAccuracy / history.length)
  };
};

/**
 * Clear all test history
 */
export const clearHistory = () => {
  localStorage.removeItem('typingTestResults');
};
