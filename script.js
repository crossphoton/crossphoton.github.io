const projects = [
    {
        id: "extended-2fa",
        icon: "🔐",
        title: "Extended 2FA",
        summary: "A browser-based authenticator app. Scan a QR code and get TOTP codes without installing anything heavy.",
        tags: ["Web", "PWA", "JavaScript"],
        tagline: "Google Authenticator, but as a 2.3 MB progressive web app.",
        problem: "Authenticator apps are usually native installs. I wanted the same TOTP flow in the browser, unlocked with the device's own fingerprint or PIN, and small enough to install from a link.",
        how: "Built a PWA that scans the provider's QR code and stores the TOTP secret in localStorage. Opening the app asks for platform authentication through WebAuthn before showing codes. The app shell is cached so it works offline and can be added to the home screen.",
        highlights: [
            "TOTP generation and QR scanning fully in the browser",
            "WebAuthn platform authentication as the app lock",
            "Installable PWA, about 2.3 MB after install",
            "Chrome-only today; secrets live in localStorage"
        ],
        stack: ["JavaScript", "PWA", "WebAuthn", "TOTP", "localStorage"],
        links: [
            { label: "Open app", url: "https://2fa.crossphoton.tech" },
            { label: "Source", url: "https://github.com/crossphoton/extended-2fa", secondary: true }
        ]
    },
    {
        id: "diploy",
        icon: "🚀",
        title: "Diploy",
        summary: "A small Go utility that turns a YAML file into deployment webhooks for a Linux server.",
        tags: ["Go", "DevOps", "CLI"],
        tagline: "git push, then let the server update, build and restart itself.",
        problem: "Deploying side projects meant SSHing into a machine and running the same pull, build and restart steps every time. I wanted a webhook I could point GitHub at, plus a CLI for manual runs.",
        how: "diploy server starts an HTTP server. Each app is defined in diploy.yml with update, build and run commands. diploy add registers the config and exposes POST endpoints per app. A sequence endpoint chains steps like stop+update+build+run, so one request redeploys the whole app.",
        highlights: [
            "Per-app update, build and run commands in diploy.yml",
            "Webhook endpoints plus a CLI for the same operations",
            "Sequence endpoint for zero-downtime-style chained deploys",
            "No auth yet, so it expects a firewalled or private server"
        ],
        stack: ["Go", "YAML", "HTTP", "Shell", "GitHub webhooks"],
        links: [
            { label: "Source", url: "https://github.com/crossphoton/diploy" }
        ]
    },
    {
        id: "tnp-portal",
        icon: "🎓",
        title: "TNP Portal",
        summary: "A placement cell portal for IIIT Raichur, with a REST API, sessions and a separate web frontend.",
        tags: ["Web", "Node.js", "PostgreSQL"],
        tagline: "Training and placement workflows for a college cell.",
        problem: "The training and placement cell needed a dedicated portal instead of scattered spreadsheets and manual coordination.",
        how: "The backend is a Node.js REST API split into api, database and user modules. Postgres stores the data and Redis handles sessions and expiry notifications. The frontend is deployed separately on Vercel and talks to this API.",
        highlights: [
            "REST API with user and session management",
            "Postgres for data, Redis for sessions and expiry events",
            "Docker Compose setup for the full local stack",
            "Separate frontend deployment"
        ],
        stack: ["Node.js", "Express", "PostgreSQL", "Redis", "Docker"],
        links: [
            { label: "Open portal", url: "http://tnp-portal-frontend.vercel.app" },
            { label: "Server source", url: "https://github.com/crossphoton/tnp-portal-server", secondary: true },
            { label: "Frontend source", url: "https://gitlab.com/crossphoton/tnp-portal", secondary: true }
        ]
    },
    {
        id: "aims-automation",
        icon: "🤖",
        title: "AIMS Automation",
        summary: "A Chrome extension and a grade-watching script that made the college AIMS portal less painful.",
        tags: ["Python", "JavaScript", "Automation"],
        tagline: "Stop refreshing the portal to check grades.",
        problem: "The institute AIMS portal needed repeated logins for routine tasks like captcha entry and grade checks. I wanted those chores handled automatically.",
        how: "AIMS-Extension is a Chrome extension for captcha filling, grade printing and other portal shortcuts. AIMS-Grades-Script is a Python worker that polls the portal with your session cookie and emails you when grades change. It can run locally or deploy to Heroku with a one-click button.",
        highlights: [
            "Chrome extension for captcha filling and grade printing",
            "Python poller that emails on grade updates",
            "One-click Heroku deploy or local run",
            "Adaptable to other institutes using the same AIMS portal"
        ],
        stack: ["Python", "JavaScript", "Chrome Extension", "Heroku", "SMTP"],
        links: [
            { label: "Extension", url: "https://github.com/crossphoton/AIMS-Extension" },
            { label: "Grades script", url: "https://github.com/crossphoton/AIMS-Grades-Script", secondary: true }
        ]
    },
    {
        id: "captcha-microservice",
        icon: "🧩",
        title: "Captcha Microservice",
        summary: "A REST service that generates image and math captchas and verifies answers with JWTs.",
        tags: ["Node.js", "API", "Security"],
        tagline: "Captcha as a small standalone service.",
        problem: "Captcha logic gets copy-pasted into every app. I wanted it as one service any backend could call.",
        how: "Clients request an image or math captcha. The response body is the raw image and the X-Captcha-Session-Id header identifies the challenge. The answer goes to /verify, which returns a signed JWT on success. That token can then be validated server-side or client-side.",
        highlights: [
            "Image-to-text and math challenge captchas",
            "Session id returned in a response header",
            "JWT issued only for a correct answer",
            "Verification and token validation endpoints"
        ],
        stack: ["Node.js", "REST", "JWT", "Canvas"],
        links: [
            { label: "Source", url: "https://github.com/crossphoton/captcha-microservice" }
        ]
    },
    {
        id: "email-microservice",
        icon: "✉️",
        title: "Email Microservice",
        summary: "A gRPC email service for microservice setups, with standard, raw and templated sends.",
        tags: ["Go", "gRPC", "Backend"],
        tagline: "One gRPC contract for all outbound email.",
        problem: "Services in a microservice system should not each own SMTP config and templating. Email belongs behind one internal API.",
        how: "The service exposes SendEmail for plain or HTML mail, SendRawEmail for RFC822 bytes, and SendEmailWithTemplate for pre-registered templates with parameters. SMTP settings come from environment variables. Prometheus metrics run on a separate port, and a flag disables real sending for tests.",
        highlights: [
            "Standard, raw RFC822 and templated email RPCs",
            "Attachments, headers and template parameters",
            "Environment-based SMTP configuration",
            "Prometheus metrics port and a disable-email test mode"
        ],
        stack: ["Go", "gRPC", "SMTP", "Prometheus", "Docker"],
        links: [
            { label: "Source", url: "https://github.com/crossphoton/email-microservice" }
        ]
    },
    {
        id: "drive-encrypt",
        icon: "🗄️",
        title: "drive-encrypt",
        summary: "A Go CLI for encrypting files in place, with push, pull, list, remove and a small file server.",
        tags: ["Go", "CLI", "Security"],
        tagline: "Encrypt files before they leave your machine.",
        problem: "I wanted a simple local way to encrypt files before storing or sharing them, without a heavy sync client.",
        how: "The CLI works in the directory holding the binary. push encrypts a file, pull decrypts it, and ls and rm manage what is there. A serve command starts an HTTP file server when you need access over the network. Prebuilt binaries are published in GitHub releases.",
        highlights: [
            "push, pull, ls and rm commands for encrypted files",
            "Password flag or shell alias for repeat use",
            "serve command for HTTP access",
            "Prebuilt release binaries"
        ],
        stack: ["Go", "CLI", "Cryptography", "HTTP"],
        links: [
            { label: "Source", url: "https://github.com/crossphoton/drive-encrypt" },
            { label: "Releases", url: "https://github.com/crossphoton/drive-encrypt/releases", secondary: true }
        ]
    },
    {
        id: "status-cron",
        icon: "📈",
        title: "status-cron",
        summary: "A cron job that collects health data points for a status page across HTTP, Redis, SQL and MongoDB.",
        tags: ["Go", "DevOps", "Monitoring"],
        tagline: "The data collector behind a status page.",
        problem: "A status page needs regular health checks, not just a green badge. I wanted one binary that records data points for different service types every minute.",
        how: "Run the binary from cron. It reads service definitions from a Postgres table or a JSON file and checks each configured service. HTTP checks verify the expected status code. Redis, SQL and MongoDB services use their own connection data. Each run adds a data point for the status page to render.",
        highlights: [
            "Checks HTTP, Redis, SQL and MongoDB services",
            "Service config from Postgres or a JSON file",
            "Per-service cron schedule and expected status",
            "Designed to run every minute from system cron"
        ],
        stack: ["Go", "Cron", "PostgreSQL", "Redis", "MongoDB"],
        links: [
            { label: "Source", url: "https://github.com/crossphoton/status-cron" }
        ]
    },
    {
        id: "contrast-stretching-gpu",
        icon: "GPU",
        title: "Contrast Stretching on GPU",
        summary: "Five CUDA reduction kernels for image contrast stretching, tuned from a 73 ms CPU scan to a sub-millisecond kernel.",
        tags: ["CUDA", "GPU", "Research"],
        tagline: "The same min/max reduction, made about 97× faster.",
        problem: "Contrast stretching needs the minimum and maximum intensity in an image. A sequential CPU scan is simple but slow. I wanted to see how far CUDA kernel design could push the same operation.",
        how: "The notebook writes CUDA C++ for five shared-memory reduction kernels, compiles them with nvcc and benchmarks them with nvprof on 2^22 integers. Each version removes a bottleneck: divergent branches, shared-memory bank conflicts, extra synchronization and idle warps.",
        highlights: [
            "Interleaved and sequential shared-memory addressing",
            "Non-divergent branches and compare-during-load",
            "Warp unrolling plus a CPU cross-check",
            "Kernel time falls from 73,611 µs to 755 µs, with 22.22 GB/s bandwidth"
        ],
        stack: ["CUDA", "C++", "Jupyter", "nvprof", "Reduction"],
        links: [
            { label: "Source and results", url: "https://github.com/crossphoton/contrast-stretching-GPU" }
        ]
    },
    {
        id: "matmul-computations",
        icon: "MM",
        title: "Matrix Multiplication Speedup",
        summary: "A C benchmark comparing single-threaded, multithreaded and multiprocess matrix multiplication.",
        tags: ["C", "Systems", "Research"],
        tagline: "One operation, three ways to use the machine.",
        problem: "How much does parallelism help a CPU-bound operation, and what does each model cost? This benchmark answers it by running the same matrix multiplication three ways.",
        how: "matmul.c generates random matrices, runs the multiplication in single-threaded, pthread and process-based modes, and reports wall-clock time and speedup. Interactive mode accepts your own matrices; the default benchmark mode prints timing only.",
        highlights: [
            "POSIX threads and processes behind one CLI",
            "Configurable dimensions with --ar, --ac, --br and --bc",
            "Interactive input mode plus random benchmark inputs",
            "Timing comparisons collected in a written report"
        ],
        stack: ["C", "pthreads", "Processes", "CLI", "Benchmarking"],
        links: [
            { label: "Source", url: "https://github.com/crossphoton/matmul-computations" },
            { label: "Report", url: "https://github.com/crossphoton/matmul-computations/blob/master/Report.pdf", secondary: true }
        ]
    },
    {
        id: "computational-geometry",
        icon: "CG",
        title: "Computational Geometry",
        summary: "A divide-and-conquer convex hull implementation from an advanced algorithms course.",
        tags: ["Python", "Algorithms", "Research"],
        tagline: "Finding the shape that wraps every point.",
        problem: "Coursework for CS314 Advanced Algorithms at IIIT Raichur: implement and understand convex hull instead of calling a library.",
        how: "The Python module implements a divide-and-conquer convex hull. A separate driver script exercises the algorithm with point sets, keeping the geometry code independent from the example run.",
        highlights: [
            "Divide-and-conquer convex hull",
            "Separate algorithm and driver files",
            "Built for CS314 at IIIT Raichur",
            "A small codebase meant for study, not a geometry library"
        ],
        stack: ["Python", "Divide and conquer", "Computational geometry"],
        links: [
            { label: "Source", url: "https://github.com/crossphoton/computational-geometry" },
            { label: "Convex hull code", url: "https://github.com/crossphoton/computational-geometry/tree/master/convex_hull", secondary: true }
        ]
    },
    {
        id: "work-stealing-dequeues",
        icon: "WS",
        title: "Work-Stealing Deques",
        summary: "Bounded and unbounded concurrent work-stealing deques with a Fibonacci-task benchmark.",
        tags: ["C++", "Concurrency", "Research"],
        tagline: "Keeping worker threads busy without a central queue.",
        problem: "In a task scheduler, idle threads should steal work instead of waiting. This project explores the deque designs that make that possible and measures their behavior.",
        how: "Three queue implementations sit behind a benchmark harness: a bounded deque, an unbounded deque and a work-stealing queue. Balanced and skewed Fibonacci workloads run across configurable thread and task counts, with results written to logs.",
        highlights: [
            "Bounded, unbounded and work-stealing queue implementations",
            "Balanced and skewed Fibonacci benchmarks",
            "Configurable thread count and tasks per thread",
            "Makefile build plus a short paper and run logs"
        ],
        stack: ["C++", "Concurrency", "Work stealing", "Make", "Benchmarking"],
        links: [
            { label: "Source", url: "https://github.com/crossphoton/work-stealing-dequeues" },
            { label: "Paper", url: "https://github.com/crossphoton/work-stealing-dequeues/blob/master/Work%20Stealing%20Dequeues.pdf", secondary: true }
        ]
    },
    {
        id: "df-gan-study",
        icon: "DF",
        title: "DF-GAN",
        summary: "A study fork of the official PyTorch implementation of Deep Fusion GAN for text-to-image synthesis.",
        tags: ["PyTorch", "GAN", "Research", "Fork"],
        tagline: "Reading a text-to-image paper through its reference code.",
        problem: "Text-to-image models are easier to understand when the paper and executable model sit side by side. This fork is a study copy of the DF-GAN authors' reference implementation, not my own research.",
        how: "The repository contains the official one-stage DF-GAN model and training configurations for CUB and COCO. It is useful for tracing how text embeddings feed the deep-fusion generator and how the discriminator shapes training.",
        highlights: [
            "Official PyTorch code for the DF-GAN paper",
            "CUB and COCO training and evaluation configurations",
            "Deep Fusion Generative Adversarial Network architecture",
            "Clearly marked as a fork for study, not original work"
        ],
        stack: ["Python", "PyTorch", "GANs", "Text-to-image", "Research"],
        links: [
            { label: "Study fork", url: "https://github.com/crossphoton/DF-GAN" },
            { label: "Paper", url: "https://arxiv.org/abs/2008.05865", secondary: true }
        ]
    }
];

