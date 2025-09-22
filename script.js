// CORETISM Minimal Website JavaScript

// === CONFIGURATION - EDIT THESE LINKS ===
const GET_TISM_URL = 'https://pump.fun/coin/C8tymgdt5psc7zDVTB2vo5SPuGGV3ncauXZ8k6Bkpump';  // Change this to your pump.fun link
const TWITISIC_URL = 'https://x.com/i/communities/1970228135867412969/';     // Change this to your X.com link
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initWelcomeScreen();
});

function initWelcomeScreen() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');
    const toggleButton = document.getElementById('toggle-button');
    const video = document.getElementById('background-video');
    
    // Handle toggle button click
    toggleButton.addEventListener('click', function() {
        // Hide welcome screen
        welcomeScreen.classList.add('hidden');
        
        // Show main content
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
            mainContent.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Initialize video with audio
            initVideoWithAudio();
        }, 500);
    });
}

function initVideoWithAudio() {
    const video = document.getElementById('background-video');
    
    if (video) {
        // Enable audio immediately since user clicked
        video.muted = false;
        
        // Ensure video plays
        video.play().catch(e => {
            console.log('Video playback failed:', e);
            // Fallback: try with muted
            video.muted = true;
            video.play().catch(err => {
                console.log('Video playback failed even when muted:', err);
                // Set fallback background
                document.querySelector('.video-background').style.background = '#000000';
            });
        });
        
        // Show popup after 16 seconds
        setTimeout(() => {
            showVideoEndPopup();
        }, 16000);
        
        // Handle video errors
        video.addEventListener('error', function() {
            console.log('Video failed to load');
            document.querySelector('.video-background').style.background = '#000000';
        });
        
        // Optimize for mobile
        if (window.innerWidth <= 768) {
            video.style.objectPosition = 'center center';
        }
    }
}

function showVideoEndPopup() {
    const popup = document.getElementById('video-end-popup');
    const getTismBtn = document.getElementById('get-tism-btn');
    const twitisicBtn = document.getElementById('twitisic-btn');
    const closeBtn = document.getElementById('popup-close');
    
    // Show popup
    popup.style.display = 'flex';
    setTimeout(() => {
        popup.classList.add('show');
    }, 50);
    
    // Add button event listeners
    getTismBtn.addEventListener('click', function() {
        handleGetTism();
    });
    
    twitisicBtn.addEventListener('click', function() {
        handleTwitisic();
    });
    
    closeBtn.addEventListener('click', function() {
        restartVideo();
    });
    
    // Close popup when clicking outside
    popup.addEventListener('click', function(e) {
        if (e.target === popup) {
            restartVideo();
        }
    });
}

function handleGetTism() {
    // Open the get tism link in a new tab
    window.open(GET_TISM_URL, '_blank');
    console.log('Get Tism clicked - opening:', GET_TISM_URL);
}

function handleTwitisic() {
    // Open the twitisic link in a new tab
    window.open(TWITISIC_URL, '_blank');
    console.log('Twitisic clicked - opening:', TWITISIC_URL);
}

function restartVideo() {
    const popup = document.getElementById('video-end-popup');
    const video = document.getElementById('background-video');
    
    // Hide popup
    popup.classList.remove('show');
    setTimeout(() => {
        popup.style.display = 'none';
    }, 500);
    
    // Restart video
    if (video) {
        video.currentTime = 0;
        video.play().catch(e => {
            console.log('Video restart failed:', e);
        });
    }
}

// Prevent context menu on video
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'VIDEO') {
        e.preventDefault();
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    const video = document.getElementById('background-video');
    if (video && window.innerWidth <= 768) {
        video.style.objectPosition = 'center center';
    }
});

// Console message
console.log('coretism.');
