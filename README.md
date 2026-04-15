# Tetris Game

A classic Tetris game implemented in vanilla JavaScript, HTML5 Canvas, and CSS3. Experience the timeless puzzle game with modern features like sound effects, smooth animations, and responsive design.

## 🎮 Features

- **Complete Tetris Gameplay**: All 7 standard Tetromino pieces (I, O, T, S, Z, J, L)
- **Progressive Difficulty**: Increasing speed as you level up (every 10 lines cleared)
- **Score System**: Points for lines cleared and hard drops
- **Sound Effects**: Web Audio API-powered sounds for moves, rotations, line clears, level ups, and game over
- **Visual Effects**: Smooth line clearing animations with explosion effects
- **Next Piece Preview**: See what's coming next
- **Pause/Resume**: Take breaks during gameplay
- **Hard Drop**: Instant drop with spacebar for faster gameplay
- **Responsive Design**: Play on desktop or mobile devices
- **Game Over Detection**: Automatic game end when pieces reach the top

## 🚀 How to Play

### Running the Game
1. Clone or download the repository
2. Open `index.html` in any modern web browser
3. Click "Start Game" to begin
4. No installation or server required - runs entirely in the browser

### Controls
- **← → Arrow Keys**: Move piece left/right
- **↓ Arrow Key**: Soft drop (move down faster)
- **↑ Arrow Key**: Rotate piece clockwise
- **Space Bar**: Hard drop (instant drop to bottom)
- **Start Button**: Start new game or restart
- **Pause Button**: Pause/resume gameplay
- **Sound Button**: Toggle sound effects on/off

## 🎯 Game Mechanics

### Scoring
- **1 Line**: 100 × current level
- **2 Lines**: 200 × current level
- **3 Lines**: 300 × current level
- **4 Lines**: 400 × current level (Tetris!)
- **Hard Drop**: +2 points per cell dropped

### Level Progression
- Level increases every 10 lines cleared
- Drop speed increases with each level
- Maximum drop speed reached at higher levels

### Tetromino Colors
- **I-Piece**: Cyan (#00FFFF)
- **O-Piece**: Yellow (#FFFF00)
- **T-Piece**: Purple (#800080)
- **S-Piece**: Green (#00FF00)
- **Z-Piece**: Red (#FF0000)
- **J-Piece**: Blue (#0000FF)
- **L-Piece**: Orange (#FFA500)

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Structure and canvas elements
- **CSS3**: Styling, animations, and responsive design
- **JavaScript (ES6+)**: Game logic, rendering, and audio
- **HTML5 Canvas**: 2D graphics rendering
- **Web Audio API**: Sound generation and effects

### File Structure
```
tetris/
├── index.html      # Main HTML structure
├── styles.css      # CSS styling and responsive design
└── tetris.js       # Complete game implementation
```

### Key Components

#### Game Board
- 10 columns × 20 rows playing field
- 30×30 pixel blocks
- Collision detection system
- Line clearing mechanics

#### Audio System
- Procedural sound generation
- Multiple sound types (sine, square, sawtooth waves)
- Volume controls and sound toggle
- Sound effects for all game actions

#### Rendering Engine
- Canvas-based graphics
- Real-time piece rendering
- Animation system for line clearing
- Particle effects for explosions

#### Game State Management
- Board state tracking
- Piece positioning and rotation
- Score and statistics
- Game loop with 60 FPS rendering

## 🎨 Visual Design

- **Dark Theme**: Black background with green accents
- **Retro Aesthetic**: Classic Tetris color scheme
- **Smooth Animations**: CSS transitions and canvas animations
- **Mobile Responsive**: Adapts to different screen sizes
- **Clean UI**: Minimalist interface with essential information

## 🔧 Browser Compatibility

- Modern browsers with HTML5 Canvas support
- Web Audio API support (fallback handling included)
- Tested on Chrome, Firefox, Safari, and Edge
- Mobile browsers supported

## 📱 Mobile Support

The game includes responsive design for mobile devices:
- Touch controls (tap areas for movement)
- Scaled UI elements
- Optimized layout for smaller screens
- Maintains full functionality on mobile

## 🎵 Audio Features

- **Move Sounds**: Short tones for piece movement
- **Rotate Sounds**: Distinct sound for rotations
- **Line Clear**: Musical chord progression
- **Level Up**: Ascending notes
- **Game Over**: Descending melody
- **Hard Drop**: Deep bass tone
- **Master Volume**: Adjustable sound levels
- **Toggle Control**: Easy sound on/off

## 🚀 Future Enhancements

Potential improvements for future versions:
- High score persistence (localStorage)
- Multiple game modes (Sprint, Marathon, Zen)
- Customizable controls
- Theme selection
- Multiplayer support
- Mobile app versions
- Advanced scoring systems

## 📄 License

This project is open source. Feel free to use, modify, and distribute the code.

## 🎮 Enjoy Playing!

Challenge yourself to achieve higher scores and reach new levels. Can you get that perfect Tetris? 🧩✨