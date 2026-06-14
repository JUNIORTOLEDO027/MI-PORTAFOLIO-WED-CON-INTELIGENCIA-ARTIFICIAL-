// MATRIX RAIN
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = "01アイウエオ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let drops = Array(Math.floor(canvas.width / 16)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 10, 10, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#22c55e';
    ctx.font = '16px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * 16, drops[i] * 16);
        if (drops[i] * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(drawMatrix, 35);

// THEME TOGGLE (AHORA FUNCIONA BIEN)
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    const body = document.body;
    if (body.getAttribute('data-theme') === 'dark') {
        body.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
});

// STACK DATA
const stackData = [
    { title: "Frontend", icon: "💻", items: ["React / Vite", "Tailwind CSS", "JavaScript ES6+"] },
    { title: "Backend & DB", icon: "⚙️", items: ["Node.js", "Python / Django", "SQL Server"] },
    { title: "Ciberseguridad", icon: "🛡️", items: ["Pentesting", "OWASP", "Hardening"] }
];

const stackGrid = document.getElementById('stack-grid');
stackData.forEach(cat => {
    const div = document.createElement('div');
    div.className = 'card bg-slate-900 border border-cyan-500/30 p-8 rounded-3xl';
    div.innerHTML = `
        <h3 class="text-xl font-semibold mb-6 flex items-center gap-3">${cat.icon} ${cat.title}</h3>
        <div class="space-y-4">
            ${cat.items.map(item => `<div class="flex justify-between"><span>${item}</span><span class="text-emerald-400 text-sm">ACTIVE</span></div>`).join('')}
        </div>
    `;
    stackGrid.appendChild(div);
});

// PROYECTOS
const projects = [
    { title: "Portal Web Corporativo", category: "WEB", desc: "Defensas contra SQLi y XSS" },
    { title: "Plataforma Educativa", category: "APP", desc: "Dashboards interactivos" },
    { title: "Cyber Shield Workspace", category: "SEGURIDAD", desc: "Análisis de vulnerabilidades" }
];

const projectsGrid = document.getElementById('projects-grid');
projects.forEach(p => {
    const div = document.createElement('div');
    div.className = 'card bg-slate-900 border border-white/10 rounded-3xl overflow-hidden';
    div.innerHTML = `
        <div class="h-52 bg-gradient-to-br from-cyan-900 to-slate-800 flex items-center justify-center">
            <span class="text-6xl opacity-30">${p.category[0]}</span>
        </div>
        <div class="p-6">
            <span class="text-cyan-400 text-xs">${p.category}</span>
            <h3 class="font-semibold text-xl mt-3">${p.title}</h3>
            <p class="text-slate-400 text-sm mt-2">${p.desc}</p>
        </div>
    `;
    projectsGrid.appendChild(div);
});

// EXPERIENCIA
const experiences = [
    { role: "Especialista en Ciberseguridad Senior", period: "2022 - Presente", desc: "Auditorías de vulnerabilidad y hardening de sistemas." },
    { role: "Programador Web Full Stack", period: "2020 - 2022", desc: "Desarrollo de aplicaciones seguras y escalables." }
];

const expGrid = document.getElementById('experience-grid');
experiences.forEach(exp => {
    const div = document.createElement('div');
    div.className = 'card bg-slate-900 border-l-4 border-cyan-400 pl-8 py-8 rounded-r-3xl';
    div.innerHTML = `
        <div class="flex justify-between">
            <h3 class="text-2xl font-semibold">${exp.role}</h3>
            <span class="text-emerald-400">${exp.period}</span>
        </div>
        <p class="mt-4 text-slate-300">${exp.desc}</p>
    `;
    expGrid.appendChild(div);
});