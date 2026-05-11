/* ═══════════════════════════════════════════
   HACKER-PRO PORTFOLIO — Main JavaScript
   Three.js | GSAP | Typewriter | Terminal
   ═══════════════════════════════════════════ */

(function () {
    "use strict";

    // ─── i18n State ───
    const typewriterPhrases = {
        en: ["Full-Stack Developer", "AI Engineering Student", "Systems Architect", "Problem Solver", "Open Source Contributor"],
        ar: ["مبرمج Full-Stack", "طالب هندسة ذكاء اصطناعي", "مهندس أنظمة", "حلّال مشاكل", "مساهم في المصادر المفتوحة"]
    };
    let currentLang = localStorage.getItem("portfolio_lang") || "en";

    // ─── Boot / Loading Screen ───
    const bootLines = [
        "> Initializing system...",
        "> Loading modules: THREE.js ✓",
        "> Loading modules: GSAP ✓",
        "> Compiling shaders...",
        "> Mounting components...",
        "> System ready."
    ];

    function runBoot() {
        const bootText = document.getElementById("boot-text");
        const bootBar = document.getElementById("boot-bar");
        const loader = document.getElementById("loader");
        let i = 0;
        const interval = setInterval(() => {
            if (i < bootLines.length) {
                bootText.textContent += bootLines[i] + "\n";
                bootBar.style.width = ((i + 1) / bootLines.length * 100) + "%";
                i++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    loader.classList.add("done");
                    startAnimations();
                }, 400);
            }
        }, 300);
    }
    runBoot();

    // ─── Three.js Particle Field ───
    function initParticles() {
        const canvas = document.getElementById("three-canvas");
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const count = 1200;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const neonG = { r: 0, g: 1, b: 0.584 };
        const purpleC = { r: 0.44, g: 0, b: 1 };

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
            const t = Math.random();
            colors[i * 3] = neonG.r + (purpleC.r - neonG.r) * t;
            colors[i * 3 + 1] = neonG.g + (purpleC.g - neonG.g) * t;
            colors[i * 3 + 2] = neonG.b + (purpleC.b - neonG.b) * t;
        }
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.03,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            sizeAttenuation: true
        });
        const points = new THREE.Points(geometry, material);
        scene.add(points);

        camera.position.z = 6;
        let mouseX = 0, mouseY = 0;
        window.addEventListener("mousemove", (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        function animate() {
            requestAnimationFrame(animate);
            points.rotation.y += 0.0005;
            points.rotation.x += 0.0002;
            points.rotation.y += mouseX * 0.0008;
            points.rotation.x += mouseY * 0.0005;
            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener("resize", () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
    initParticles();

    // ─── Custom Cursor ───
    const cursorDot = document.getElementById("cursor-dot");
    const cursorRing = document.getElementById("cursor-ring");
    let cx = 0, cy = 0, rx = 0, ry = 0;

    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener("mousemove", (e) => {
            cx = e.clientX; cy = e.clientY;
            cursorDot.style.left = cx + "px";
            cursorDot.style.top = cy + "px";
        });
        function animateRing() {
            rx += (cx - rx) * 0.15;
            ry += (cy - ry) * 0.15;
            cursorRing.style.left = rx + "px";
            cursorRing.style.top = ry + "px";
            requestAnimationFrame(animateRing);
        }
        animateRing();

        const hoverTargets = "a, button, input, textarea, .skill-tag, .glass-card, .btn-primary, .btn-secondary";
        document.addEventListener("mouseover", (e) => {
            if (e.target.closest(hoverTargets)) document.body.classList.add("cursor-hover");
        });
        document.addEventListener("mouseout", (e) => {
            if (e.target.closest(hoverTargets)) document.body.classList.remove("cursor-hover");
        });
    }

    // ─── Navigation ───
    const navbar = document.getElementById("navbar");
    let lastScroll = 0;
    window.addEventListener("scroll", () => {
        const y = window.scrollY;
        if (y > 100) navbar.classList.add("visible");
        else navbar.classList.remove("visible");
        lastScroll = y;
    });

    // Mobile menu
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileBtn) {
        mobileBtn.addEventListener("click", () => {
            const open = mobileMenu.style.opacity === "1";
            mobileMenu.style.opacity = open ? "0" : "1";
            mobileMenu.style.pointerEvents = open ? "none" : "auto";
            mobileBtn.textContent = open ? "☰" : "✕";
        });
        mobileMenu.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => {
                mobileMenu.style.opacity = "0";
                mobileMenu.style.pointerEvents = "none";
                mobileBtn.textContent = "☰";
            });
        });
    }

    // ─── GSAP & Scroll Animations ───
    function startAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        // Hero entrance
        const heroTl = gsap.timeline({ delay: 0.2 });
        heroTl.to("#hero-prompt", { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" })
            .to("#hero-name", { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.3")
            .to("#hero-subtitle", { opacity: 1, duration: 0.5, ease: "power3.out" }, "-=0.3")
            .to("#hero-typewriter", { opacity: 1, duration: 0.5 }, "-=0.3")
            .to("#hero-cta", { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.2")
            .to("#hero-stats", { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.3");

        // Section reveals
        document.querySelectorAll(".reveal-up").forEach((el) => {
            ScrollTrigger.create({
                trigger: el,
                start: "top 85%",
                onEnter: () => el.classList.add("visible"),
            });
        });

        // Skill bar fills
        document.querySelectorAll(".skill-fill").forEach((bar) => {
            ScrollTrigger.create({
                trigger: bar,
                start: "top 90%",
                onEnter: () => bar.classList.add("animate"),
            });
        });

        // Section headers
        gsap.utils.toArray(".section-header").forEach((header) => {
            gsap.from(header, {
                scrollTrigger: { trigger: header, start: "top 85%" },
                opacity: 0, y: 30, duration: 0.8, ease: "power3.out"
            });
        });

        startTypewriter();
    }

    // ─── Typewriter Effect ───
    function startTypewriter() {
        const el = document.getElementById("typewriter-text");
        let phraseIdx = 0, charIdx = 0, deleting = false;

        function getPhrase() {
            const phrases = typewriterPhrases[currentLang] || typewriterPhrases.en;
            return phrases[phraseIdx % phrases.length];
        }

        function type() {
            const current = getPhrase();
            if (!deleting) {
                el.textContent = current.substring(0, charIdx + 1);
                charIdx++;
                if (charIdx === current.length) {
                    deleting = true;
                    setTimeout(type, 2000);
                    return;
                }
                setTimeout(type, 80 + Math.random() * 40);
            } else {
                el.textContent = current.substring(0, charIdx - 1);
                charIdx--;
                if (charIdx === 0) {
                    deleting = false;
                    phraseIdx = (phraseIdx + 1) % (typewriterPhrases[currentLang] || typewriterPhrases.en).length;
                    setTimeout(type, 500);
                    return;
                }
                setTimeout(type, 40);
            }
        }
        type();
    }

    // ─── Interactive Terminal ───
    const terminalInput = document.getElementById("terminal-input");
    const terminalOutput = document.getElementById("terminal-output");
    const terminalBody = document.getElementById("terminal-body");

    const commands = {
        help: () => [
            "<span class='text-neon'>Available commands:</span>",
            "  about       — Who am I",
            "  skills      — Technical stack",
            "  projects    — Key projects",
            "  education   — Academic background",
            "  contact     — Get in touch",
            "  whoami      — Quick identity",
            "  neofetch    — System info",
            "  clear       — Clear terminal",
            "  sudo hire   — 😏"
        ].join("\n"),

        about: () => [
            "<span class='text-neon'>// About Me</span>",
            "مهندس برمجيات شغوف ببناء الأنظمة المعقدة",
            "وهندسة الحلول الرقمية من الصفر.",
            "أجمع بين الدراسة الأكاديمية في كلية الذكاء",
            "الاصطناعي بجامعة الأزهر، والخبرة العملية في",
            "بناء منصات الإدارة والتجارة الإلكترونية."
        ].join("\n"),

        skills: () => [
            "<span class='text-neon'>// Technical Stack</span>",
            "Languages   → C++, Java, Python, JavaScript",
            "Web Dev     → Full-Stack (Frontend & Backend)",
            "Networking  → Network Fundamentals",
            "Systems     → Management System Engineering",
            "Databases   → SQL, System Design"
        ].join("\n"),

        projects: () => [
            "<span class='text-neon'>// Key Projects</span>",
            "┌─ EduMaster (إيديو ماستر)",
            "│  Tutoring management system — students,",
            "│  attendance & payments.",
            "├─ عقارات مسير",
            "│  Real estate platform for Musayyir area.",
            "└─ Lab Info System (LIS)",
            "   Medical lab management prototype —",
            "   sample to result pipeline."
        ].join("\n"),

        education: () => [
            "<span class='text-neon'>// Education</span>",
            "🎓 Al-Azhar University — Cairo",
            "   Faculty of Artificial Intelligence",
            "   Year 1 — Class of 2026",
            "   Focus: AI, Algorithms, Systems Engineering"
        ].join("\n"),

        contact: () => [
            "<span class='text-neon'>// Contact</span>",
            "📧 Email  → your.email@example.com",
            "🐙 GitHub → github.com/yourusername",
            "💼 LinkedIn → linkedin.com/in/yourprofile"
        ].join("\n"),

        whoami: () => "Full-Stack Developer & AI Engineering Student @ Al-Azhar University",

        neofetch: () => [
            "<span class='text-neon'>       ▄▄▄▄▄</span>        <span class='text-white/70'>OS:</span> Portfolio v1.0",
            "<span class='text-neon'>     ▄█████████▄</span>    <span class='text-white/70'>Host:</span> Web Browser",
            "<span class='text-neon'>    ████████████</span>    <span class='text-white/70'>Stack:</span> Full-Stack",
            "<span class='text-neon'>    ████████████</span>    <span class='text-white/70'>Lang:</span> C++ / Java / Python / JS",
            "<span class='text-neon'>     ▀█████████▀</span>    <span class='text-white/70'>Uni:</span> Al-Azhar AI Faculty",
            "<span class='text-neon'>       ▀▀▀▀▀</span>        <span class='text-white/70'>Status:</span> Building great things"
        ].join("\n"),

        clear: () => "__CLEAR__",

        "sudo hire": () => [
            "<span class='text-neon'>✓ Request received!</span>",
            "Sending hiring contract... 📝",
            "Just kidding — but I'd love to hear from you!",
            "Run 'contact' to reach out."
        ].join("\n")
    };

    if (terminalInput) {
        terminalInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                const val = terminalInput.value.trim().toLowerCase();
                if (!val) return;

                // Echo command
                const cmdLine = document.createElement("div");
                cmdLine.classList.add("cmd-line");
                cmdLine.innerHTML = `<span class="prompt-text">visitor@portfolio:~$</span> ${val}`;
                terminalOutput.appendChild(cmdLine);

                // Execute
                const handler = commands[val];
                if (handler) {
                    const result = handler();
                    if (result === "__CLEAR__") {
                        terminalOutput.innerHTML = "";
                    } else {
                        const resp = document.createElement("div");
                        resp.classList.add("cmd-response");
                        resp.innerHTML = result.replace(/\n/g, "<br>");
                        terminalOutput.appendChild(resp);
                    }
                } else {
                    const err = document.createElement("div");
                    err.classList.add("cmd-response");
                    err.innerHTML = `<span style="color:#ff4444">Command not found: ${val}</span><br>Type 'help' to see available commands.`;
                    terminalOutput.appendChild(err);
                }

                terminalInput.value = "";
                terminalBody.scrollTop = terminalBody.scrollHeight;
            }
        });

        // Focus terminal on click
        terminalBody.addEventListener("click", () => terminalInput.focus());
    }

    // ─── Contact Form ───
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector("button");
            btn.textContent = "✓ message_sent()";
            btn.style.background = "var(--purple)";
            setTimeout(() => {
                btn.textContent = "send_message()";
                btn.style.background = "";
                contactForm.reset();
            }, 3000);
        });
    }

    // ─── i18n Language System ───
    const translations = {
        en: {
            nav_about: "about()", nav_skills: "skills()", nav_projects: "projects()",
            nav_terminal: "terminal()", nav_contact: "contact()",
            hero_subtitle: "Developer & AI Student",
            hero_btn_projects: "view_projects()", hero_btn_terminal: "open_terminal()",
            stat_projects: "PROJECTS", stat_languages: "LANGUAGES", stat_studying: "STUDYING",
            about_title: 'About <span class="gradient-text">Me</span>',
            code_role: '"Full-Stack Developer"', code_university: '"Al-Azhar — AI Faculty"',
            code_year: '"1st Year — Class of 2026"', code_focus: '"AI, Algorithms, Systems"',
            code_passion: '"Building from scratch"',
            about_p1: "A passionate software engineer who builds complex systems and engineers digital solutions from scratch. Combining academic study at Al-Azhar University's AI Faculty with hands-on experience building management and e-commerce platforms.",
            about_p2: "My goal is to turn challenging ideas into reality with clean code and seamless user experiences.",
            about_card_azhar: "Al-Azhar", about_card_faculty: "AI FACULTY", about_card_dev: "DEVELOPER",
            skills_title: 'Tech <span class="gradient-text">Stack</span>',
            skill_lang: "Programming Languages", skill_web: "Web Development",
            skill_net: "Networking", skill_sys: "Systems Engineering",
            skill_ai: "AI & Algorithms", skill_ai_badge: "CURRENTLY STUDYING",
            projects_title: 'Key <span class="gradient-text">Projects</span>',
            proj_featured: "FEATURED",
            proj_edu_name: 'EduMaster <span class="text-white/30 text-base">إيديو ماستر</span>',
            proj_edu_desc: "A comprehensive tutoring management system that handles student data, attendance, and payments efficiently. Includes study group management, financial archives, and smart search.",
            proj_demo: "→ Live Demo", proj_github: "GitHub", proj_view: "→ View",
            proj_aqar_name: "Aqarat Musayyir",
            proj_aqar_desc: "A specialized real estate platform for selling and marketing properties in the Musayyir area. Focused on easy listing and connecting buyers with sellers.",
            proj_lis_name: 'Lab Info System <span class="text-white/30 text-sm">LIS</span>',
            proj_lis_desc: "A medical lab management prototype covering the full data cycle from sample to result.",
            terminal_title: 'Interactive <span class="gradient-text">Terminal</span>',
            terminal_hint: 'Type <span class="text-neon">help</span> to see available commands',
            contact_title: 'Get In <span class="gradient-text">Touch</span>',
            contact_subtitle: "Have a project in mind or want to collaborate? Drop me a message.",
            contact_send: "send_message()",
            footer_text: "Designed & built with passion"
        },
        ar: {
            nav_about: "عنّي()", nav_skills: "المهارات()", nav_projects: "المشاريع()",
            nav_terminal: "الطرفية()", nav_contact: "تواصل()",
            hero_subtitle: "مبرمج Full-Stack و طالب هندسة ذكاء اصطناعي",
            hero_btn_projects: "()عرض_المشاريع", hero_btn_terminal: "()فتح_الطرفية",
            stat_projects: "مشاريع", stat_languages: "لغات", stat_studying: "أدرس حالياً",
            about_title: 'عنّي <span class="gradient-text">أنا</span>',
            code_role: '"مبرمج Full-Stack"', code_university: '"جامعة الأزهر — كلية الذكاء الاصطناعي"',
            code_year: '"السنة الأولى — دفعة 2026"', code_focus: '"ذكاء اصطناعي، خوارزميات، هندسة نظم"',
            code_passion: '"بناء الأنظمة من الصفر"',
            about_p1: "مهندس برمجيات شغوف ببناء الأنظمة المعقدة وهندسة الحلول الرقمية من الصفر. أجمع بين الدراسة الأكاديمية المتخصصة في كلية الذكاء الاصطناعي بجامعة الأزهر، وبين الخبرة العملية في بناء منصات الإدارة والتجارة الإلكترونية.",
            about_p2: "هدفي هو تحويل الأفكار البرمجية الصعبة إلى واقع ملموس يتميز بكفاءة الكود وسلاسة تجربة المستخدم.",
            about_card_azhar: "الأزهر", about_card_faculty: "كلية الذكاء الاصطناعي", about_card_dev: "مُطوّر",
            skills_title: 'المهارات <span class="gradient-text">التقنية</span>',
            skill_lang: "لغات البرمجة", skill_web: "تطوير الويب",
            skill_net: "الشبكات", skill_sys: "هندسة النظم",
            skill_ai: "الذكاء الاصطناعي والخوارزميات", skill_ai_badge: "أدرسه حالياً",
            projects_title: 'أبرز <span class="gradient-text">المشاريع</span>',
            proj_featured: "مميّز",
            proj_edu_name: 'إيديو ماستر <span class="text-white/30 text-base">EduMaster</span>',
            proj_edu_desc: "نظام متكامل لإدارة دروس الخصوصية، يعالج بيانات الطلاب والحضور والمدفوعات بكفاءة عالية. يشمل إدارة المجموعات الدراسية، الأرشيف المالي، ونظام بحث ذكي.",
            proj_demo: "→ عرض مباشر", proj_github: "GitHub", proj_view: "→ عرض",
            proj_aqar_name: "عقارات مسير",
            proj_aqar_desc: "منصة عقارية متخصصة لبيع وتسويق العقارات في منطقة مسير. تركز على سهولة العرض والربط بين البائع والمشتري.",
            proj_lis_name: 'نظام معمل التحاليل <span class="text-white/30 text-sm">LIS</span>',
            proj_lis_desc: "بروتوتيب لنظام إدارة مختبرات طبية يشمل دورة البيانات كاملة من العينة حتى النتيجة.",
            terminal_title: 'الطرفية <span class="gradient-text">التفاعلية</span>',
            terminal_hint: 'اكتب <span class="text-neon">help</span> لعرض الأوامر المتاحة',
            contact_title: 'تواصل <span class="gradient-text">معي</span>',
            contact_subtitle: "عندك مشروع أو فكرة تعاون؟ ابعتلي رسالة.",
            contact_send: "()ارسل_رسالة",
            footer_text: "صُمّم وبُني بشغف"
        }
    };



    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("portfolio_lang", lang);
        const html = document.documentElement;
        html.lang = lang;
        html.dir = lang === "ar" ? "rtl" : "ltr";

        // Update all text elements
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang][key]) el.textContent = translations[lang][key];
        });

        // Update all HTML elements (those needing innerHTML for spans)
        document.querySelectorAll("[data-i18n-html]").forEach(el => {
            const key = el.getAttribute("data-i18n-html");
            if (translations[lang][key]) el.innerHTML = translations[lang][key];
        });

        // Sync toggle buttons
        document.querySelectorAll(".lang-toggle").forEach(btn => {
            const thumb = btn.querySelector(".lang-toggle-thumb");
            if (lang === "ar") {
                btn.classList.add("ar");
                thumb.textContent = "AR";
            } else {
                btn.classList.remove("ar");
                thumb.textContent = "EN";
            }
        });
    }

    // Toggle handler
    function toggleLang() {
        applyLanguage(currentLang === "en" ? "ar" : "en");
    }

    document.getElementById("lang-toggle")?.addEventListener("click", toggleLang);
    document.getElementById("lang-toggle-mobile")?.addEventListener("click", toggleLang);

    // Apply saved language on load
    if (currentLang === "ar") applyLanguage("ar");

    // ─── Smooth Scroll for Anchor Links ───
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener("click", (e) => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute("href"));
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });

})();
