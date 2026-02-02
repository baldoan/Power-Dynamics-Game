// SCENE RENDERING ENGINE
// Displays realistic office scenes using actual photographs

// Image mapping
const sceneImages = {
    'ceo_office': 'ceo-office.jpg',
    'cfo_office': 'cfo-office.jpg',
    'retail_office': 'retail-office.jpg',
    'merchandising_studio': 'merchandising-studio.jpg',
    'boardroom': 'boardroom.jpg',
    'restaurant': 'restaurant.jpg',
    'board_office': 'board-office.jpg'
};

function drawScene(sceneType) {
    const canvas = document.getElementById('scene-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Get the image filename for this scene
    const imageName = sceneImages[sceneType] || sceneImages['ceo_office'];
    
    // Load and draw the image
    const img = new Image();
    img.onload = function() {
        // Calculate dimensions to cover the canvas while maintaining aspect ratio
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (imgRatio > canvasRatio) {
            // Image is wider than canvas
            drawHeight = canvas.height;
            drawWidth = img.width * (canvas.height / img.height);
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Image is taller than canvas
            drawWidth = canvas.width;
            drawHeight = img.height * (canvas.width / img.width);
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        }
        
        // Draw the image to fill the canvas
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        
        // Add a subtle darkening overlay for better text readability
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    
    // Set image source
    // If you put images in an 'images' subfolder, change this to: 'images/' + imageName
    img.src = imageName;
    
    // Fallback: if image fails to load, draw a simple gradient background
    img.onerror = function() {
        console.warn('Failed to load image: ' + imageName);
        drawFallbackScene(ctx, canvas.width, canvas.height, sceneType);
    };
}

// Fallback scene renderer if images don't load
function drawFallbackScene(ctx, w, h, sceneType) {
    // Create a simple gradient background as fallback
    const gradients = {
        'ceo_office': ['#1a2332', '#0f1419'],
        'cfo_office': ['#1a1f2a', '#0f1216'],
        'retail_office': ['#1f1a2a', '#12101a'],
        'merchandising_studio': ['#2a2a2a', '#1a1a1a'],
        'boardroom': ['#1a1515', '#0a0a0a'],
        'restaurant': ['#2a1f1a', '#1a1410'],
        'board_office': ['#1a1a22', '#0f0f14']
    };
    
    const colors = gradients[sceneType] || ['#1a1a1a', '#0a0a0a'];
    
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[1]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    
    // Add text indicating the scene
    ctx.fillStyle = '#ffffff';
    ctx.font = '24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Image not found: ' + sceneType, w / 2, h / 2);
    ctx.font = '14px Arial';
    ctx.fillText('Place ' + sceneImages[sceneType] + ' in the game folder', w / 2, h / 2 + 30);
}