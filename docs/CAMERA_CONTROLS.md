# 🎥 Interactive Camera Controls

Your 3D battle arena now has **full interactive camera controls**! You can rotate, zoom, and pan to view the battle from any angle.

## 🎮 How to Use

### Mouse Controls

#### 🔄 **Rotate Camera** (Left Click + Drag)
- Click and hold the **left mouse button**
- Drag to rotate the camera around the arena
- Orbit around creatures to see them from all sides
- Smooth damping makes movement feel polished

#### 🔍 **Zoom** (Mouse Wheel)
- **Scroll up** to zoom in (get closer)
- **Scroll down** to zoom out (see more)
- Zoom limits: 8 to 25 units from center
- Perfect for dramatic close-ups or tactical overviews

#### 📐 **Pan Camera** (Right Click + Drag)
- Click and hold the **right mouse button**
- Drag to move the camera's focus point
- Useful for adjusting the view without rotating

### Touch Controls (Mobile/Tablet)

#### **Rotate** (One Finger)
- Touch and drag with one finger to rotate

#### **Zoom** (Two Fingers)
- Pinch to zoom out
- Spread to zoom in

#### **Pan** (Two Fingers)
- Touch with two fingers and drag to pan

## 🎯 Camera Limits

### Zoom Distance
- **Minimum**: 8 units (close-up view)
- **Maximum**: 25 units (wide overview)
- Prevents getting too close or too far

### Rotation Angles
- **Vertical limits**: Can't go underground or directly overhead
- **Horizontal**: Full 360° rotation allowed
- **Polar angle range**: 0.3 to 1.87 radians

### Target
- **Focus point**: (0, 2, 0) - center of arena
- Stays locked unless you pan

## ⚙️ Control Settings

### Speed & Sensitivity
- **Rotation speed**: 0.8 (80% sensitivity)
- **Zoom speed**: 1.0 (100% sensitivity)
- **Pan speed**: 0.5 (50% sensitivity)

### Damping
- **Enabled**: Yes
- **Factor**: 0.05
- **Effect**: Smooth, inertial camera movement
- Movement continues briefly after you stop dragging

### Additional Options
- **Screen space panning**: Disabled (pan stays relative to ground)
- **Auto rotate**: Disabled (you have full control)

## 🎨 Best Camera Angles

### Tactical Overview
- **Position**: High and far back
- **How**: Zoom out and rotate to top-down view
- **Use**: See the entire arena and both creatures

### Cinematic View
- **Position**: Low angle, close zoom
- **How**: Zoom in and rotate to low perspective
- **Use**: Dramatic attack animations

### Side View
- **Position**: Level with creatures
- **How**: Rotate 90° from starting position
- **Use**: See creature details and profiles

### Action Shot
- **Position**: Behind player creature
- **How**: Rotate to face opponent
- **Use**: First-person battle perspective

## 💡 Tips & Tricks

### Smooth Orbiting
1. Start dragging slowly
2. The damping will smooth your movement
3. Let go to coast to a stop

### Quick Reset
- Refresh the page to return to default view
- Or manually rotate/zoom back

### Finding the Best Angle
- Rotate around completely (360°)
- Try different zoom levels
- Experiment with high and low angles

### During Attacks
- Zoom in for dramatic impact
- Rotate to see particle effects from all sides
- Watch creatures lunge from different angles

### Performance
- If laggy, zoom out slightly
- Fewer polygons visible = better performance
- Smooth damping uses minimal resources

## 🔧 Technical Details

### Implementation
- **Library**: THREE.OrbitControls
- **Version**: Three.js r128
- **Damping**: Enabled with 0.05 factor
- **Update frequency**: Every frame (60 FPS)

### Control Modes
- **Rotate**: Enabled
- **Zoom**: Enabled
- **Pan**: Enabled
- **Auto-rotate**: Disabled
- **Screen panning**: Disabled

### Event Listeners
- Mouse events on canvas element
- Touch events for mobile
- Scroll events for zoom
- Context menu disabled for right-click pan

## 🎬 Use Cases

### Showcasing Creatures
- Rotate to show off 3D models
- Zoom in to see eyes and features
- Pan to focus on specific creature

### Analyzing Battles
- Top-down view for strategy
- Side view to see attacks clearly
- Close-up to watch HP changes

### Content Creation
- Find dramatic camera angles
- Capture cool moments
- Create cinematic battle videos

### Exploration
- Check out arena environments
- See lighting from different angles
- Discover details in 3D models

## 📱 Mobile Experience

### Optimized for Touch
- Natural pinch-to-zoom
- Smooth one-finger rotation
- Two-finger panning

### Performance
- Touch events optimized
- No lag on modern devices
- Smooth 30-60 FPS

### Tips for Mobile
- Use two fingers sparingly (pan)
- One finger is usually enough
- Pinch zoom is fastest

## 🐛 Troubleshooting

### Controls not responding?
- Ensure JavaScript is enabled
- Check browser console for errors
- Try refreshing the page

### Camera jumps or glitches?
- This is normal when limits are reached
- Zoom out if stuck
- Refresh to reset

### Laggy camera movement?
- Close other browser tabs
- Lower damping factor in code
- Zoom out for fewer polygons

### Can't see creatures?
- You might be too close or far
- Scroll to zoom
- Refresh to reset view

### Right-click menu appearing?
- Context menu is disabled in 3D canvas
- If it appears, click outside and try again

## 🚀 Advanced Customization

Want to modify the controls? Edit `scene3d.js`:

### Change Zoom Range
```javascript
this.controls.minDistance = 8;   // Closer
this.controls.maxDistance = 25;  // Farther
```

### Adjust Rotation Speed
```javascript
this.controls.rotateSpeed = 0.8; // Lower = slower
```

### Modify Damping
```javascript
this.controls.dampingFactor = 0.05; // Lower = smoother
```

### Change Target Focus
```javascript
this.controls.target.set(0, 2, 0); // x, y, z
```

### Disable Pan
```javascript
this.controls.enablePan = false;
```

## 🎯 Keyboard Shortcuts (Future)

Coming soon:
- `R` - Reset camera
- `1-9` - Preset camera angles
- `+/-` - Zoom in/out
- Arrow keys - Pan camera

## 🌟 Why Interactive Controls?

### Immersion
- Feel more connected to the battle
- Explore the 3D space
- Personal viewing experience

### Accessibility
- Choose comfortable viewing angle
- Zoom for better visibility
- Pan to focus on important details

### Creativity
- Find unique perspectives
- Create your own cinematic moments
- Discover hidden details

### Control
- You're in charge of the camera
- Adapt to your preferences
- Change view mid-battle

---

**Enjoy exploring your 3D battle arena from every angle!** 🎥🎮✨

*The camera is now your window into the creature battle world - move it however you like!*

