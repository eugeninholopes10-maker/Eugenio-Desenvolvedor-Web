// 1. Sub-sites interativos com animação de troca
const subsites = {
  web: {
    url: "eugeniolopes.dev/servicos-web",
    pill: "Hub Principal • Desenvolvimento Web",
    title: "Sites Sob Medida & Funis de Venda",
    desc: "Estrutura completa para apresentar serviços, portfólio e captar leads vindos de anúncios.",
    items: ["Hero com proposta clara", "Seção de provas e diferenciais", "Botão direto para WhatsApp"],
    boxTitle: "Pacote Essencial",
    price: "Foco em ROI",
    boxDesc: "Ideal para validar ofertas com verba enxuta."
  },
  barber: {
    url: "eugeniolopes.dev/sub/barberprime",
    pill: "Sub-site Demo • Estética & Agendamento",
    title: "Barbearia & Serviços com Hora Marcada",
    desc: "Vitrine de cortes, combos e produtos com fluxo rápido de reserva pelo celular.",
    items: ["Tabela de serviços e combos", "Galeria de antes/depois", "Confirmação rápida"],
    boxTitle: "Conversão Local",
    price: "Agendamento Ágil",
    boxDesc: "Reduz atrito entre o anúncio e o cliente."
  },
  auto: {
    url: "eugeniolopes.dev/sub/velocita",
    pill: "Sub-site Demo • Catálogo Automotivo",
    title: "Catálogo de Veículos & Peças",
    desc: "Cards organizados por categoria, especificações técnicas e solicitação de proposta.",
    items: ["Filtros por tipo", "Ficha técnica resumida", "CTA por item"],
    boxTitle: "Vitrine Digital",
    price: "Catálogo Dinâmico",
    boxDesc: "Perfeito para destacar estoque e diferenciais."
  },
  food: {
    url: "eugeniolopes.dev/sub/fit-pizza",
    pill: "Sub-site Demo • Gastronomia & Pedidos",
    title: "Cardápio Digital & Promoções do Dia",
    desc: "Página apetitosa com combos, destaques da casa e pedido direto sem taxas de marketplace.",
    items: ["Destaques em destaque visual", "Combos promocionais", "Acesso mobile instantâneo"],
    boxTitle: "Venda Direta",
    price: "Mais Margem",
    boxDesc: "Ótimo para campanhas de fim de semana."
  }
};

const panel = document.getElementById("subsite-panel");
const urlLabel = document.getElementById("subsite-url");
const buttons = document.querySelectorAll(".tab-btn");

function renderSubsite(key) {
  const data = subsites[key];
  urlLabel.textContent = data.url;
  panel.style.animation = "none";
  panel.offsetHeight; // reflow para reiniciar animação
  panel.style.animation = "";

  panel.innerHTML = `
    <div>
      <span class="pill">${data.pill}</span>
      <h3>${data.title}</h3>
      <p style="color: var(--text-muted);">${data.desc}</p>
      <ul class="feature-list">
        ${data.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <a class="btn btn-gold shimmer-btn" href="#contato">Quero um modelo assim</a>
    </div>
    <div class="preview-box">
      <span style="color: var(--text-muted); font-size: 0.85rem;">${data.boxTitle}</span>
      <div class="price-tag">${data.price}</div>
      <p style="color: var(--text-muted); font-size: 0.92rem;">${data.boxDesc}</p>
    </div>
  `;
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderSubsite(btn.dataset.subsite);
  });
});

renderSubsite("web");

// 2. Barra de progresso de rolagem
const progressBar = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  progressBar.style.width = `${pct}%`;
}, { passive: true });

// 3. Reveal ao rolar + contador animado
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.querySelectorAll("[data-count]").forEach((el) => {
  const target = Number(el.dataset.count);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 35));

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = `${prefix}${current}${suffix}`;
  }, 35);
});

// 4. Tilt 3D + Spotlight dourado nos cards
document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -9;
    const ry = ((x / rect.width) - 0.5) * 9;

    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// 5. Partículas douradas suaves no canvas
const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(55, Math.floor(window.innerWidth / 28));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.1 + 0.6,
    vx: (Math.random() - 0.5) * 0.35,
    vy: -Math.random() * 0.45 - 0.12,
    alpha: Math.random() * 0.55 + 0.15
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y < -10) p.y = canvas.height + 10;
    if (p.x < -10) p.x = canvas.width + 10;
    if (p.x > canvas.width + 10) p.x = -10;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 214, 89, ${p.alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawParticles);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);
drawParticles();

// 6. Briefing para WhatsApp
const WHATSAPP_NUMBER = "5562999999999"; // Troque para seu DDI + DDD + número

document.getElementById("briefing-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const servico = document.getElementById("servico").value;
  const detalhes = document.getElementById("detalhes").value.trim();

  const msg = encodeURIComponent(
    `Olá Eugênio! Vim pelo seu site.\nNome: ${nome}\nInteresse: ${servico}\nDetalhes: ${detalhes || "Quero mais informações."}`
  );

  document.getElementById("status-msg").textContent = "✦ Abrindo WhatsApp com o briefing pronto...";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();