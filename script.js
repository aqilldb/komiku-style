// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Music Player Functionality
    const musicPlayer = document.getElementById('music-player');
    const mainContent = document.getElementById('main-content');
    const enterBtn = document.getElementById('enter-btn');
    const skipBtn = document.getElementById('skip-btn');
    const playBtn = document.getElementById('play-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressContainer = document.getElementById('progress-container');
    const currentTimeEl = document.getElementById('current-time');
    const totalTimeEl = document.getElementById('total-time');
    const volumeSlider = document.getElementById('volume-slider');
    const volumeLevel = document.getElementById('volume-level');
    const loadingText = document.getElementById('loading-text');
    const audio = document.getElementById('background-music');
    
    let isPlaying = false;
    let isMusicLoaded = false;
    
    // Format time as MM:SS
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
    
    // Update progress bar
    function updateProgress() {
        const { duration, currentTime } = audio;
        if (duration) {
            const progressPercent = (currentTime / duration) * 100;
            progressBar.style.width = `${progressPercent}%`;
            currentTimeEl.textContent = formatTime(currentTime);
        }
    }
    
    // Set progress bar on click
    function setProgress(e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        
        audio.currentTime = (clickX / width) * duration;
    }
    
    // Set volume
    function setVolume(e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const volume = clickX / width;
        
        audio.volume = volume;
        volumeLevel.style.width = `${volume * 100}%`;
    }
    
    // Toggle play/pause
    function togglePlay() {
        if (!isMusicLoaded) return;
        
        if (isPlaying) {
            audio.pause();
            playBtn.textContent = '▶';
        } else {
            audio.play();
            playBtn.textContent = '⏸';
        }
        isPlaying = !isPlaying;
    }
    
    // Enter portfolio
    function enterPortfolio() {
        musicPlayer.classList.add('hidden');
        setTimeout(() => {
            mainContent.classList.add('visible');
        }, 800);
    }
    
    // Skip animation
    function skipAnimation() {
        if (isPlaying) {
            audio.pause();
        }
        musicPlayer.classList.add('hidden');
        setTimeout(() => {
            mainContent.classList.add('visible');
        }, 800);
    }
    
    // Event Listeners for music player
    playBtn.addEventListener('click', togglePlay);
    enterBtn.addEventListener('click', enterPortfolio);
    skipBtn.addEventListener('click', skipAnimation);
    progressContainer.addEventListener('click', setProgress);
    volumeSlider.addEventListener('click', setVolume);
    
    // Audio event listeners
    audio.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(audio.duration);
        isMusicLoaded = true;
        loadingText.textContent = "Music loaded! Click play to start";
    });
    
    audio.addEventListener('timeupdate', updateProgress);
    
    audio.addEventListener('ended', () => {
        isPlaying = false;
        playBtn.textContent = '▶';
    });
    
    audio.addEventListener('canplaythrough', () => {
        isMusicLoaded = true;
        loadingText.textContent = "Music ready! Click play to start";
    });
    
    audio.addEventListener('error', () => {
        loadingText.textContent = "Error loading music. Click Enter to continue.";
        isMusicLoaded = false;
    });
    
    // Set initial volume
    audio.volume = 0.7;
    volumeLevel.style.width = '70%';
    
    // Try to load the music automatically
    audio.load();
    
    // Auto-play after a short delay if music is loaded
    setTimeout(() => {
        if (isMusicLoaded) {
            audio.play();
            playBtn.textContent = '⏸';
            isPlaying = true;
            loadingText.textContent = "";
        }
    }, 2000);

    // Navbar functionality
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Active nav link on scroll
    function setActiveNavLink() {
        const scrollPosition = window.scrollY + 100;
        
        // Get all sections
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all links
                navItems.forEach(item => {
                    item.classList.remove('active');
                });
                
                // Add active class to current section's link
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form submission
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // In a real app, you would send this data to a server
            // For this example, we'll just show an alert
            alert(`POW! BAM! Terima kasih ${name}! Pesan Anda telah berhasil dikirim. Saya akan membalas ke ${email} segera.`);
            
            // Reset the form
            this.reset();
        });
    }
    
    // Add comic dots randomly
    function addComicDots() {
        const body = document.querySelector('body');
        const dotCount = 20;
        
        for (let i = 0; i < dotCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('comic-dot');
            
            const size = Math.random() * 6 + 2;
            dot.style.width = `${size}px`;
            dot.style.height = `${size}px`;
            
            dot.style.left = `${Math.random() * 100}vw`;
            dot.style.top = `${Math.random() * 100}vh`;
            
            body.appendChild(dot);
        }
    }

    // Add comic stripes
    function addComicStripes() {
        const body = document.querySelector('body');
        const stripeCount = 6;
        
        for (let i = 0; i < stripeCount; i++) {
            const stripe = document.createElement('div');
            stripe.classList.add('comic-stripe');
            
            stripe.style.width = `${Math.random() * 100 + 50}px`;
            stripe.style.left = `${Math.random() * 100}vw`;
            stripe.style.top = `${Math.random() * 100}vh`;
            
            body.appendChild(stripe);
        }
    }

    // Initialize comic elements
    window.addEventListener('load', function() {
        addComicDots();
        addComicStripes();
    });

    // Set active nav link on scroll
    window.addEventListener('scroll', setActiveNavLink);
    
    // Prevent horizontal scrolling
    window.addEventListener('scroll', function() {
        if (window.scrollX !== 0) {
            window.scrollTo(0, window.scrollY);
        }
    });

    // Ensure no horizontal overflow
    function checkOverflow() {
        const bodyWidth = document.body.scrollWidth;
        const windowWidth = window.innerWidth;
        
        if (bodyWidth > windowWidth) {
            document.body.style.overflowX = 'hidden';
        } else {
            document.body.style.overflowX = 'auto';
        }
    }

    window.addEventListener('resize', checkOverflow);
    window.addEventListener('load', checkOverflow);
});