document.addEventListener('DOMContentLoaded', () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // --- Typing Effect ---
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const words = ["Digital", "Modern", "Intelligent", "Innovative"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 150;

        function type() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 100;
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 200;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typeSpeed = 1500; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }
        type();
    }

    // --- Mobile Menu Toggle ---
    window.toggleMenu = () => {
        const navLinks = document.querySelector('.nav-links');
        const menuBtn = document.querySelector('.mobile-menu-btn i');
        navLinks.classList.toggle('active');
        
        if(navLinks.classList.contains('active')) {
            menuBtn.classList.replace('fa-bars', 'fa-times');
            gsap.from(".nav-links li", {
                x: 100,
                opacity: 0,
                stagger: 0.1,
                duration: 0.5,
                ease: "power4.out"
            });
        } else {
            menuBtn.classList.replace('fa-times', 'fa-bars');
        }
    };

    // --- Portfolio Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.textContent.toLowerCase();

                portfolioItems.forEach(item => {
                    const category = item.querySelector('span').textContent.toLowerCase();
                    
                    if (filterValue === 'all projects' || category.includes(filterValue.replace(' apps', '').replace(' systems', ''))) {
                        item.style.display = 'block';
                        gsap.fromTo(item, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 });
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // --- Interactive Particles Background ---
    const canvas = document.getElementById('canvas-interactive');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 150 };

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        function initCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particles = [];
            const numberOfParticles = (canvas.width * canvas.height) / 15000;
            for (let i = 0; i < numberOfParticles; i++) {
                const size = Math.random() * 2 + 1;
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height;
                const directionX = (Math.random() * 0.5) - 0.25;
                const directionY = (Math.random() * 0.5) - 0.25;
                particles.push(new Particle(x, y, directionX, directionY, size));
            }
        }

        class Particle {
            constructor(x, y, directionX, directionY, size) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = 'rgba(37, 99, 235, 0.4)';
                ctx.fill();
            }
            update() {
                if (this.x > canvas.width || this.x < 0) this.directionX = -this.directionX;
                if (this.y > canvas.height || this.y < 0) this.directionY = -this.directionY;

                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    if (mouse.x < this.x && this.x < canvas.width - this.size * 10) this.x += 3;
                    if (mouse.x > this.x && this.x > this.size * 10) this.x -= 3;
                    if (mouse.y < this.y && this.y < canvas.height - this.size * 10) this.y += 3;
                    if (mouse.y > this.y && this.y > this.size * 10) this.y -= 3;
                }

                this.x += this.directionX;
                this.y += this.directionY;
                this.draw();
            }
        }

        function animate() {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
            }
            connect();
        }

        function connect() {
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let distance = ((particles[a].x - particles[b].x) * (particles[a].x - particles[b].x)) +
                        ((particles[a].y - particles[b].y) * (particles[a].y - particles[b].y));
                    if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                        let opacity = 1 - (distance / 20000);
                        ctx.strokeStyle = `rgba(37, 99, 235, ${opacity})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        window.addEventListener('resize', initCanvas);
        initCanvas();
        animate();
    }

    // --- GSAP Entrance Animations ---
    const tl = gsap.timeline();
    tl.from(".logo", { y: -50, opacity: 0, duration: 1, ease: "power4.out" })
        .from(".nav-links li", { y: -50, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power4.out" }, "-=0.8")
        .from(".cta-btn", { scale: 0, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.5");

    // --- Scroll entrance animations ---
    gsap.utils.toArray('.fade-up').forEach((elem) => {
        gsap.to(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power4.out"
        });
    });

    // Glass Card Hover Effect
    document.querySelectorAll('.glass-card, .service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    if (document.querySelector(".service-item-mini")) {
        gsap.to(".service-item-mini", {
            y: -10,
            duration: 2,
            repeat: -1,
            yoyo: true,
            stagger: 0.3,
            ease: "sine.inOut"
        });
    }

    // --- Dark Mode Logic ---
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeBtn ? themeBtn.querySelector('i') : null;

    // Check for saved theme
    if (localStorage.getItem('elegant-theme') === 'dark') {
        body.classList.add('dark-mode');
        if (icon) {
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');

            // Save preference
            localStorage.setItem('elegant-theme', isDark ? 'dark' : 'light');

            // Update icon
            if (icon) {
                if (isDark) {
                    icon.classList.replace('fa-moon', 'fa-sun');
                } else {
                    icon.classList.replace('fa-sun', 'fa-moon');
                }
            }
        });
    }

    // --- AI Chatbot Logic ---
    const aiHelpBtn = document.getElementById('ai-help-btn');
    const chatWindow = document.getElementById('ai-chat-window');
    const closeChat = document.getElementById('close-chat');
    const sendChat = document.getElementById('send-chat');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    if (aiHelpBtn && chatWindow) {
        aiHelpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            chatWindow.style.display = 'flex';
        });

        closeChat.addEventListener('click', () => {
            chatWindow.style.display = 'none';
        });

        const knowledgeBase = {
            "greetings": ["Hello! I'm the ELEGANT AI assistant. How can I help you today?", "Hi there! Welcome to ELEGANT. What can I do for you?", "Greetings! Looking for something specific about our services?"],
            "services": "We offer a wide range of services: Web Development (Custom apps, PWAs), Mobile Applications (iOS, Android, Flutter), Advanced POS Systems (Inventory, Analytics), E-Commerce Solutions, and AI Software Solutions (Automation, ERP/CRM).",
            "pricing": "Our pricing is structured into three tiers: Basic (Essential maintenance), Professional (Weekly updates), and Enterprise (Real-time support). Costs depend on project complexity.",
            "company": "ELEGANT is a premier software innovation company founded in 2021. In our 3 years of journey, we have built a reputation for high-quality digital products.",
            "experience": "Our backbone is our team of expert senior engineers with over 5 years of personal industry experience. We specialize in PHP, Node.js, React, and Mobile technologies.",
            "contact": "You can reach our team via email at hello@elegant.com or support@elegant.com. For urgent inquiries, call us at +94 112 345 678.",
            "location": "Our head office is at ELEGANT Tower, 123 Tech Ave, Colombo 07, Sri Lanka. You are welcome to visit us during business hours.",
            "projects": "We have successfully delivered 50+ premium projects. Notable ones include MegaStore Pro (E-Commerce) and HealthSync CMS (Healthcare). Check our Portfolio for more.",
            "vision": "To become a global leader in digital transformation by consistently delivering software that sets new benchmarks in elegance and technical excellence.",
            "mission": "To empower businesses with scalable, secure, and user-centric software solutions that drive growth and efficiency.",
            "how_to_start": "You can start by clicking the 'Get Started' button or sending us a message through the 'Contact' page. We offer a free initial consultation!"
        };

        const getBotResponse = (input) => {
            const lowInput = input.toLowerCase();

            // Greetings
            if (lowInput.match(/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/)) {
                return knowledgeBase.greetings[Math.floor(Math.random() * knowledgeBase.greetings.length)];
            }

            if (lowInput.includes("service")) return knowledgeBase.services;
            if (lowInput.includes("price") || lowInput.includes("cost") || lowInput.includes("plan")) return knowledgeBase.pricing;
            if (lowInput.includes("company") || lowInput.includes("how old") || lowInput.includes("since when")) return knowledgeBase.company;
            if (lowInput.includes("experience") || lowInput.includes("engineer") || lowInput.includes("team")) return knowledgeBase.experience;
            if (lowInput.includes("contact") || lowInput.includes("email") || lowInput.includes("call") || lowInput.includes("phone")) return knowledgeBase.contact;
            if (lowInput.includes("where") || lowInput.includes("location") || lowInput.includes("address") || lowInput.includes("office")) return knowledgeBase.location;
            if (lowInput.includes("project") || lowInput.includes("portfolio") || lowInput.includes("work")) return knowledgeBase.projects;
            if (lowInput.includes("vision")) return knowledgeBase.vision;
            if (lowInput.includes("mission")) return knowledgeBase.mission;
            if (lowInput.includes("start") || lowInput.includes("begin") || lowInput.includes("consult")) return knowledgeBase.how_to_start;

            return "I'm sorry, I don't have details about that specific query. Could you please ask about our services, pricing, engineering team, or company history?";
        };

        const sendMessage = () => {
            const text = chatInput.value.trim();
            if (!text) return;

            // User Message
            const userDiv = document.createElement('div');
            userDiv.className = 'user-bubble';
            userDiv.textContent = text;
            chatMessages.appendChild(userDiv);
            chatInput.value = '';

            // Bot Response (Simulated loading)
            setTimeout(() => {
                const botDiv = document.createElement('div');
                botDiv.className = 'bot-bubble';
                botDiv.textContent = "Analyzing...";
                chatMessages.appendChild(botDiv);
                chatMessages.scrollTop = chatMessages.scrollHeight;

                setTimeout(() => {
                    botDiv.textContent = getBotResponse(text);
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }, 1000);
            }, 500);
        };

        sendChat.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
});
