// IcedBone Creator Hub - Main JavaScript

// Initialize Lucide icons when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all Lucide icons
  lucide.createIcons();
  
  // Optional: Check if live on Twitch (you can implement this later with Twitch API)
  // checkIfLive();
});

// Optional function to check if stream is live
// Uncomment and implement when you're ready to connect Twitch API
/*
async function checkIfLive() {
  try {
    const response = await fetch('https://api.twitch.tv/helix/streams?user_login=icebone', {
      headers: {
        'Client-ID': 'YOUR_CLIENT_ID',
        'Authorization': 'Bearer YOUR_ACCESS_TOKEN'
      }
    });
    
    const data = await response.json();
    const isLive = data.data.length > 0;
    
    if (isLive) {
      // Show live indicator
      document.querySelector('.live-indicator').style.display = 'inline-block';
      document.getElementById('twitch-title').textContent = 'Live Now on Twitch';
    }
  } catch (error) {
    console.log('Could not check stream status:', error);
  }
}
*/

// Smooth scroll for anchor links (if you add any navigation)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
