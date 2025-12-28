// Custom animations and utilities
const AnimationUtils = {
    // Fade in animation
    fadeIn(element, duration = 300) {
        element.style.opacity = 0;
        element.style.display = 'block';
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const opacity = Math.min(progress / duration, 1);
            
            element.style.opacity = opacity;
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },

    // Slide in from bottom
    slideInUp(element, duration = 300) {
        element.style.transform = 'translateY(20px)';
        element.style.opacity = '0';
        element.style.display = 'block';
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const percentage = Math.min(progress / duration, 1);
            
            element.style.opacity = percentage;
            element.style.transform = `translateY(${20 * (1 - percentage)}px)`;
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },

    // Bounce animation
    bounce(element, intensity = 10) {
        element.style.transform = 'scale(1)';
        
        setTimeout(() => {
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 150);
        }, 50);
    },

    // Typewriter effect
    typewriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        const type = () => {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        };
        
        type();
    },

    // Counter animation
    animateCounter(element, target, duration = 1000) {
        let start = null;
        const startValue = parseInt(element.innerText) || 0;
        
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const percentage = Math.min(progress / duration, 1);
            
            const current = Math.floor(startValue + (target - startValue) * percentage);
            element.innerText = current.toLocaleString();
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            } else {
                element.innerText = target.toLocaleString();
            }
        };
        
        requestAnimationFrame(animate);
    },

    // Pulse animation
    pulse(element) {
        element.style.animation = 'pulse 2s infinite';
        setTimeout(() => {
            element.style.animation = '';
        }, 2000);
    },

    // Shake animation
    shake(element) {
        element.style.animation = 'shake 0.5s';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }
};

// Add CSS animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    .float-animation {
        animation: float 3s ease-in-out infinite;
    }
    
    .pulse-animation {
        animation: pulse 2s infinite;
    }
`;
document.head.appendChild(style);

// Export for use in Vue components
window.AnimationUtils = AnimationUtils;