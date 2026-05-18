// 1. DUAL SLIDING FORM TRANSITIONS
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

// Canvas Speed state variables
let particleSpeedMultiplier = 1;
let activeGlowColor = 'blue'; // blue (SignIn), pink (SignUp)

signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
    // Trigger sudden speed burst and color shift in canvas particles
    particleSpeedMultiplier = 4;
    activeGlowColor = 'pink';
    setTimeout(() => { particleSpeedMultiplier = 1; }, 850);
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
    // Trigger sudden speed burst and color shift in canvas particles
    particleSpeedMultiplier = 4;
    activeGlowColor = 'blue';
    setTimeout(() => { particleSpeedMultiplier = 1; }, 850);
});

// Mobile Toggles
const mobileToSignUp = document.getElementById('mobileToSignUp');
const mobileToSignIn = document.getElementById('mobileToSignIn');

if (mobileToSignUp) {
    mobileToSignUp.addEventListener('click', (e) => {
        e.preventDefault();
        container.classList.add("right-panel-active");
        particleSpeedMultiplier = 4;
        activeGlowColor = 'pink';
        setTimeout(() => { particleSpeedMultiplier = 1; }, 850);
    });
}

if (mobileToSignIn) {
    mobileToSignIn.addEventListener('click', (e) => {
        e.preventDefault();
        container.classList.remove("right-panel-active");
        particleSpeedMultiplier = 4;
        activeGlowColor = 'blue';
        setTimeout(() => { particleSpeedMultiplier = 1; }, 850);
    });
}


// 2. COSMIC CANVAS ANIMATION ENGINE (TOP 1% DESIGNER)
const canvas = document.getElementById('cosmic-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let mouse = { x: null, y: null, radius: 140 };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

// Particle Struct
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.size = Math.random() * 2 + 1;
    }

    update() {
        // Move particle with multipliers
        this.x += this.vx * particleSpeedMultiplier;
        this.y += this.vy * particleSpeedMultiplier;

        // Border Bounce
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

        // Mouse Attraction/Repulsion physics
        if (mouse.x !== null && mouse.y !== null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                let force = (mouse.radius - distance) / mouse.radius;
                this.x -= dx / distance * force * 0.95;
                this.y -= dy / distance * force * 0.95;
            }
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = activeGlowColor === 'pink' ? 'rgba(217, 70, 239, 0.45)' : 'rgba(139, 92, 246, 0.45)';
        ctx.fill();
    }
}

// Seed Particles
function initParticles() {
    particles = [];
    const count = Math.min(100, Math.floor((canvas.width * canvas.height) / 11000));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}
initParticles();
window.addEventListener('resize', initParticles);

// Connect Particles with vector webs
function connectParticles() {
    let maxDistance = 115;
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            let dx = particles[i].x - particles[j].x;
            let dy = particles[i].y - particles[j].y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxDistance) {
                let alpha = (maxDistance - dist) / maxDistance * 0.16;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                
                // Color based on active state fuchsia/blue
                if (activeGlowColor === 'pink') {
                    ctx.strokeStyle = `rgba(217, 70, 239, ${alpha})`;
                } else {
                    ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
                }
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }
}

// Main Canvas Render loop
function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background nebula gradients dynamically moving
    let time = Date.now() * 0.00045;
    let xOffset = Math.sin(time) * 100;
    let yOffset = Math.cos(time) * 80;

    let radGlow = ctx.createRadialGradient(
        canvas.width / 2 + xOffset, canvas.height / 2 + yOffset, 10,
        canvas.width / 2 + xOffset, canvas.height / 2 + yOffset, Math.max(canvas.width, canvas.height) * 0.65
    );
    
    if (activeGlowColor === 'pink') {
        radGlow.addColorStop(0, 'rgba(217, 70, 239, 0.09)');
        radGlow.addColorStop(0.5, 'rgba(108, 43, 217, 0.05)');
    } else {
        radGlow.addColorStop(0, 'rgba(59, 130, 246, 0.09)');
        radGlow.addColorStop(0.5, 'rgba(108, 43, 217, 0.05)');
    }
    radGlow.addColorStop(1, 'rgba(7, 4, 14, 0)');
    
    ctx.fillStyle = radGlow;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update & Draw Particles
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    connectParticles();

    requestAnimationFrame(animateCanvas);
}
animateCanvas();