const projectMarks = {
    "extended-2fa": "2F",
    "diploy": "DP",
    "tnp-portal": "TP",
    "aims-automation": "AM",
    "captcha-microservice": "CM",
    "email-microservice": "EM",
    "drive-encrypt": "DE",
    "status-cron": "SC",
    "contrast-stretching-gpu": "CS",
    "matmul-computations": "MM",
    "computational-geometry": "CG",
    "work-stealing-dequeues": "WS",
    "df-gan-study": "DF"
};

const projectOrder = [
    "diploy",
    "status-cron",
    "extended-2fa",
    "email-microservice",
    "captcha-microservice",
    "tnp-portal",
    "aims-automation",
    "drive-encrypt",
    "contrast-stretching-gpu",
    "matmul-computations",
    "computational-geometry",
    "work-stealing-dequeues",
    "df-gan-study"
];
const orderIndex = new Map(projectOrder.map((id, index) => [id, index]));
projects.sort((a, b) => (orderIndex.get(a.id) ?? 99) - (orderIndex.get(b.id) ?? 99));

// One full-screen page per project. All strings below are literals defined in this file.
const pagesRoot = document.getElementById("project-pages");
const rail = document.getElementById("project-rail");
const projectsRoot = document.getElementById("projects");
const total = String(projects.length).padStart(2, "0");

