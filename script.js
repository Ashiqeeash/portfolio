// Update Dynamic Time (Minute Detail from image)
function updateTime() {
    const timeElement = document.getElementById('current-time');
    if (!timeElement) return;

    const now = new Date();
    const options = { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        hour12: true, 
        timeZoneName: 'short' 
    };
    
    // Formatting to match "07:24:28 AM GMT+7" style
    let timeString = now.toLocaleTimeString('en-US', options);
    // Replace the standard timezone with the custom one from the image for exactness if needed, 
    // or keep it dynamic. Let's keep it dynamic but match the format.
    timeElement.innerText = timeString;
}

setInterval(updateTime, 1000);
updateTime();

// Intersection Observer for any reveal elements (if added later)
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));