// 3. EYE PASSWORD VISIBILITY REVEALERS
function wireVisibilityToggle(toggleId, inputId) {
    const toggle = document.getElementById(toggleId);
    const input = document.getElementById(inputId);
    
    if (toggle && input) {
        toggle.addEventListener('click', () => {
            if (input.type === 'password') {
                input.type = 'text';
                toggle.classList.remove('fa-eye-slash');
                toggle.classList.add('fa-eye');
            } else {
                input.type = 'password';
                toggle.classList.remove('fa-eye');
                toggle.classList.add('fa-eye-slash');
            }
        });
    }
}
wireVisibilityToggle('toggleRegPassword', 'regPassword');
wireVisibilityToggle('toggleLoginPassword', 'loginPassword');


// 4. PASSWORD STRENGTH ENTROPY SCANNER
const regPasswordInput = document.getElementById('regPassword');
const strengthContainer = document.getElementById('strengthContainer');
const strengthLabel = document.getElementById('strengthLabel');

if (regPasswordInput) {
    regPasswordInput.addEventListener('input', () => {
        const val = regPasswordInput.value;
        let score = 0;
        
        if (val.length === 0) {
            strengthContainer.className = 'strength-container';
            strengthLabel.textContent = 'Enter a password';
            return;
        }

        // Calculations
        if (val.length >= 8) score++;
        if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
        if (/[0-9]/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;

        // Strength styling allocation
        if (score <= 1) {
            strengthContainer.className = 'strength-container strength-weak';
            strengthLabel.textContent = 'Weak / Vulnerable';
        } else if (score === 2 || score === 3) {
            strengthContainer.className = 'strength-container strength-medium';
            strengthLabel.textContent = 'Medium / Fair';
        } else if (score >= 4) {
            strengthContainer.className = 'strength-container strength-strong';
            strengthLabel.textContent = 'Strong & Secure';
        }
    });
}


// 5. AUTHENTICATION SUCCESS SEQUENCE
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');
const authLoader = document.getElementById('authLoader');
const loaderSpinner = document.getElementById('loaderSpinner');
const successCheckmark = document.getElementById('successCheckmark');
const loaderStatus = document.getElementById('loaderStatus');

function runSimulatedAuth(event, statusTextPrefix) {
    event.preventDefault();

    // Trigger transition display
    authLoader.classList.add('active');
    loaderSpinner.style.display = 'block';
    successCheckmark.classList.remove('active');
    
    // Step 1: Initial Handshake
    loaderStatus.textContent = "Connecting to Secure Hub...";
    
    // Step 2: Validate Encryption
    setTimeout(() => {
        loaderStatus.textContent = "Verifying biometric hashes...";
        
        // Dynamic canvas speed burst during simulated confirmation
        particleSpeedMultiplier = 6;
        setTimeout(() => { particleSpeedMultiplier = 1; }, 500);
    }, 1100);

    // Step 3: Success Checkmark Trigger
    setTimeout(() => {
        loaderSpinner.style.display = 'none';
        successCheckmark.classList.add('active');
        loaderStatus.textContent = `${statusTextPrefix} Success!`;
        loaderStatus.style.color = '#10b981';
        
        // Glow effect pulse on success
        authLoader.style.boxShadow = 'inset 0 0 50px rgba(16, 185, 129, 0.15)';
    }, 2200);

    // Step 4: Scale Out and Transition to Portal
    setTimeout(() => {
        container.style.transform = 'scale(0.9) translateY(30px)';
        container.style.opacity = '0';
        container.style.transition = 'all 0.5s cubic-bezier(0.77, 0, 0.175, 1)';
        document.body.style.background = '#06040a';
        document.body.style.transition = 'background 0.5s ease';
    }, 3000);

    // Step 5: Redirection
    setTimeout(() => {
        window.location.href = "discover.html";
    }, 3500);
}

if (signInForm) {
    signInForm.addEventListener('submit', (e) => runSimulatedAuth(e, 'Sign In'));
}
if (signUpForm) {
    signUpForm.addEventListener('submit', (e) => runSimulatedAuth(e, 'Registration'));
}
