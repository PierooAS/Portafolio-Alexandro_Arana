// =========================================
// 1. LOADING SCREEN
// =========================================
document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loading-screen');
    const progressBar = document.querySelector('.progress-bar-fill');
    const loadPercent = document.getElementById('load-percent');
    const loadStatus = document.getElementById('load-status');
    
    const statuses = [
        'Initializing...',
        'Loading modules...',
        'Compiling portfolio...',
        'Optimizing assets...',
        'Ready!'
    ];
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = progress + '%';
        loadPercent.textContent = Math.floor(progress) + '%';
        
        const statusIndex = Math.floor(progress / 20);
        loadStatus.textContent = statuses[Math.min(statusIndex, statuses.length - 1)];
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    loadingScreen.remove();
                    // Asegurar que estamos en el inicio
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 500);
            }, 500);
        }
    }, 200);
});

// =========================================
// 2. SCROLL PROGRESS BAR
// =========================================
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    document.getElementById('scroll-progress').style.width = scrollPercent + '%';
});

// =========================================
// 3. NAVBAR INTELIGENTE
// =========================================
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.style.top = '-80px';
    } else {
        navbar.style.top = '0';
    }
    lastScrollTop = scrollTop;
});

// =========================================
// 4. THREE.JS PARTICLES BACKGROUND
// =========================================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById('particles-canvas'),
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 5;

// Crear partículas
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.005,
    color: 0x64ffda,
    transparent: true,
    opacity: 0.8
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Animación
function animateParticles() {
    requestAnimationFrame(animateParticles);
    particlesMesh.rotation.y += 0.0005;
    particlesMesh.rotation.x += 0.0003;
    renderer.render(scene, camera);
}

animateParticles();

