(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pages = [...document.querySelectorAll(".project-page")];
    const rail = document.getElementById("project-rail");
    const ticker = document.querySelector(".ticker");
    const progress = document.querySelector(".scroll-progress span");
    const hero = document.querySelector(".hero");
    const aura = document.querySelector(".pointer-aura");

    if (motionQuery.matches) {
        root.classList.remove("motion-ready");
        return;
    }

    pages.forEach((page, index) => {
        page.style.setProperty("--page-hue", String(258 + index * 11));
        const bigNumber = page.querySelector(".project-bignum");
        bigNumber.dataset.target = bigNumber.textContent.trim();
        bigNumber.textContent = "00";
        const dot = rail.querySelectorAll(".rail-dot")[index];
        if (dot) dot.style.setProperty("--i", String(index));
    });

    function animateNumber(element) {
        if (element.dataset.counted) return;
        element.dataset.counted = "true";
        const target = Number(element.dataset.target);
        const start = performance.now();
        const duration = 850;

        function tick(now) {
            const progressValue = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progressValue, 3);
            element.textContent = String(Math.round(target * eased)).padStart(2, "0");
            if (progressValue < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    }

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            if (entry.target.classList.contains("project-page")) {
                animateNumber(entry.target.querySelector(".project-bignum"));
            }
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.14 });

    const activeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
    }, { rootMargin: "120px 0px" });

    pages.forEach(page => {
        revealObserver.observe(page);
        activeObserver.observe(page);
    });
    document.querySelectorAll(".updates, .site-footer").forEach(section => revealObserver.observe(section));

    if (ticker) {
        new IntersectionObserver(entries => {
            ticker.classList.toggle("is-paused", !entries[entries.length - 1].isIntersecting);
        }, { rootMargin: "80px" }).observe(ticker);
    }

    let scrollQueued = false;

    function updateScrollEffects() {
        scrollQueued = false;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
        progress.style.transform = `scaleX(${ratio})`;

        hero.style.setProperty("--hero-parallax", `${Math.min(window.scrollY, window.innerHeight) * 0.12}px`);

        pages.forEach(page => {
            const rect = page.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
            const distanceFromCenter = rect.top + rect.height / 2 - window.innerHeight / 2;
            page.querySelector(".project-bignum").style.setProperty("--parallax-y", `${distanceFromCenter * -0.045}px`);
        });
    }

    function queueScrollEffects() {
        if (scrollQueued) return;
        scrollQueued = true;
        requestAnimationFrame(updateScrollEffects);
    }

    window.addEventListener("scroll", queueScrollEffects, { passive: true });
    window.addEventListener("resize", queueScrollEffects);
    updateScrollEffects();

    if (aura && hero) {
        hero.addEventListener("pointermove", event => {
            const rect = hero.getBoundingClientRect();
            aura.style.setProperty("--x", `${event.clientX - rect.left}px`);
            aura.style.setProperty("--y", `${event.clientY - rect.top}px`);
        });
    }

    if (window.matchMedia("(pointer: fine)").matches) {
        document.querySelectorAll(".primary-link, .project-links a").forEach(element => {
            element.addEventListener("pointermove", event => {
                const rect = element.getBoundingClientRect();
                const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
                const y = (event.clientY - rect.top - rect.height / 2) * 0.22;
                element.style.translate = `${x}px ${y}px`;
            });
            element.addEventListener("pointerleave", () => {
                element.style.translate = "0px 0px";
            });
        });
    }

    // Page transition: a curtain wipes up while the jump between project pages happens underneath.
    const curtain = document.createElement("div");
    curtain.className = "page-curtain";
    curtain.setAttribute("aria-hidden", "true");
    curtain.innerHTML = '<div class="curtain-inner"><span class="curtain-num"></span><span class="curtain-title"></span></div>';
    document.body.appendChild(curtain);
    const curtainNum = curtain.querySelector(".curtain-num");
    const curtainTitle = curtain.querySelector(".curtain-title");
    const pageById = new Map(pages.map((page, index) => [page.id, { page, number: String(index + 1).padStart(2, "0") }]));
    let transitioning = false;

    function goToProject(id, push) {
        const entry = pageById.get(id);
        if (!entry || transitioning) return;
        transitioning = true;
        curtainNum.textContent = entry.number;
        curtainTitle.textContent = entry.page.querySelector("h2").textContent;
        curtain.classList.remove("is-out");
        void curtain.offsetWidth;
        curtain.classList.add("is-in");

        window.setTimeout(() => {
            entry.page.classList.remove("is-visible");
            entry.page.scrollIntoView({ behavior: "instant", block: "start" });
            if (push) history.pushState(null, "", `#${id}`);
            entry.page.setAttribute("tabindex", "-1");
            entry.page.focus({ preventScroll: true });
            curtain.classList.remove("is-in");
            curtain.classList.add("is-out");
            window.requestAnimationFrame(() => entry.page.classList.add("is-visible"));
            queueScrollEffects();
        }, 560);

        window.setTimeout(() => {
            curtain.classList.remove("is-out");
            transitioning = false;
        }, 1180);
    }

    document.addEventListener("click", event => {
        if (motionQuery.matches || event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;
        const id = link.getAttribute("href").slice(1);
        if (!pageById.has(id)) return;
        event.preventDefault();
        goToProject(id, true);
    });

    window.addEventListener("popstate", () => {
        const id = location.hash.slice(1);
        if (pageById.has(id) && !motionQuery.matches) goToProject(id, false);
    });

    motionQuery.addEventListener("change", event => {
        root.classList.toggle("motion-ready", !event.matches);
        if (event.matches) {
            pages.forEach(page => {
                page.classList.add("is-visible");
                const bigNumber = page.querySelector(".project-bignum");
                bigNumber.textContent = bigNumber.dataset.target;
            });
        } else {
            queueScrollEffects();
        }
    });
})();