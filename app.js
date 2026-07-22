/* ==========================================================================
   SQAC Project Portfolio Engine
   ========================================================================== */

// Project Data Store
const projectsData = [
    {
        id: "qasphere-3d",
        title: "QASphere Visual regression",
        client: "SQAC R&D Lab",
        role: "Automated Suite Architecture",
        date: "Q1 2026",
        category: "automation",
        categoryLabel: "Automation Testing",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200",
        tagline: "Apple-style automated visual checking for WebGL rendering grids.",
        description: "An advanced visual testing framework that performs automated regression runs on complex WebGL layouts. It maps frame buffers, flags subtle shader regressions, and ensures structural stability across multiple client devices.",
        github: "https://github.com/sqac/qasphere-3d",
        liveDemo: "https://qasphere-3d.sqac.org",
        tech: ["React", "Python", "TensorFlow", "Node.js", "WebGL", "Docker", "CI/CD", "GPU Clusters"],
        problemStatement: {
            text: "Manual validation of dynamic, hardware-accelerated WebGL canvases is slow and error-prone. Traditional pixel comparison tools trigger massive false positives on minor anti-aliasing variations, failing to catch critical shader bugs.",
            image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800"
        },
        features: [
            { title: "Shader Diagnostics", desc: "Performs real-time sub-pixel auditing on active WebGL canvases using web worker scripts." },
            { title: "Face Recognition", desc: "Leverages deep learning algorithms to detect and align human interface points instantly." },
            { title: "Cloud Integration", desc: "Distributes automation workflows dynamically across remote desktop and mobile clusters." }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600",
            "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600",
            "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=600"
        ],
        developmentJourney: [
            { phase: "Idea", desc: "Conceived a real-time frame buffer interceptor for dynamic canvas comparisons." },
            { phase: "Planning", desc: "Designed mathematically sound thresholding formulas to ignore anti-aliasing noise." },
            { phase: "Design", desc: "Mocked custom visual regression dashboard layouts for engineering reports." },
            { phase: "Development", desc: "Engineered Node-based CLI and integrated Python neural network engines." },
            { phase: "Testing", desc: "Validated framework consistency against hundreds of chaotic graphics demos." },
            { phase: "Deployment", desc: "Configured multi-device grid farms inside active CI/CD check containers." }
        ],
        team: [
            { name: "Dr. Sarah Lin", role: "AI Research Lead", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300" },
            { name: "Marcus Thorne", role: "Performance Engineer", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300" },
            { name: "Jessica Carter", role: "Frontend Architect", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300" }
        ],
        challenges: [
            {
                text: "GPU inconsistencies between hardware architectures triggered varied anti-aliasing patterns. We developed a tensor-based threshold model that automatically adjusts regression tolerances based on local client device specifications.",
                image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=600"
            },
            {
                text: "Scaling dynamic canvas testing to handle hundreds of frames per second was extremely resource-intensive. We optimized telemetry pathways using custom binary streams and distributed Web Workers.",
                image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600"
            }
        ]
    },
    {
        id: "nexus-load",
        title: "Nexus High Density Load",
        client: "SQAC Infrastructure",
        role: "Lead Performance Engineer",
        date: "Q4 2025",
        category: "performance",
        categoryLabel: "Performance Lab",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
        tagline: "Stress-testing gRPC streams and high-volume WebSocket architectures under load.",
        description: "High-density performance testing emulator designed to load-stress real-time WebSocket and gRPC connections. Generates up to 100,000 concurrent client simulations, reporting real-time system performance telemetry.",
        github: "https://github.com/sqac/nexus-load",
        liveDemo: "https://nexus-load.sqac.org",
        tech: ["Golang", "InfluxDB", "Grafana", "gRPC", "Docker", "Websockets", "Prometheus", "Kubernetes"],
        problemStatement: {
            text: "Standard HTTP load testing tools fail to emulate dynamic, persistent, bidirectional connections (WebSockets & gRPC). This makes it difficult to uncover state-synchronization deadlocks and server-side socket exhaustion before production launch.",
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800"
        },
        features: [
            { title: "WebSocket Emulation", desc: "Fires hundreds of thousands of bidirectional messaging sessions using lightweight thread routines." },
            { title: "Real-time Analytics", desc: "Aggregates latency counters and memory consumption metrics with sub-second precision." },
            { title: "Cloud Integration", desc: "Spins up nodes dynamically on Kubernetes to distribute connection load across global zones." }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600",
            "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=600",
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600",
            "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600"
        ],
        developmentJourney: [
            { phase: "Idea", desc: "Aimed to design a low-overhead concurrent load client capable of holding stateful links." },
            { phase: "Planning", desc: "Evaluated Go's coroutines against Node clusters for connection density benchmarks." },
            { phase: "Design", desc: "Architected structured telemetry logs for simple InfluxDB push ingestion." },
            { phase: "Development", desc: "Wrote the custom gRPC mock stream interceptor and configured binary runners." },
            { phase: "Testing", desc: "Stress-tested corporate staging environments to identify memory and core limit bottlenecks." },
            { phase: "Deployment", desc: "Packaged load agents into Helm charts for simple, on-demand cluster execution." }
        ],
        team: [
            { name: "Elena Rostova", role: "Infra Lead", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300" },
            { name: "Marcus Thorne", role: "Performance Engineer", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300" },
            { name: "Devon Miller", role: "SRE Consultant", photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=300" }
        ],
        challenges: [
            {
                text: "Operating systems limits on file descriptors blocked socket openings beyond 65,000. We re-engineered system level configs inside the test container profiles and set up dynamic multiplexing wrappers.",
                image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600"
            },
            {
                text: "Aggregating telemetry from 100K clients clogged the storage database. We implemented an in-memory ring-buffer aggregator to batch statistics into sliding windows before pushing.",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600"
            }
        ]
    }
];

// Document Elements
const projectsGrid = document.getElementById("projects-grid");
const projectShowcase = document.getElementById("project-showcase");
const appWrapper = document.getElementById("app-wrapper");
const closeShowcaseBtn = document.getElementById("close-showcase-btn");
const showcaseScrollContainer = document.getElementById("showcase-scroll-container");
const themeToggleBtn = document.getElementById("theme-toggle-btn");

// Lightbox Elements
const lightbox = document.getElementById("showcase-lightbox");
const lightboxImg = document.getElementById("sc-lightbox-img");
const lightboxClose = document.getElementById("sc-lightbox-close");
const lightboxBackdrop = document.querySelector(".sc-lightbox-backdrop");

// CTA Action Back Button
const ctaBackBtn = document.getElementById("showcase-cta-back");

// Intersection Observer Reference
let scrollObserver = null;

// ==========================================================================
// 1. Grid Rendering Engine
// ==========================================================================
function renderProjects() {
    projectsGrid.innerHTML = "";
    
    // Render elements
    projectsData.forEach((project, index) => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.setAttribute("data-id", project.id);
        
        // Stagger entrance with dynamic delay
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        
        card.innerHTML = `
            <div class="project-media">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
                <div class="card-shine"></div>
            </div>
            <div class="project-meta">
                <span class="project-category">${project.categoryLabel}</span>
                <h3 class="project-card-title">${project.title}</h3>
                <p class="project-client">${project.client}</p>
            </div>
        `;
        
        // Add card click listener
        card.addEventListener("click", () => openProjectDetails(project));
        
        projectsGrid.appendChild(card);
        
        // Trigger reveal animation
        setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 100 + 50);
    });
}


// ==========================================================================
// 3. Showcase Dynamic Content Populator
// ==========================================================================
function populateShowcase(project) {
    // Hero Elements
    const heroImg = document.getElementById("showcase-hero-img");
    heroImg.src = project.image;
    heroImg.alt = project.title;
    heroImg.style.transform = "translateY(0)"; // Reset translation offset
    
    document.getElementById("showcase-hero-title").textContent = project.title;
    document.getElementById("showcase-hero-category").textContent = project.categoryLabel;
    document.getElementById("showcase-hero-tagline").textContent = project.tagline;

    // Tech Badges Hero Summary (limit to 4 for clean header styling)
    const heroTechWrapper = document.getElementById("showcase-hero-tech");
    heroTechWrapper.innerHTML = project.tech.slice(0, 4).map(t => `<span>${t}</span>`).join('');

    // Team Summary Stack in Hero
    const heroTeamWrapper = document.getElementById("showcase-hero-team");
    heroTeamWrapper.innerHTML = `
        <div class="sc-avatar-stack">
            ${project.team.map(m => `<img src="${m.photo}" alt="${m.name}">`).join('')}
        </div>
        <span class="sc-team-summary-text">${project.team.length} Members</span>
    `;

    // GitHub & Demo Link Buttons
    document.getElementById("showcase-github-btn").href = project.github;
    document.getElementById("showcase-demo-btn").href = project.liveDemo;

    // Overview Section 1
    document.getElementById("showcase-overview-desc").textContent = project.description;
    const overviewImg = document.getElementById("showcase-overview-img");
    overviewImg.src = project.image;
    overviewImg.alt = `${project.title} Overview`;
    overviewImg.style.transform = "translateY(-10%)"; // Reset overview translate

    // Problem Statement Section 2
    document.getElementById("showcase-problem-desc").textContent = project.problemStatement.text;
    document.getElementById("showcase-problem-img").src = project.problemStatement.image;
    document.getElementById("showcase-problem-img").alt = "Problem Statement Illustration";

    // Features Section 3
    const featuresList = document.getElementById("showcase-features-list");
    featuresList.innerHTML = project.features.map((f, i) => `
        <div class="sc-feature-card reveal-on-scroll" style="transition-delay: ${i * 120}ms">
            <div class="sc-feature-icon">✅</div>
            <h3 class="sc-feature-title">${f.title}</h3>
            <p class="sc-feature-desc">${f.desc}</p>
        </div>
    `).join('');

    // Project Gallery Section 4
    const galleryList = document.getElementById("showcase-gallery-list");
    galleryList.innerHTML = project.gallery.map((img, i) => `
        <div class="sc-gallery-item reveal-on-scroll" style="transition-delay: ${i * 100}ms" data-img="${img}">
            <img src="${img}" alt="Screenshot ${i + 1}" loading="lazy">
            <div class="sc-gallery-overlay">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    <line x1="11" y1="8" x2="11" y2="14"></line>
                    <line x1="8" y1="11" x2="14" y2="11"></line>
                </svg>
            </div>
        </div>
    `).join('');

    // Add Lightbox trigger events
    galleryList.querySelectorAll('.sc-gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            openLightbox(item.getAttribute('data-img'));
        });
    });

    // Technologies Used Section 5
    const techList = document.getElementById("showcase-tech-list");
    techList.innerHTML = project.tech.map((t, i) => `
        <span class="sc-tech-badge-item reveal-on-scroll" style="transition-delay: ${i * 40}ms">${t}</span>
    `).join('');

    // Development Journey Section 6
    const timeline = document.getElementById("showcase-timeline");
    timeline.innerHTML = project.developmentJourney.map((j, i) => `
        <div class="sc-timeline-item reveal-on-scroll" style="transition-delay: ${i * 100}ms">
            <div class="sc-timeline-dot"></div>
            <div class="sc-timeline-content">
                <span class="sc-tl-phase">Phase 0${i + 1} // ${j.phase}</span>
                <h3 class="sc-tl-title">${j.phase}</h3>
                <p class="sc-tl-desc">${j.desc}</p>
            </div>
        </div>
    `).join('');

    // Team Members Section 7
    const teamList = document.getElementById("showcase-team-list");
    teamList.innerHTML = project.team.map((m, i) => `
        <div class="sc-team-card reveal-on-scroll" style="transition-delay: ${i * 120}ms">
            <div class="sc-member-photo">
                <img src="${m.photo}" alt="${m.name}" loading="lazy">
            </div>
            <div class="sc-member-info">
                <h3 class="sc-member-name">${m.name}</h3>
                <p class="sc-member-role">${m.role}</p>
            </div>
        </div>
    `).join('');

    // Challenges & Learnings Section 8
    const challengesList = document.getElementById("showcase-challenges-list");
    challengesList.innerHTML = project.challenges.map((c, i) => `
        <div class="sc-challenge-block ${i % 2 === 1 ? 'alt' : ''} reveal-on-scroll">
            <div class="sc-ch-image">
                <img src="${c.image}" alt="Challenge screenshot" loading="lazy">
            </div>
            <div class="sc-ch-text">
                <div class="sc-ch-text-box">
                    <h3 class="sc-ch-title">0${i + 1} // ${i === 0 ? 'Engineering Bottleneck' : 'Resolution & Learning'}</h3>
                    <p class="sc-ch-desc">${c.text}</p>
                </div>
            </div>
        </div>
    `).join('');

    // Final CTA Actions
    document.getElementById("showcase-cta-github").href = project.github;
    document.getElementById("showcase-cta-demo").href = project.liveDemo;
}

// ==========================================================================
// 4. Immersive Opening Transition (FLIP Animation)
// ==========================================================================
function openProjectDetails(project) {
    const card = document.querySelector(`.project-card[data-id="${project.id}"]`);
    const cardImg = card ? card.querySelector('.project-media img') : null;

    // Reset scroll positions before populating
    showcaseScrollContainer.scrollTop = 0;
    populateShowcase(project);

    if (cardImg) {
        // Measure start layout bounds
        const startRect = cardImg.getBoundingClientRect();
        
        // Create matching temporary transition clone
        const tempImg = document.createElement("img");
        tempImg.src = cardImg.src;
        tempImg.style.position = "fixed";
        tempImg.style.top = `${startRect.top}px`;
        tempImg.style.left = `${startRect.left}px`;
        tempImg.style.width = `${startRect.width}px`;
        tempImg.style.height = `${startRect.height}px`;
        tempImg.style.objectFit = "cover";
        tempImg.style.borderRadius = "16px";
        tempImg.style.zIndex = "2500";
        tempImg.style.pointerEvents = "none";
        tempImg.style.transition = "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)";
        document.body.appendChild(tempImg);

        // Lock background document interactions
        document.body.style.overflow = "hidden";
        appWrapper.classList.add("blurred");

        // Hide actual showcase hero image temporarily during expansion
        const mainHeroImg = document.getElementById("showcase-hero-img");
        mainHeroImg.style.opacity = "0";

        // Open showcase container backdrop
        projectShowcase.classList.add("open");
        projectShowcase.setAttribute("aria-hidden", "false");

        // Force browser layout reflow before triggering animations
        tempImg.getBoundingClientRect();

        // Animate clone to end position (full screen banner height)
        tempImg.style.top = "0";
        tempImg.style.left = "0";
        tempImg.style.width = "100vw";
        tempImg.style.height = "100vh";
        tempImg.style.borderRadius = "0";

        // Clean up transition items on animation completion
        tempImg.addEventListener("transitionend", () => {
            mainHeroImg.style.opacity = "1";
            tempImg.remove();
            
            // Build intersection triggers
            initScrollObserver();
        }, { once: true });

    } else {
        // Simple fallback fade-in if card element mapping fails
        document.body.style.overflow = "hidden";
        appWrapper.classList.add("blurred");
        projectShowcase.classList.add("open");
        projectShowcase.setAttribute("aria-hidden", "false");
        
        initScrollObserver();
    }
}

function closeProjectDetails() {
    projectShowcase.classList.remove("open");
    projectShowcase.setAttribute("aria-hidden", "true");
    appWrapper.classList.remove("blurred");
    
    // Restore layout scrolls
    document.body.style.overflow = "";

    // Clear observers
    if (scrollObserver) {
        scrollObserver.disconnect();
        scrollObserver = null;
    }
}

// ==========================================================================
// 5. Scroll Reveal Intersections
// ==========================================================================
function initScrollObserver() {
    if (scrollObserver) scrollObserver.disconnect();

    const options = {
        root: showcaseScrollContainer,
        threshold: 0.08,
        rootMargin: "0px 0px -60px 0px"
    };

    scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, options);

    // Observe scroll animations in current context
    const revealElements = projectShowcase.querySelectorAll(".reveal-on-scroll");
    revealElements.forEach(el => {
        el.classList.remove("active");
        scrollObserver.observe(el);
    });
}