projects.forEach((project, index) => {
    const number = String(index + 1).padStart(2, "0");
    const previous = projects[index - 1];
    const next = projects[index + 1];
    const page = document.createElement("section");
    page.className = "project-page";
    page.id = project.id;
    page.setAttribute("aria-labelledby", `${project.id}-title`);
    page.innerHTML = `
        <span class="project-bignum" aria-hidden="true">${number}</span>
        <div class="project-page-inner">
            <header class="project-lead">
                <p class="project-kicker"><span class="project-mark" aria-hidden="true">${projectMarks[project.id]}</span>PROJECT ${number} / ${total}</p>
                <h2 id="${project.id}-title">${project.title}</h2>
                <p class="project-tagline">${project.tagline}</p>
                <p class="project-tags">${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</p>
                <div class="project-links">
                    ${project.links.map(link => `<a href="${link.url}" target="_blank" rel="noopener" class="${link.secondary ? "secondary" : ""}">${link.label} ↗</a>`).join("")}
                </div>
            </header>
            <div class="project-body">
                <div class="project-block">
                    <h3>The problem</h3>
                    <p>${project.problem}</p>
                </div>
                <div class="project-block">
                    <h3>How it works</h3>
                    <p>${project.how}</p>
                </div>
                <div class="project-block">
                    <h3>What is inside</h3>
                    <ul>${project.highlights.map(item => `<li>${item}</li>`).join("")}</ul>
                </div>
                <div class="project-block">
                    <h3>Built with</h3>
                    <p class="stack-line">${project.stack.join(" · ")}</p>
                </div>
            </div>
        </div>
        <footer class="project-pager">
            ${previous ? `<a href="#${previous.id}">← ${previous.title}</a>` : `<a href="#top">← Back to top</a>`}
            ${next ? `<a href="#${next.id}">${next.title} →</a>` : `<a href="#updates">Stay in touch →</a>`}
        </footer>
    `;
    pagesRoot.appendChild(page);

    const dot = document.createElement("a");
    dot.href = `#${project.id}`;
    dot.className = "rail-dot";
    dot.dataset.id = project.id;
    dot.setAttribute("aria-label", `${number} ${project.title}`);
    dot.innerHTML = `<span class="rail-number">${number}</span><span class="rail-label">${project.title}</span>`;
    rail.appendChild(dot);
});

