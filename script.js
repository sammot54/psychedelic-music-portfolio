// 🎵✨ PSYCHEDELIC MUSIC PORTFOLIO JAVASCRIPT ✨🎵

class PsychedelicPortfolio {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.createParticleSystem();
        this.createGeometricShapes();
        this.setupScrollEffects();
        this.setupCardTilt();
        this.setupMouseTrail();
        this.setupAudioVisualizer();
    }

    init() {
        // Hide loading screen after 5 seconds
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.style.display = 'none';
            }
        }, 5000);

        // Setup custom cursor
        this.setupCustomCursor();
        
        // Create additional matrix rain columns
        this.createMatrixRain();
        
        // Initialize color morphing
        this.startColorMorphing();
    }

    setupCustomCursor() {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, #ff00ff 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: screen;
            transform: translate(-50%, -50%);
            transition: all 0.1s ease;
        `;
        document.body.appendChild(cursor);

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    }

    createMatrixRain() {
        const matrixContainer = document.getElementById('matrix-rain');
        const columns = Math.floor(window.innerWidth / 20);
        
        for (let i = 0; i < columns; i++) {
            const column = document.createElement('div');
            column.style.cssText = `
                position: absolute;
                left: ${i * 20}px;
                top: -100px;
                color: #00ff40;
                font-size: 14px;
                line-height: 20px;
                text-shadow: 0 0 5px #00ff40;
                animation: matrixFall ${8 + Math.random() * 4}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            
            const symbols = ['♪', '♫', '♬', '♩', '♮', '♯', '♭'];
            let content = '';
            for (let j = 0; j < 50; j++) {
                content += symbols[Math.floor(Math.random() * symbols.length)] + '<br>';
            }
            column.innerHTML = content;
            
            matrixContainer.appendChild(column);
        }
    }

    setupEventListeners() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Music card interactions
        document.querySelectorAll('.music-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.triggerCardEffects(card);
            });
            
            card.addEventListener('click', () => {
                this.explodeParticles(card);
                this.triggerGlitchEffect(card);
            });
        });

        // Contact link interactions
        document.querySelectorAll('.contact-link').forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.createRippleEffect(link);
            });
        });

        // Window resize handler
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.updateGeometricShapes();
        });

        // Scroll effects
        window.addEventListener('scroll', () => {
            this.handleScrollEffects();
        });
    }

    createParticleSystem() {
        this.canvas = document.getElementById('particle-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        
        this.resizeCanvas();
        this.animateParticles();
        
        // Create floating particles
        setInterval(() => {
            if (this.particles.length < 50) {
                this.createParticle();
            }
        }, 200);
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticle() {
        const particle = {
            x: Math.random() * this.canvas.width,
            y: this.canvas.height + 10,
            vx: (Math.random() - 0.5) * 2,
            vy: -Math.random() * 3 - 1,
            size: Math.random() * 3 + 1,
            color: this.getRandomNeonColor(),
            life: 1,
            decay: Math.random() * 0.01 + 0.005
        };
        this.particles.push(particle);
    }

    getRandomNeonColor() {
        const colors = ['#ff00ff', '#00ffff', '#ffff00', '#0080ff', '#00ff40', '#ff1493'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animateParticles() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            
            // Update particle
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= particle.decay;
            
            // Draw particle
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = particle.color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
            
            // Remove dead particles
            if (particle.life <= 0 || particle.y < -10) {
                this.particles.splice(i, 1);
            }
        }
        
        requestAnimationFrame(() => this.animateParticles());
    }

    explodeParticles(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 20; i++) {
            const particle = {
                x: centerX,
                y: centerY,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                size: Math.random() * 4 + 2,
                color: this.getRandomNeonColor(),
                life: 1,
                decay: 0.02
            };
            this.particles.push(particle);
        }
    }

    createGeometricShapes() {
        const shapesContainer = document.getElementById('geometric-shapes');
        
        for (let i = 0; i < 5; i++) {
            const shape = document.createElement('div');
            const size = Math.random() * 100 + 50;
            
            shape.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border: 2px solid ${this.getRandomNeonColor()};
                background: transparent;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float3D ${10 + Math.random() * 10}s ease-in-out infinite;
                transform-style: preserve-3d;
                opacity: 0.3;
            `;
            
            // Random shape type
            const shapeType = Math.random();
            if (shapeType < 0.33) {
                shape.style.borderRadius = '50%'; // Circle
            } else if (shapeType < 0.66) {
                shape.style.transform = 'rotate(45deg)'; // Diamond
            }
            // Rectangle by default
            
            shapesContainer.appendChild(shape);
        }
        
        // Add CSS animation for 3D floating
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float3D {
                0%, 100% { 
                    transform: translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) rotateZ(0deg); 
                }
                33% { 
                    transform: translate3d(30px, -30px, 20px) rotateX(120deg) rotateY(120deg) rotateZ(120deg); 
                }
                66% { 
                    transform: translate3d(-20px, 20px, -10px) rotateX(240deg) rotateY(240deg) rotateZ(240deg); 
                }
            }
        `;
        document.head.appendChild(style);
    }

    updateGeometricShapes() {
        const shapes = document.querySelectorAll('#geometric-shapes div');
        shapes.forEach(shape => {
            shape.style.left = Math.random() * 100 + '%';
            shape.style.top = Math.random() * 100 + '%';
        });
    }

    setupCardTilt() {
        document.querySelectorAll('[data-tilt]').forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const mouseX = e.clientX - centerX;
                const mouseY = e.clientY - centerY;
                
                const rotateX = (mouseY / rect.height) * -30;
                const rotateY = (mouseX / rect.width) * 30;
                
                element.style.transform = `
                    perspective(1000px) 
                    rotateX(${rotateX}deg) 
                    rotateY(${rotateY}deg) 
                    translateZ(20px)
                `;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            });
        });
    }

    setupMouseTrail() {
        const trails = [];
        const maxTrails = 10;
        
        document.addEventListener('mousemove', (e) => {
            const trail = document.createElement('div');
            trail.style.cssText = `
                position: fixed;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                width: 10px;
                height: 10px;
                background: ${this.getRandomNeonColor()};
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: trailFade 1s ease-out forwards;
                transform: translate(-50%, -50%);
            `;
            
            document.body.appendChild(trail);
            trails.push(trail);
            
            if (trails.length > maxTrails) {
                const oldTrail = trails.shift();
                if (oldTrail.parentNode) {
                    oldTrail.parentNode.removeChild(oldTrail);
                }
            }
            
            setTimeout(() => {
                if (trail.parentNode) {
                    trail.parentNode.removeChild(trail);
                }
            }, 1000);
        });
        
        // Add trail fade animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes trailFade {
                0% { 
                    opacity: 1; 
                    transform: translate(-50%, -50%) scale(1); 
                }
                100% { 
                    opacity: 0; 
                    transform: translate(-50%, -50%) scale(0); 
                }
            }
        `;
        document.head.appendChild(style);
    }

    triggerCardEffects(card) {
        // Trigger vinyl spinning
        const vinyl = card.querySelector('.vinyl-overlay');
        if (vinyl) {
            vinyl.style.animationPlayState = 'running';
        }
        
        // Add glow pulse
        card.classList.add('glow-pulse');
        setTimeout(() => {
            card.classList.remove('glow-pulse');
        }, 1000);
    }

    triggerGlitchEffect(element) {
        element.classList.add('glitch');
        setTimeout(() => {
            element.classList.remove('glitch');
        }, 300);
    }

    createRippleEffect(element) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        
        ripple.style.cssText = `
            position: absolute;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(0, 255, 255, 0.6) 0%, transparent 70%);
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            animation: rippleExpand 0.6s ease-out;
            pointer-events: none;
            z-index: 10;
        `;
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
        
        // Add ripple animation
        if (!document.querySelector('#ripple-style')) {
            const style = document.createElement('style');
            style.id = 'ripple-style';
            style.textContent = `
                @keyframes rippleExpand {
                    0% { 
                        width: 0; 
                        height: 0; 
                        opacity: 1; 
                    }
                    100% { 
                        width: 200px; 
                        height: 200px; 
                        opacity: 0; 
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    setupScrollEffects() {
        // Parallax effects
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax1 = document.querySelector('#cosmic-bg .stars');
            const parallax2 = document.querySelector('#cosmic-bg .nebula');
            
            if (parallax1) {
                parallax1.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
            if (parallax2) {
                parallax2.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });
    }

    handleScrollEffects() {
        const scrollPercent = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
        
        // Change color scheme based on scroll
        const hue = scrollPercent * 360;
        document.documentElement.style.setProperty('--scroll-hue', hue + 'deg');
        
        // Update background colors
        const elements = document.querySelectorAll('.music-card, .contact-link, .bio-card');
        elements.forEach((el, index) => {
            const elementHue = (hue + (index * 30)) % 360;
            el.style.borderColor = `hsl(${elementHue}, 100%, 50%)`;
        });
    }

    setupAudioVisualizer() {
        const bars = document.querySelectorAll('.visualizer-bar, .waveform-bar');
        
        setInterval(() => {
            bars.forEach(bar => {
                const height = Math.random() * 100 + 20;
                bar.style.height = height + '%';
                bar.style.boxShadow = `0 0 ${height/5}px ${this.getRandomNeonColor()}`;
            });
        }, 100);
    }

    startColorMorphing() {
        const morphingElements = document.querySelectorAll('.holographic, .neon-text');
        
        setInterval(() => {
            morphingElements.forEach(el => {
                const hue = Math.random() * 360;
                const filter = `hue-rotate(${hue}deg) saturate(1.5) brightness(1.2)`;
                el.style.filter = filter;
            });
        }, 2000);
    }

    // Public method to add more particles (can be called from outside)
    addParticleExplosion(x, y, count = 15) {
        for (let i = 0; i < count; i++) {
            const particle = {
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                size: Math.random() * 5 + 2,
                color: this.getRandomNeonColor(),
                life: 1,
                decay: 0.015
            };
            this.particles.push(particle);
        }
    }
}

// Additional Visual Effects Functions
function createLaserShow() {
    const laserContainer = document.getElementById('laser-show');
    
    setInterval(() => {
        const laser = document.createElement('div');
        laser.style.cssText = `
            position: absolute;
            width: 2px;
            height: 100vh;
            background: linear-gradient(to bottom, 
                transparent 0%, 
                #00ff40 50%, 
                transparent 100%);
            left: ${Math.random() * 100}%;
            top: 0;
            animation: laserBlast 2s ease-out forwards;
            box-shadow: 0 0 20px #00ff40;
        `;
        
        laserContainer.appendChild(laser);
        
        setTimeout(() => {
            if (laser.parentNode) {
                laser.parentNode.removeChild(laser);
            }
        }, 2000);
    }, 3000);
}

function addFloatingMusicNotes() {
    const notes = ['♪', '♫', '♬', '♩', '♮', '♯', '♭'];
    
    setInterval(() => {
        const note = document.createElement('div');
        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        note.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: 100%;
            color: ${['#ff00ff', '#00ffff', '#ffff00'][Math.floor(Math.random() * 3)]};
            font-size: ${Math.random() * 20 + 20}px;
            pointer-events: none;
            z-index: -1;
            animation: floatUp 15s linear forwards;
            text-shadow: 0 0 10px currentColor;
        `;
        
        document.body.appendChild(note);
        
        setTimeout(() => {
            if (note.parentNode) {
                note.parentNode.removeChild(note);
            }
        }, 15000);
    }, 1000);
}

// Performance optimization: Use requestAnimationFrame for smooth animations
function optimizeAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes laserBlast {
            0% { 
                transform: translateX(0) scale(1); 
                opacity: 0; 
            }
            10% { 
                opacity: 1; 
            }
            90% { 
                opacity: 1; 
            }
            100% { 
                transform: translateX(${Math.random() * 200 - 100}px) scale(0.5); 
                opacity: 0; 
            }
        }
        
        @keyframes floatUp {
            0% { 
                transform: translateY(0) rotate(0deg); 
                opacity: 0; 
            }
            10%, 90% { 
                opacity: 0.8; 
            }
            100% { 
                transform: translateY(-100vh) rotate(360deg); 
                opacity: 0; 
            }
        }
        
        .glow-pulse {
            animation: glowPulse 1s ease-in-out;
        }
        
        @keyframes glowPulse {
            0%, 100% { 
                box-shadow: 0 0 20px rgba(255, 0, 255, 0.5); 
            }
            50% { 
                box-shadow: 0 0 40px rgba(255, 0, 255, 0.8), 
                            0 0 60px rgba(0, 255, 255, 0.6); 
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const portfolio = new PsychedelicPortfolio();
    
    // Add additional effects
    setTimeout(() => {
        createLaserShow();
        addFloatingMusicNotes();
        optimizeAnimations();
    }, 1000);
    
    // Global click handler for particle explosions
    document.addEventListener('click', (e) => {
        portfolio.addParticleExplosion(e.clientX, e.clientY, 20);
    });
    
    // Keyboard shortcuts for special effects
    document.addEventListener('keydown', (e) => {
        switch(e.key.toLowerCase()) {
            case 'p': // P for particle explosion
                portfolio.addParticleExplosion(
                    window.innerWidth / 2, 
                    window.innerHeight / 2, 
                    50
                );
                break;
            case 'g': // G for glitch all cards
                document.querySelectorAll('.music-card').forEach(card => {
                    portfolio.triggerGlitchEffect(card);
                });
                break;
        }
    });
    
    console.log('🎵✨ Psychedelic Music Portfolio Loaded! ✨🎵');
    console.log('Press P for particle explosion, G for glitch effect!');
});