// ==========================================================================
// 6. Parallax Scroll Effect Engine
// ==========================================================================
showcaseScrollContainer.addEventListener("scroll", () => {
    const scrollTop = showcaseScrollContainer.scrollTop;
    
    // Parallax Hero image translate offset
    const heroImg = document.getElementById("showcase-hero-img");
    if (heroImg) {
        heroImg.style.transform = `translateY(${scrollTop * 0.35}px)`;
    }

    // Parallax Section 1 image wrapper translate offset
    const parallaxParent = projectShowcase.querySelector(".parallax-parent");
    if (parallaxParent) {
        const parentRect = parallaxParent.getBoundingClientRect();
        const parentTop = parentRect.top;
        const viewHeight = window.innerHeight;

        if (parentTop < viewHeight && parentTop + parentRect.height > 0) {
            const parallaxImg = parallaxParent.querySelector(".sc-parallax-img");
            if (parallaxImg) {
                const scrollProgress = (parentTop - viewHeight) / (viewHeight + parentRect.height);
                parallaxImg.style.transform = `translateY(${scrollProgress * 65}px)`;
            }
        }
    }
});

// ==========================================================================
// 7. Lightbox Event Handlers
// ==========================================================================
function openLightbox(imageSrc) {
    lightboxImg.src = imageSrc;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
}

