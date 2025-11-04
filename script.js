document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('startButton');
    const stage1 = document.getElementById('stage1');
    const mainTitle = document.getElementById('main-title');
    
    const cakeStage = document.getElementById('cakeStage');
    const showPhotosButton = document.getElementById('showPhotosButton');

    const photoStage = document.getElementById('photoStage');
    const showMessageButton = document.getElementById('showMessageButton');
    const photoGallery = document.querySelector('#photoStage .photo-gallery'); // Select the gallery within its stage

    const messageStage = document.getElementById('messageStage');
    const finalMessageText = document.querySelector('#messageStage .message');
    const finalMessageFrom = document.querySelector('#messageStage .from');

    // --- Confetti Animation (Same as before, updated colors) ---
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let particles = [];
    const particleCount = 100;
    const colors = ["#c9184a", "#ff758f", "#ffb3c1", "#ffffff", "#f5e6e8"]; // Confetti colors

    function Particle(x, y) {
        this.x = x;
        this.y = y;
        this.radius = Math.random() * 5 + 2;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.velocity = { x: (Math.random() - 0.5) * 4, y: Math.random() * 5 + 2 };
        this.opacity = 1;
        this.gravity = 0.05;
    }
    Particle.prototype.draw = function() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.fillStyle = `rgba(${hexToRgb(this.color)}, ${this.opacity})`;
        ctx.fill();
        ctx.closePath();
    };
    Particle.prototype.update = function() {
        this.velocity.y += this.gravity;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.opacity -= 0.005;
        if (this.y > canvas.height || this.opacity <= 0) {
            this.x = Math.random() * canvas.width;
            this.y = -10;
            this.opacity = 1;
            this.velocity = { x: (Math.random() - 0.5) * 4, y: Math.random() * 5 + 2 };
        }
    };
    function hexToRgb(hex) {
        let r=0, g=0, b=0;
        if(hex.length==4){r="0x"+hex[1]+hex[1];g="0x"+hex[2]+hex[2];b="0x"+hex[3]+hex[3];}
        else if(hex.length==7){r="0x"+hex[1]+hex[2];g="0x"+hex[3]+hex[4];b="0x"+hex[5]+hex[6];}
        return `${+r},${+g},${+b}`;
    }
    function initConfetti() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height - canvas.height));
        }
    }
    function animateConfetti() {
        requestAnimationFrame(animateConfetti);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => { particle.update(); particle.draw(); });
    }
    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
    initConfetti(); 
    // --- End Confetti ---

    // --- Helper function for showing/hiding stages ---
    function showStage(stageElement, contentElement = null) {
        // Hide all other stages
        document.querySelectorAll('.stage').forEach(stage => {
            if (stage !== stageElement) {
                stage.classList.add('hidden');
            }
        });

        // Show the target stage
        stageElement.classList.remove('hidden');
        setTimeout(() => { // Small delay to allow 'display: block' to register before transition
            if (contentElement) {
                contentElement.classList.remove('hidden');
                contentElement.classList.add('visible');
            }
            stageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 50);
    }


    // --- Stage 1: Start Button Click (Show Cake) ---
    startButton.addEventListener('click', () => {
        stage1.classList.add('hidden');
        setTimeout(() => {
            stage1.style.display = 'none'; // Completely hide after transition
            mainTitle.classList.remove('hidden'); // Show the main title "Happy Birthday, Purva!"
            showStage(cakeStage); // Show the cake and its button
            animateConfetti(); // Start confetti
        }, 500); // Wait for fade-out transition
    });

    // --- Stage 2: Show Photos Button Click ---
    showPhotosButton.addEventListener('click', () => {
        cakeStage.classList.add('hidden');
        setTimeout(() => {
            cakeStage.style.display = 'none'; // Completely hide after transition
            showStage(photoStage, photoGallery); // Show photo gallery and its button
        }, 500);
    });

    // --- Stage 3: Show Message Button Click ---
    showMessageButton.addEventListener('click', () => {
        photoStage.classList.add('hidden');
        setTimeout(() => {
            photoStage.style.display = 'none'; // Completely hide after transition
            showStage(messageStage); // Show the message stage
            // Delay showing text to make it appear after stage transition
            setTimeout(() => {
                finalMessageText.classList.remove('hidden');
                finalMessageText.classList.add('visible');
                finalMessageFrom.classList.remove('hidden');
                finalMessageFrom.classList.add('visible');
            }, 500); // Adjust delay as needed
        }, 500);
    });

});