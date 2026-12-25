/* ================================
   1. Fundo animado de partículas
   ================================ */
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let width, height, particles;
const mouse = { x: null, y: null };

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  const count = Math.min(70, Math.floor((width * height) / 18000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 1.8 + 0.8,
  }));
}

function animateParticles() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(243, 186, 47, 0.55)";
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(243, 186, 47, ${(1 - dist / 130) * 0.16})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    if (mouse.x !== null) {
      const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (md < 160) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(255, 223, 126, ${(1 - md / 160) * 0.25})`;
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  const glow = document.getElementById("cursorGlow");
  if (glow) {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }
});

resizeCanvas();
animateParticles();

/* ================================
   2. Barra de progresso e Header
   ================================ */
const progress = document.getElementById("scrollProgress");
const topbar = document.getElementById("topbar");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progress) progress.style.width = `${pct}%`;
  if (topbar) topbar.classList.toggle("scrolled", scrollTop > 30);
});

/* ================================
   3. Efeito Typewriter no Hero
   ================================ */
const words = ["clientes reais.", "mais vendas.", "mais autoridade.", "novos contatos."];
const twEl = document.getElementById("typewriter");
let wIdx = 0, cIdx = 0, deleting = false;

function typeLoop() {
  if (!twEl) return;
  const current = words[wIdx];
  twEl.textContent = deleting ? current.slice(0, cIdx--) : current.slice(0, cIdx++);

  let speed = deleting ? 55 : 95;
  if (!deleting && cIdx > current.length) {
    deleting = true;
    speed = 1600;
  } else if (deleting && cIdx < 0) {
    deleting = false;
    wIdx = (wIdx + 1) % words.length;
    cIdx = 0;
    speed = 320;
  }
  setTimeout(typeLoop, speed);
}
typeLoop();

/* ================================
   4. Tilt 3D + Spotlight nos cards
   ================================ */
document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -4;
    const ry = ((x - cx) / cx) * 4;

    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
});

/* ================================
   5. Scroll Reveal e Contadores
   ================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll(".counter").forEach(runCounter);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

function runCounter(el) {
  const target = Number(el.dataset.target || 0);
  const suffix = el.dataset.suffix || "";
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 35));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = `${target}${suffix}`;
      clearInterval(timer);
    } else {
      el.textContent = `${current}${suffix}`;
    }
  }, 24);
}

/* ================================
   6. Vitrine Interativa (Sub-sites)
   ================================ */
const subSitesData = {
  landing: {
    url: "eugeniolopes.dev/servicos-web",
    eyebrow: "Hub Principal • Desenvolvimento Web",
    title: "Sites Sob Medida & Páginas de Venda",
    desc: "Estrutura completa para apresentar serviços, portfólio e gerar contatos qualificados para a sua empresa todos os dias.",
    items: [
      "Hero com proposta clara e impacto visual",
      "Seção de provas, projetos e diferenciais",
      "Botão direto para WhatsApp",
    ],
    badge: "Mais Autoridade",
    note: "Transmita profissionalismo logo no primeiro segundo em que o cliente abrir o seu link.",
  },
  barbearia: {
    url: "eugeniolopes.dev/barbearia-prime",
    eyebrow: "Sub-site • Barbearias & Estética",
    title: "Sub-site Barbearia",
    desc: "Página focada em agendamento rápido, tabela de cortes e localização no bairro com visual premium.",
    items: [
      "Menu de serviços com preços organizados",
      "Galeria de cortes e ambiente",
      "Agendamento direto no WhatsApp",
    ],
    badge: "Agenda Cheia",
    note: "Perfeito para compartilhar no Instagram e receber agendamentos sem burocracia.",
  },
  auto: {
    url: "eugeniolopes.dev/auto-moto",
    eyebrow: "Sub-site • Veículos & Oficinas",
    title: "Sub-site Auto & Moto",
    desc: "Apresentação técnica para lojas de veículos, oficinas e estética automotiva com foco em confiança.",
    items: [
      "Vitrine de serviços ou estoque",
      "Seção de antes e depois otimizada",
      "Orçamento rápido pelo WhatsApp",
    ],
    badge: "Alta Confiança",
    note: "Reduz dúvidas antes do primeiro contato e valoriza o seu serviço.",
  },
  delivery: {
    url: "eugeniolopes.dev/delivery-pizza",
    eyebrow: "Sub-site • Alimentação & Delivery",
    title: "Sub-site Delivery / Pizza",
    desc: "Vitrine leve para combos, promoções do dia e pedido direto sem taxas de aplicativos.",
    items: [
      "Destaques do cardápio em cards modernos",
      "Horário de atendimento visível",
      "Botão imediato para fazer pedido",
    ],
    badge: "Mais Margem",
    note: "Carregamento super rápido no celular para fechar pedidos na hora.",
  },
};

const tabs = document.querySelectorAll(".tab");
const panel = document.getElementById("panelContent");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const data = subSitesData[tab.dataset.tab];
    if (!data || !panel) return;

    tabs.forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
    panel.classList.add("is-switching");

    setTimeout(() => {
      document.getElementById("panel-url").textContent = data.url;
      document.getElementById("panel-eyebrow").textContent = data.eyebrow;
      document.getElementById("panel-title").textContent = data.title;
      document.getElementById("panel-desc").textContent = data.desc;
      document.getElementById("panel-badge").textContent = data.badge;
      document.getElementById("panel-note").textContent = data.note;
      document.getElementById("panel-items").innerHTML = data.items
        .map((item) => `<li>${item}</li>`)
        .join("");
      panel.classList.remove("is-switching");
    }, 200);
  });
});

/* ================================
   7. Gerador de Briefing → WhatsApp
   ================================ */
const form = document.getElementById("briefing-form");
const output = document.getElementById("briefing-output");

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const empresa = document.getElementById("empresa").value.trim();
  const servico = document.getElementById("servico").value;
  const objetivo = document.getElementById("objetivo").value.trim();

  const mensagem = [
    `Olá Eugênio! Meu nome/empresa é ${empresa}.`,
    `Tenho interesse em: ${servico}.`,
    objetivo ? `Objetivo: ${objetivo}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const url = `https://wa.me/5562993669106?text=${encodeURIComponent(mensagem)}`;
  if (output) {
    output.textContent = "Mensagem pronta! Abrindo seu WhatsApp...";
  }
  window.open(url, "_blank", "noopener");
});