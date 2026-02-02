# IMAGE SETUP GUIDE

## Step-by-Step Instructions

### 1. Generate Images with DALL-E

Use the prompts from the main list to generate these 7 images:

1. **ceo-office.jpg** - Modern CEO office with city view
2. **cfo-office.jpg** - CFO office with financial charts
3. **retail-office.jpg** - Retail operations with monitor wall
4. **merchandising-studio.jpg** - Creative studio with mood boards
5. **boardroom.jpg** - Executive boardroom
6. **restaurant.jpg** - Upscale restaurant dinner setting
7. **board-office.jpg** - Board member executive office

### 2. Save Images

**Format:** JPG (recommended) or PNG
**Naming:** Use exact filenames above (case-sensitive)
**Size:** 1920x1080 pixels works best

### 3. File Structure

Choose ONE of these options:

#### OPTION A: Same Folder (Simplest)
```
your-game-folder/
├── index.html
├── game-styles.css
├── game-state.js
├── scene-renderer-images.js  ← Use this instead of scene-renderer.js
├── dialogue-tree.js
├── game-engine.js
├── ceo-office.jpg
├── cfo-office.jpg
├── retail-office.jpg
├── merchandising-studio.jpg
├── boardroom.jpg
├── restaurant.jpg
└── board-office.jpg
```

#### OPTION B: Images Subfolder (Organized)
```
your-game-folder/
├── index.html
├── game-styles.css
├── game-state.js
├── scene-renderer-images.js
├── dialogue-tree.js
├── game-engine.js
└── images/
    ├── ceo-office.jpg
    ├── cfo-office.jpg
    ├── retail-office.jpg
    ├── merchandising-studio.jpg
    ├── boardroom.jpg
    ├── restaurant.jpg
    └── board-office.jpg
```

If using Option B, edit line 34 in `scene-renderer-images.js`:
```javascript
// Change this line:
img.src = imageName;

// To this:
img.src = 'images/' + imageName;
```

### 4. Update index.html

In `index.html`, change this line:
```html
<script src="scene-renderer.js"></script>
```

To this:
```html
<script src="scene-renderer-images.js"></script>
```

### 5. Test the Game

1. Open `index.html` in your browser
2. Images should load automatically
3. If an image fails, you'll see an error message with the filename

---

## Troubleshooting

**Images not showing?**
- Check filenames match exactly (case-sensitive)
- Verify images are in correct folder
- Open browser console (F12) to see errors
- Make sure you updated index.html to use scene-renderer-images.js

**Images look stretched?**
- Use 16:9 aspect ratio (1920x1080 recommended)
- The code automatically scales to fit

**Slow loading?**
- Compress JPG files to under 500KB each
- Use online tools like TinyJPG.com

---

## Alternative: Use Your Own Images

You can use any images you want! Just:
1. Name them according to the scene mapping in scene-renderer-images.js
2. Use appropriate business/office photography
3. Maintain professional aesthetic

---

## Fallback Behavior

If images don't load, the game displays:
- Simple gradient backgrounds
- Error message showing which image is missing
- Game still fully playable

This ensures the game works even without images!