// Responsive
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// =========================================
// 5. TYPING EFFECT (Hero)
// =========================================
const textElement = document.getElementById('typing-effect');
const phrases = ['Modernización Legacy.', 'Desarrollo Backend.', 'Integración AWS Cloud.', 'Automatización de Procesos.'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

type();

// =========================================
// 6. UPTIME COUNTER
// =========================================
setInterval(() => {
    const uptime = (99.9 + Math.random() * 0.05).toFixed(2);
    document.getElementById('uptime').textContent = uptime + '%';
}, 3000);

// =========================================
// 7. SKILLS RADAR CHART
// =========================================
const ctx = document.getElementById('skillsRadar').getContext('2d');
const skillsRadar = new Chart(ctx, {
    type: 'radar',
    data: {
        labels: ['Backend', 'Cloud/DevOps', 'Frontend', 'Databases', 'Methodology'],
        datasets: [{
            label: 'Technical Skills',
            data: [90, 85, 75, 88, 92],
            backgroundColor: 'rgba(100, 255, 218, 0.2)',
            borderColor: 'rgba(100, 255, 218, 1)',
            borderWidth: 2,
            pointBackgroundColor: 'rgba(100, 255, 218, 1)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgba(100, 255, 218, 1)'
        }]
    },
    options: {
        scales: {
            r: {
                angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                pointLabels: {
                    color: '#d1d5db',
                    font: { size: 12 }
                },
                ticks: {
                    color: '#94a3b8',
                    backdropColor: 'transparent',
                    stepSize: 20
                },
                suggestedMin: 0,
                suggestedMax: 100
            }
        },
        plugins: {
            legend: {
                labels: { color: '#d1d5db' }
            }
        }
    }
});

// =========================================
// 8. SKILL BARS ANIMATION
// =========================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = document.querySelectorAll('.skill-bar-fill');
            bars.forEach(bar => {
                const width = bar.style.width;
                bar.style.setProperty('--width', width);
                bar.classList.add('animated');
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillsSection = document.getElementById('skills');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// =========================================
// 9. ARCHITECTURE DIAGRAM INTERACTIONS
// =========================================
const archNodes = document.querySelectorAll('.arch-node');
const connections = document.querySelectorAll('.connection');

archNodes.forEach(node => {
    node.addEventListener('mouseenter', function() {
        const layer = this.dataset.layer;
        
        // Iluminar conexiones relacionadas
        connections.forEach(conn => {
            if (conn.dataset.from === layer || conn.dataset.to === layer) {
                conn.style.stroke = 'rgba(100, 255, 218, 1)';
                conn.style.strokeWidth = '3';
            }
        });
    });
    
    node.addEventListener('mouseleave', function() {
        connections.forEach(conn => {
            conn.style.stroke = 'rgba(100, 255, 218, 0.3)';
            conn.style.strokeWidth = '2';
        });
    });
});

// =========================================
// 10. TERMINAL INTERACTIVA
// =========================================
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const commands = {
    help: `Available commands:
  • contact    - Open email client
  • linkedin   - Visit LinkedIn profile
  • github     - Visit GitHub profile
  • resume     - Download resume
  • whoami     - Display info about me
  • clear      - Clear terminal
  • skills     - Show technical skills
  • projects   - List recent projects`,
  
    contact: () => {
        window.open('mailto:adpas354@gmail.com', '_blank');
        return '✓ Opening mail client: adpas354@gmail.com';
    },
    
    linkedin: () => {
        window.open('https://www.linkedin.com/in/adpas/', '_blank');
        return '✓ Redirecting to LinkedIn profile...';
    },
    
    github: () => {
        window.open('https://github.com/adpas', '_blank');
        return '✓ Redirecting to GitHub profile...';
    },
    
    resume: () => {
        window.open('assets/CV-Alexandro-Arana.pdf', '_blank');
        return '✓ Opening resume in new tab...';
    },
    
    // UPDATED: Información actualizada
    whoami: `Alexandro Arana
─────────────────────────────────────
Role       : Ingeniero de Software & Cloud
Location   : Lima, Perú
Focus      : Legacy Modernization & AWS
Languages  : Spanish (Native), English (Advanced)
Email      : adpas354@gmail.com
Status     : Available for opportunities`,
    
    skills: `Technical Stack:
─────────────────────────────────────
Backend    : Java, Python, Spring Boot
Cloud      : AWS (Lambda, ECS, CloudWatch)
Frontend   : React, Angular, React Native
Databases  : PostgreSQL, MySQL, MongoDB
DevOps     : Git, Docker, SCRUM, Jira
Security   : Authentication, Encryption`,
    
    // UPDATED: Proyectos actualizados
    projects: `Recent Projects:
─────────────────────────────────────
[1] Visa Flotas & Cloud (Alignet)
    → Legacy maintenance & AWS integration
    
[2] GameLearn Mobile App (Thesis)
    → EdTech mobile development
    
[3] Digitalización Escolar
    → Analysis & Requirements planning
    
[4] Python Bot (Automation)
    → Internal RPA tooling
    
[5] Portfolio Web
    → Frontend & Creative UI`,
    
    clear: 'CLEAR_TERMINAL'
};

terminalInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const command = this.value.trim().toLowerCase();
        const output = document.createElement('div');
        output.className = 'terminal-line';
        output.innerHTML = `<span class="terminal-prompt">root@adpas:~$</span> ${this.value}`;
        terminalOutput.appendChild(output);
        
        if (commands[command]) {
            const result = typeof commands[command] === 'function' 
                ? commands[command]() 
                : commands[command];
            
            if (result === 'CLEAR_TERMINAL') {
                terminalOutput.innerHTML = `<div class="terminal-line">Alexandro Arana - Interactive Terminal v2.0</div>
                <div class="terminal-line">Type 'help' for available commands.</div>
                <div class="terminal-line">──────────────────────────────────────────────</div>`;
            } else {
                const response = document.createElement('div');
                response.className = 'terminal-line success';
                response.textContent = result;
                terminalOutput.appendChild(response);
            }
        } else if (command) {
            const error = document.createElement('div');
            error.className = 'terminal-line error';
            error.textContent = `Command not found: ${command}. Type 'help' for available commands.`;
            terminalOutput.appendChild(error);
        }
        
        this.value = '';
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
    
    // Autocompletado con Tab
    if (e.key === 'Tab') {
        e.preventDefault();
        const input = this.value.toLowerCase();
        const matches = Object.keys(commands).filter(cmd => cmd.startsWith(input));
        if (matches.length === 1) {
            this.value = matches[0];
        }
    }
});

// =========================================
// 11. EASTER EGG - KONAMI CODE
// =========================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateHackerMode();
    }
});

function activateHackerMode() {
    document.body.style.animation = 'matrix-effect 2s ease';
    
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes matrix-effect {
            0% { filter: hue-rotate(0deg) brightness(1); }
            50% { filter: hue-rotate(120deg) brightness(2); }
            100% { filter: hue-rotate(0deg) brightness(1); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        alert('🎮 HACKER MODE ACTIVATED! 🎮\n\nYou found the secret Konami Code!\n- Alexandro');
        document.body.style.animation = '';
    }, 2000);
}

// =========================================
// 12. CONSOLE MESSAGE EASTER EGG
// =========================================
console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║    Hey Developer! 👋                                 ║
║                                                       ║
║    Nice to see you checking the console!             ║
║    If you want to collaborate or just chat           ║
║    about tech, feel free to reach out:               ║
║                                                       ║
║    📧 adpas354@gmail.com                             ║
║    💼 linkedin.com/in/adpas                          ║
║                                                       ║
║    Built with: React, Three.js, Chart.js & ❤️        ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
`);

console.log('%cTip: Try the Konami Code! ↑↑↓↓←→←→BA', 'color: #64ffda; font-size: 14px; font-weight: bold;');

// =========================================
// 13. SMOOTH SCROLL
// =========================================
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