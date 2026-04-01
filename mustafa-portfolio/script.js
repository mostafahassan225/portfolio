// Mustafa Portfolio - Complete Interactive Script
// GSAP, Three.js, ScrollTrigger, Theme Toggle, Form, Modals

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// DOM ready
document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const sun = themeToggle.querySelector('.sun');
    const moon = themeToggle.querySelector('.moon');
    const body = document.body;
    
    // Load saved theme
    if (localStorage.getItem('theme') === 'light' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: light)').matches)) {
        body.classList.add('light');
        sun.classList.remove('hidden');
        moon.classList.add('hidden');
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light');
        if (body.classList.contains('light')) {
            sun.classList.remove('hidden');
            moon.classList.add('hidden');
            localStorage.setItem('theme', 'light');
        } else {
            sun.classList.add('hidden');
            moon.classList.remove('hidden');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Typewriter Effect
    const typewriterEl = document.getElementById('typewriter');
    const text = typewriterEl.textContent;
    typewriterEl.textContent = '';
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            typewriterEl.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            typewriterEl.classList.add('typewriter');
        }
    }
    setTimeout(typeWriter, 500);

    // Hero 3D Particles with Three.js
    initHeroParticles();

    // GSAP Scroll Animations
    initScrollAnimations();

    // Mobile Menu
    initMobileMenu();

    // Project Modals
    initProjectModals();

    // Contact Form
    initContactForm();

    // Radial Progress Bars
    initProgressBars();

    // Timeline Animation
    initTimeline();

    // Skills Rotation
    initSkillsHover();
});

function initHeroParticles() {
    const canvas = document.getElementById('hero-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);
    
    // Point light
    const pointLight = new THREE.PointLight(0x8b5cf6, 2, 100);
    pointLight.position.set(0, 0, 10);
    scene.add(pointLight);
    
    // TorusKnot geometry - main 3D object
    const geometry = new THREE.TorusKnotGeometry(1, 0.4, 100, 16);
    const material = new THREE.MeshPhongMaterial({ 
        color: 0x8b5cf6, 
        emissive: 0x440077, 
        shininess: 100,
        transparent: true,
        opacity: 0.9
    });
    const torusKnot = new THREE.Mesh(geometry, material);
    scene.add(torusKnot);
    
    // Particles system
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);
    const velocities = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 15;
        posArray[i+1] = (Math.random() - 0.5) * 15;
        posArray[i+2] = (Math.random() - 0.5) * 15;
        velocities[i] = (Math.random() - 0.5) * 0.02;
        velocities[i+1] = (Math.random() - 0.5) * 0.02;
        velocities[i+2] = (Math.random() - 0.5) * 0.02;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.015,
        color: 0xffffff,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
    
    camera.position.z = 5;
    
    const positions = particlesGeometry.attributes.position.array;
    
    function animate() {
        requestAnimationFrame(animate);
        
        // Torus rotation + mouse
        torusKnot.rotation.x += 0.01;
        torusKnot.rotation.y += 0.01;
        torusKnot.rotation.z += 0.005;
        torusKnot.position.x = mouseX * 0.5;
        torusKnot.position.y = mouseY * 0.5;
        
        // Point light follows mouse
        pointLight.position.x = mouseX * 5;
        pointLight.position.y = mouseY * 5;
        
        // Particles movement
        for (let i = 0; i < particlesCount * 3; i += 3) {
            positions[i] += velocities[i];
            positions[i+1] += velocities[i+1];
            positions[i+2] += velocities[i+2];
            
            if (positions[i] > 8 || positions[i] < -8) velocities[i] *= -1;
            if (positions[i+1] > 8 || positions[i+1] < -8) velocities[i+1] *= -1;
            if (positions[i+2] > 8 || positions[i+2] < -8) velocities[i+2] *= -1;
        }
        particlesGeometry.attributes.position.needsUpdate = true;
        
        particlesMesh.rotation.y += 0.002;
        particlesMesh.rotation.x += 0.001;
        
        renderer.render(scene, camera);
    }
    animate();
    
    // Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

function initScrollAnimations() {
    // Fade in sections
    gsap.utils.toArray('section').forEach((section, i) => {
        gsap.fromTo(section, 
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Stagger skills cards
    gsap.utils.toArray('.skill-card').forEach((card, i) => {
        gsap.fromTo(card,
            { opacity: 0, scale: 0.8, rotationY: -30 },
            {
                opacity: 1,
                scale: 1,
                rotationY: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%'
                }
            }
        );
    });
}

function initMobileMenu() {
    const mobileBtn = document.querySelector('nav button');
    const navLinks = document.querySelector('nav ul');
    
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
}

function initProjectModals() {
    const projects = document.querySelectorAll('.project-card');
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-50 hidden bg-black/80 backdrop-blur-md flex items-center justify-center p-6';
    modal.innerHTML = `
        <div class="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="bg-slate-800/90 backdrop-blur-md rounded-3xl p-8 border border-slate-700/50">
                <button class="float-right text-2xl">&times;</button>
                <div class="project-modal-content"></div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('button');
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    
    projects.forEach(project => {
        project.addEventListener('click', (e) => {
            if (!e.target.closest('a')) {
                modal.classList.remove('hidden');
                // Populate modal content here
                modal.querySelector('.project-modal-content').innerHTML = 
                    '<h2>Project Details</h2><p>Detailed project description and screenshots would go here.</p>';
            }
        });
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const name = formData.get('name') || 'Anonymous';
        const email = formData.get('email') || 'No email';
        const message = formData.get('message') || 'No message';
        
        const mailtoLink = `mailto:mostafahassan7284@gmail.com?subject=Portfolio Contact: ${name}&body=From: ${name} (${email})%0D%0A%0D%0AMessage:%0D%0A${message}`;
        window.location.href = mailtoLink;
        
        form.reset();
    });
}

function initProgressBars() {
    document.querySelectorAll('.radial-progress').forEach(bar => {
        const progress = bar.dataset.progress;
        bar.style.setProperty('--progress', `${progress}%`);
    });
}

function initTimeline() {
    gsap.utils.toArray('.event').forEach((event, i) => {
        gsap.fromTo(event,
            { opacity: 0, x: -50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: event,
                    start: 'top 90%'
                },
                delay: i * 0.2
            }
        );
    });
}

function initSkillsHover() {
    document.querySelectorAll('.skill-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card.querySelector('.text-5xl'), { rotation: 360, duration: 1 });
        });
    });
}