// Light up the rail dot for the page in view, and show the rail only inside the projects area.
const railDots = [...rail.querySelectorAll(".rail-dot")];
const pageObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        railDots.forEach(dot => {
            if (dot.dataset.id === entry.target.id) dot.setAttribute("aria-current", "true");
            else dot.removeAttribute("aria-current");
        });
    });
}, { rootMargin: "-45% 0px -45% 0px" });
pagesRoot.querySelectorAll(".project-page").forEach(page => pageObserver.observe(page));

new IntersectionObserver(entries => {
    rail.classList.toggle("is-visible", entries[entries.length - 1].isIntersecting);
}, { rootMargin: "-30% 0px -30% 0px" }).observe(projectsRoot);

// Interactive light trail for the hero. It only draws while the pointer moves.
const canvas = document.getElementById("light-canvas");
const hero = document.querySelector(".hero");
const canvasStatus = document.getElementById("canvas-status");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas && hero && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    const glowRGB = getComputedStyle(document.documentElement).getPropertyValue("--glow-rgb").trim();
    let width = 0;
    let height = 0;
    let points = [];
    let pulses = [];
    let frame = null;
    let statusTimer;

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function setStatus(text) {
        canvasStatus.textContent = text;
        clearTimeout(statusTimer);
        statusTimer = setTimeout(() => {
            canvasStatus.textContent = "MOVE TO BEND LIGHT";
        }, 1600);
    }

    function scheduleFrame() {
        if (frame === null) frame = requestAnimationFrame(drawLight);
    }

    function drawLight() {
        frame = null;
        ctx.clearRect(0, 0, width, height);
        points.forEach(point => { point.life -= 0.018; });
        points = points.filter(point => point.life > 0);
        pulses.forEach(pulse => {
            pulse.radius += 2.8;
            pulse.life -= 0.012;
        });
        pulses = pulses.filter(pulse => pulse.life > 0);

        for (let i = 1; i < points.length; i++) {
            const previous = points[i - 1];
            const point = points[i];
            ctx.beginPath();
            ctx.moveTo(previous.x, previous.y);
            ctx.lineTo(point.x, point.y);
            ctx.lineWidth = 0.5 + point.life * 2;
            ctx.strokeStyle = `rgba(${glowRGB}, ${point.life * 0.55})`;
            ctx.stroke();
        }

        points.forEach(point => {
            ctx.beginPath();
            ctx.arc(point.x, point.y, 1.2 + point.life, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${glowRGB}, ${point.life * 0.75})`;
            ctx.fill();
        });

        pulses.forEach(pulse => {
            ctx.beginPath();
            ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = `rgba(${glowRGB}, ${pulse.life * 0.65})`;
            ctx.stroke();
        });

        if (points.length || pulses.length) scheduleFrame();
    }

    hero.addEventListener("pointermove", event => {
        const rect = canvas.getBoundingClientRect();
        points.push({
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
            life: 1
        });
        if (points.length > 55) points.shift();
        setStatus("LIGHT IN MOTION");
        scheduleFrame();
    });

    hero.addEventListener("pointerdown", event => {
        const rect = canvas.getBoundingClientRect();
        pulses.push({
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
            radius: 4,
            life: 1
        });
        setStatus("PHOTON RELEASED");
        scheduleFrame();
    });

    hero.addEventListener("pointerleave", () => {
        canvasStatus.textContent = "MOVE TO BEND LIGHT";
    });

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
}

// Theme toggle
const themeToggle = document.getElementById("theme-toggle");

function syncThemeToggle() {
    const isDark = document.documentElement.dataset.theme !== "light";
    themeToggle.textContent = isDark ? "Light" : "Dark";
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
}

themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    try {
        localStorage.setItem("cp-theme", nextTheme);
    } catch (_) {}
    syncThemeToggle();
});

syncThemeToggle();

// Email list signup
const signupForm = document.getElementById("signup-form");
const signupStatus = document.getElementById("signup-status");

signupForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (signupForm.elements._honey.value) return;

    const submitButton = signupForm.querySelector("button[type='submit']");
    const email = signupForm.elements.email.value.trim();
    submitButton.disabled = true;
    signupStatus.dataset.error = "false";
    signupStatus.textContent = "Sending…";

    try {
        const response = await fetch("https://formsubmit.co/ajax/crossphoton@gmail.com", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                email,
                consent: "yes",
                list: "general",
                _subject: "New CrossPhoton email-list signup",
                _template: "table"
            })
        });
        if (!response.ok) throw new Error("Signup failed");
        signupForm.reset();
        signupStatus.textContent = "Thanks — your signup was sent.";
    } catch (_) {
        signupStatus.dataset.error = "true";
        signupStatus.textContent = "Could not send your signup. Try again in a moment.";
    } finally {
        submitButton.disabled = false;
    }
});

// Header gets a backdrop once the page scrolls.
const siteHeader = document.querySelector(".site-header");
function syncHeader() {
    siteHeader.classList.toggle("is-stuck", window.scrollY > 24);
}
window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();