// Bind Lightbox buttons
lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);

// Close Showcase bindings
closeShowcaseBtn.addEventListener("click", closeProjectDetails);
ctaBackBtn.addEventListener("click", closeProjectDetails);

// ESC Key listener to close modal or lightbox
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (lightbox.classList.contains("open")) {
            closeLightbox();
        } else if (projectShowcase.classList.contains("open")) {
            closeProjectDetails();
        }
    }
});

// ==========================================================================
// 8. Swipe/Drag from Left Edge to Close
// ==========================================================================
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let dragCurrentX = 0;
const dragCloseThreshold = 120; // threshold in px to trigger close
const edgeCaptureThreshold = 80; // capture swipe within 80px of left screen edge

function handleDragStart(x, y) {
    if (!projectShowcase.classList.contains("open")) return;
    if (x <= edgeCaptureThreshold) {
        isDragging = true;
        dragStartX = x;
        dragStartY = y;
        dragCurrentX = x;
        projectShowcase.style.transition = "none";
        const backdrop = projectShowcase.querySelector(".showcase-backdrop");
        if (backdrop) backdrop.style.transition = "none";
    }
}

function handleDragMove(x, y) {
    if (!isDragging) return;
    
    dragCurrentX = x;
    const diffX = dragCurrentX - dragStartX;
    const diffY = y - dragStartY;

    // Only allow drag to the right
    if (diffX > 0) {
        projectShowcase.style.transform = `translateX(${diffX}px)`;
        
        const backdrop = projectShowcase.querySelector(".showcase-backdrop");
        if (backdrop) {
            const opacityRatio = Math.max(0.15, 1 - (diffX / (window.innerWidth * 0.65)));
            backdrop.style.opacity = opacityRatio;
        }
    }
}

