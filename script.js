document.addEventListener("DOMContentLoaded", () => {
    // 1. Loader Logic
    setTimeout(() => {
        const loader = document.getElementById('loader');
        const mainContent = document.getElementById('main-content');
        
        loader.classList.add('hidden');
        mainContent.classList.remove('hidden');

        // Initial Hero Animation
        gsap.to(".hero-content", {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power4.out",
            delay: 0.5
        });

        // Fire initial confetti
        fireConfetti(true);

    }, 2500); // Wait 2.5s to show the loader completely

    // 2. Confetti Logic
    function fireConfetti(isInitial = false) {
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
        const colors = ['#D32F2F', '#D4AF37', '#000000', '#FFFFFF']; // RCB Colors

        function frame() {
            confetti(Object.assign({}, defaults, { particleCount: isInitial ? 100 : 3, origin: { x: Math.random(), y: isInitial ? 0.5 : Math.random() - 0.2 }, colors: colors }));
        }

        if(isInitial) {
            frame();
            setTimeout(frame, 200);
            setTimeout(frame, 400);
        } else {
            // Burst continuously for 3 seconds (matching scroll delay)
            const end = Date.now() + 3000;
            (function loop() {
                frame();
                if (Date.now() < end) {
                    requestAnimationFrame(loop);
                }
            }());
        }
    }

    document.getElementById('surprise-btn').addEventListener('click', () => {
        fireConfetti(false);
        gsap.to(".glow-text", {
            scale: 1.1,
            duration: 0.2,
            yoyo: true,
            repeat: 3
        });

        setTimeout(() => {
            document.querySelector('.gallery-section').scrollIntoView({ 
                behavior: 'smooth' 
            });
        }, 3000);
    });

    // 3. Particles.js Initialization (Subtle red & gold particles)
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": ["#D32F2F", "#D4AF37"] },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5, "random": true },
            "size": { "value": 3, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#D4AF37", "opacity": 0.2, "width": 1 },
            "move": { "enable": true, "speed": 2, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": { "enable": true, "mode": "grab" },
                "onclick": { "enable": true, "mode": "push" },
                "resize": true
            },
            "modes": {
                "grab": { "distance": 140, "line_linked": { "opacity": 0.8 } },
                "push": { "particles_nb": 4 }
            }
        },
        "retina_detect": true
    });

    // 4. GSAP Scroll Animations for Gallery
    gsap.registerPlugin(ScrollTrigger);

    const galleryItems = gsap.utils.toArray('.gallery-item');
    
    galleryItems.forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%", // Animation starts when the top of the item hits 85% of viewport
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
            delay: (i % 3) * 0.15 // Stagger effect based on grid columns
        });
    });
});
