# TypeRacer Pro - Typing Speed Manager

A retro-arcade themed typing speed test application built with React. Test your typing speed, track your progress, and improve your skills with multiple difficulty levels!

![TypeRacer Pro](https://img.shields.io/badge/TypeRacer-Pro-ff006e?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-00f5ff?style=for-the-badge)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-00ff41?style=for-the-badge)

## ✨ Features

### 🎮 Retro-Arcade Design
- **Neon aesthetics** with pink, blue, and green color scheme
- **Scanline effects** and grid background for authentic retro feel
- **Smooth animations** and glitch effects
- **Glow effects** and neon borders throughout

### ⌨️ Typing Test
- **Real-time WPM calculation** - See your words per minute as you type
- **Live accuracy tracking** - Monitor your keystroke accuracy
- **Progress bar** - Visual feedback on test completion
- **Color-coded feedback** - Green for correct, pink for errors
- **Timer** - Track how long you've been typing

### 🎯 Multiple Difficulty Levels
1. **Beginner (Easy)** 🌱
   - Simple words and common phrases
   - Recommended for 0-30 WPM

2. **Intermediate (Medium)** ⚡
   - Longer sentences with varied vocabulary
   - Recommended for 30-50 WPM

3. **Advanced (Hard)** 🔥
   - Complex sentences and technical terms
   - Recommended for 50-70 WPM

4. **Expert** 💎
   - Highly challenging academic language
   - Recommended for 70+ WPM

### 📊 Comprehensive Statistics
- **Personal Bests** - Track your highest WPM and accuracy
- **Test History** - View your last 20 tests with detailed info
- **Average Performance** - See your average WPM and accuracy
- **Performance Breakdown** - Visual progress bars
- **Exportable Data** - All stats saved in localStorage

### 🏆 Performance Ratings
- **Novice** - Under 20 WPM
- **Beginner** - 20-39 WPM
- **Intermediate** - 40-59 WPM
- **Advanced** - 60-79 WPM
- **Expert** - 80+ WPM

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project folder**
   ```bash
   cd typing-speed-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

Production files will be in the `dist` directory.

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── DifficultySelector.jsx   # Choose difficulty level
│   ├── TypingTest.jsx           # Main typing test component
│   ├── Results.jsx              # Test results display
│   └── Statistics.jsx           # Stats and history view
├── data/
│   └── textSamples.js           # Text samples for each difficulty
├── utils/
│   └── stats.js                 # Statistics calculations
├── styles/
│   └── global.css               # Global styles and animations
├── App.jsx                      # Main app component
└── main.jsx                     # Entry point
```

## 🎨 Design System

### Color Palette
- **Neon Pink**: `#ff006e` - Primary accent, errors
- **Neon Blue**: `#00f5ff` - Secondary accent, UI elements
- **Neon Green**: `#00ff41` - Success, correct typing
- **Neon Yellow**: `#ffbe0b` - Warnings, highlights
- **Neon Purple**: `#8338ec` - Special effects
- **Dark Background**: `#0a0e27` to `#1a1f3a` - Gradient background

### Typography
- **Display Font**: Orbitron (headings, stats)
- **Body Font**: Rajdhani (UI text)
- **Mono Font**: Courier Prime (typing area)

### Key Animations
- `glow` - Pulsing neon glow effect
- `slide-up` - Entrance animation
- `fade-in` - Opacity transition
- `bounce-in` - Elastic entrance
- `typing` - Blinking cursor

## 🎯 How to Use

### Starting a Test
1. Click "Start Typing Test" from the home screen
2. Select your preferred difficulty level
3. Click in the text area or press "Start Test"
4. Begin typing the displayed text

### During the Test
- Type the text exactly as shown
- Correct characters appear in **green**
- Errors appear in **pink**
- Watch your WPM and accuracy update in real-time
- Progress bar shows completion status

### After the Test
- View detailed results including WPM, accuracy, time
- See performance breakdown with visual indicators
- Choose to retry or return to main menu
- Results automatically saved to your history

### Viewing Statistics
- Click "Stats" in the navigation
- View personal bests (highest WPM and accuracy)
- Check average performance across all tests
- Browse test history with sortable data
- Clear history if desired

## 💾 Data Storage

All test results are stored locally in your browser using `localStorage`:
- Test history (last 50 tests)
- Personal best scores
- Average statistics

Data persists across sessions and browser refreshes.

## 🎮 Keyboard Shortcuts

- **Focus Input**: Click in text area or press START
- **Restart Test**: Click RESET button
- **Clear Mistakes**: Backspace works normally

## 📊 Statistics Explained

### WPM (Words Per Minute)
- Standard calculation: characters ÷ 5 ÷ minutes
- Industry standard typing speed metric
- Updated in real-time during typing

### Accuracy
- Percentage of correct keystrokes
- `(correct characters ÷ total typed) × 100`
- Factors in all typing errors

### Consistency
- Based on variation in typing speed
- Lower variation = higher consistency
- Calculated from WPM history

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  neon: {
    pink: '#ff006e',  // Change to your color
    blue: '#00f5ff',
    // ...
  }
}
```

### Adding Text Samples
Edit `src/data/textSamples.js`:
```javascript
export const textSamples = {
  easy: [
    "Your new easy text here",
    // Add more...
  ],
  // ...
}
```

### Modifying Difficulty Names
Edit `src/data/textSamples.js`:
```javascript
export const difficultyDescriptions = {
  easy: {
    name: "Your Custom Name",
    // ...
  }
}
```

## 🏗️ Built With

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library
- **LocalStorage API** - Data persistence

## 📈 Performance Tips

### Improving Your Typing Speed
1. **Practice regularly** - Consistency is key
2. **Focus on accuracy first** - Speed will follow naturally
3. **Use proper finger placement** - Home row technique
4. **Don't look at keyboard** - Train muscle memory
5. **Take breaks** - Avoid fatigue

### App Performance
- Lightweight bundle size
- Fast load times with Vite
- Optimized re-renders
- No external API calls
- Offline-capable

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Change port in vite.config.js
server: {
  port: 3001  // Use different port
}
```

### Stats Not Saving
- Check browser localStorage is enabled
- Clear browser cache and reload
- Check browser console for errors

### Typing Not Registering
- Click in the text input area
- Ensure input field has focus
- Check browser console for errors

## 🌟 Features Roadmap

- [ ] Multiplayer mode
- [ ] Global leaderboard
- [ ] Custom text input
- [ ] Keyboard heat map
- [ ] Sound effects
- [ ] Achievement system
- [ ] Export stats to CSV
- [ ] Dark/Light theme toggle
- [ ] Mobile touch typing support
- [ ] Social sharing

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- Additional text samples
- New difficulty levels
- UI/UX enhancements
- Performance optimizations
- Bug fixes

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Acknowledgments

- Inspired by classic typing games
- Retro arcade aesthetic design
- Built for typing enthusiasts worldwide

## 📞 Support

For bugs, feature requests, or questions:
- Check existing documentation
- Review browser console
- Ensure all dependencies are installed

---

**Made with ⌨️ and ❤️ using React & Tailwind CSS**

**Happy Typing! 🚀**