function handleDragEnd() {
    if (!isDragging) return;
    isDragging = false;
    
    const diffX = dragCurrentX - dragStartX;
    const backdrop = projectShowcase.querySelector(".showcase-backdrop");

    if (diffX > dragCloseThreshold) {
        // Successful swipe close: Slide out to right and close details
        projectShowcase.style.transition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease";
        projectShowcase.style.transform = "translateX(100vw)";
        if (backdrop) {
            backdrop.style.transition = "opacity 0.4s ease";
            backdrop.style.opacity = "0";
        }
        
        setTimeout(() => {
            closeProjectDetails();
            // Reset styles for next load
            projectShowcase.style.transform = "";
            projectShowcase.style.transition = "";
            if (backdrop) {
                backdrop.style.opacity = "";
                backdrop.style.transition = "";
            }
        }, 400);
    } else {
        // Canceled swipe: Spring back to center
        projectShowcase.style.transition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
        projectShowcase.style.transform = "translateX(0)";
        if (backdrop) {
            backdrop.style.transition = "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
            backdrop.style.opacity = "";
        }
        
        setTimeout(() => {
            projectShowcase.style.transition = "";
            if (backdrop) {
                backdrop.style.transition = "";
            }
        }, 400);
    }
}

// Touch Event Handlers
showcaseScrollContainer.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    handleDragStart(touch.clientX, touch.clientY);
}, { passive: true });

