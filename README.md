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
- **Mobile Touch Controls**: Full gesture support (tap, swipe, double-tap) for mobile gameplay
- **Game Over Detection**: Automatic game end when pieces reach the top

## 🚀 How to Play

### Running the Game
1. Clone or download the repository
2. Open `index.html` in any modern web browser
3. Click "Start Game" to begin
4. No installation or server required - runs entirely in the browser

### Controls

#### Desktop Controls
- **← → Arrow Keys**: Move piece left/right
- **↓ Arrow Key**: Soft drop (move down faster)
- **↑ Arrow Key**: Rotate piece clockwise
- **Space Bar**: Hard drop (instant drop to bottom)

#### Mobile/Touch Controls
- **Tap**: Rotate piece clockwise
- **Swipe Left**: Move piece left
- **Swipe Right**: Move piece right
- **Swipe Down**: Hard drop (instant drop to bottom)

#### Universal Controls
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

The game is fully optimized for mobile devices with intuitive touch controls:

### Mobile Features
- **Responsive Design**: Layout adapts to mobile screen sizes
- **Touch Controls**: Natural gesture-based gameplay
- **Optimized UI**: Larger touch targets and mobile-friendly interface
- **No App Required**: Runs directly in mobile browsers
- **Cross-Platform**: Works on iOS Safari, Chrome Mobile, Firefox Mobile, and other modern mobile browsers

### Mobile Controls Guide
- **Single Tap**: Rotate the current Tetromino piece clockwise
- **Swipe Left/Right**: Move the piece horizontally
- **Swipe Down**: Perform a hard drop (instantly drop piece to bottom)
- **Start/Pause/Sound Buttons**: Touch-friendly buttons for game control

### Mobile Optimizations
- **Touch Action Prevention**: Eliminates unwanted scrolling and zooming
- **Minimum Touch Targets**: 44px minimum button size for accessibility
- **Text Selection Disabled**: Prevents accidental text selection during gameplay
- **Responsive Layout**: Game board and UI adapt to different screen orientations

## 🎵 Audio Features

- **Move Sounds**: Short tones for piece movement
- **Rotate Sounds**: Distinct sound for rotations
- **Line Clear**: Musical chord progression
- **Level Up**: Ascending notes
- **Game Over**: Descending melody
- **Hard Drop**: Deep bass tone
- **Master Volume**: Adjustable sound levels (0.5 default)
- **Toggle Control**: Easy sound on/off
- **Auto-Resume**: Audio automatically enables after first user interaction (browser requirement)
- **Modern Browser Support**: Handles suspended audio contexts in Chrome, Firefox, Safari, and Edge

## 🚀 Future Enhancements

Potential improvements for future versions:
- High score persistence (localStorage)
- Multiple game modes (Sprint, Marathon, Zen)
- Customizable controls
- Theme selection
- Multiplayer support
- Advanced scoring systems

## 🔊 Audio Troubleshooting

**Sound not working?**
- Audio automatically enables after your first interaction with the page (click, key press, or touch)
- Click the sound toggle button (🔊/🔇) if sound is still not working
- Check browser settings - some browsers block autoplay audio
- Sound requires Web Audio API support (most modern browsers have this)

## 📄 License

This project is open source. Feel free to use, modify, and distribute the code.

## Repository
[Link](https://github.com/lsalez/tetris)
Luis Salez.