showcaseScrollContainer.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    handleDragMove(touch.clientX, touch.clientY);
    
    // Prevent default scroll behavior while dragging showcase page horizontally
    if (e.cancelable) e.preventDefault();
}, { passive: false });

showcaseScrollContainer.addEventListener("touchend", handleDragEnd);

// Mouse Event Handlers for Desktop Testing
showcaseScrollContainer.addEventListener("mousedown", (e) => {
    // Only capture left clicks
    if (e.button === 0) {
        handleDragStart(e.clientX, e.clientY);
    }
});

window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    handleDragMove(e.clientX, e.clientY);
});
window.addEventListener("mouseup", () => {
    if (isDragging) {
        handleDragEnd();
    }
});

// Touchpad Two-Finger Horizontal Scroll Swipe Close (Trackpad drag to the right)
let accumulatedDeltaX = 0;
let wheelResetTimeout = null;

showcaseScrollContainer.addEventListener("wheel", (e) => {
    if (!projectShowcase.classList.contains("open")) return;
    
    // Check if scroll is primarily horizontal and moving to the right (deltaX < 0)
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        if (e.deltaX < 0) {
            // Prevent default browser history swipe-back navigation overlay
            e.preventDefault();
            
            accumulatedDeltaX += Math.abs(e.deltaX);
            
            // Translate showcase container slightly for visual swipe progress feedback
            const dragOffset = Math.min(220, accumulatedDeltaX * 0.75);
            projectShowcase.style.transform = `translateX(${dragOffset}px)`;
            projectShowcase.style.transition = "none";
            
            const backdrop = projectShowcase.querySelector(".showcase-backdrop");
            if (backdrop) {
                backdrop.style.transition = "none";
                const opacityRatio = Math.max(0.15, 1 - (dragOffset / (window.innerWidth * 0.65)));
                backdrop.style.opacity = opacityRatio;
            }

            // Debounced reset to spring back if they pause/stop swipe before threshold
            clearTimeout(wheelResetTimeout);
            wheelResetTimeout = setTimeout(() => {
                if (accumulatedDeltaX < 140) {
                    projectShowcase.style.transition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
                    projectShowcase.style.transform = "translateX(0)";
                    if (backdrop) {
                        backdrop.style.transition = "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
                        backdrop.style.opacity = "";
                    }
                }
                accumulatedDeltaX = 0;
            }, 180);

            // If swipe threshold reached, trigger slide-out close
            if (accumulatedDeltaX >= 140) {
                accumulatedDeltaX = 0;
                clearTimeout(wheelResetTimeout);
                
                projectShowcase.style.transition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease";
                projectShowcase.style.transform = "translateX(100vw)";
                if (backdrop) {
                    backdrop.style.transition = "opacity 0.4s ease";
                    backdrop.style.opacity = "0";
                }
                
                setTimeout(() => {
                    closeProjectDetails();
                    projectShowcase.style.transform = "";
                    projectShowcase.style.transition = "";
                    if (backdrop) {
                        backdrop.style.opacity = "";
                        backdrop.style.transition = "";
                    }
                }, 400);
            }
        }
    }
}, { passive: false });

// ==========================================================================
// 9. Dark & Light Theme State Toggle
// ==========================================================================
function initTheme() {
    const savedTheme = localStorage.getItem("sqac-theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("sqac-theme", nextTheme);
}

themeToggleBtn.addEventListener("click", toggleTheme);

// ==========================================================================
// 9. Initialize Engine on DOM Load
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderProjects();
});
