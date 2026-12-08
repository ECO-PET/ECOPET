// ==================== CATÁLOGO DE PRODUCTOS ECOPET ====================
const PRODUCTS = {
  estandar: {
    id: 'estandar',
    name: 'Escoba ECOPET Estándar',
    price: 42.0,
    wholesalePrice: 36.0,
    cost: 28.0,
    bottles: 22,
    img: 'assets/img/escoba-estandar.png',
    detailImg: 'assets/img/escoba-estandar-detalle.png',
    refImg: 'assets/img/Standar.jpg',
    badge: 'LÍNEA ESTÁNDAR • COSTO $28.00 | MARGEN 50%'
  },
  premium: {
    id: 'premium',
    name: 'Escoba ECOPET Premium',
    price: 64.9,
    wholesalePrice: 58.0,
    cost: 40.0,
    bottles: 30,
    img: 'assets/img/escoba-premium.png',
    detailImg: 'assets/img/escoba-premium-detalle.png',
    refImg: 'assets/img/Premium.jpg',
    badge: 'LÍNEA PREMIUM • ALTA DENSIDAD'
  },
  paquete: {
    id: 'paquete',
    name: 'Paquete Dúo (Estándar + Premium)',
    price: 98.0,
    wholesalePrice: 98.0,
    cost: 68.0,
    bottles: 52,
    img: 'assets/img/escoba-premium.png',
    detailImg: 'assets/img/escoba-estandar.png',
    refImg: 'assets/img/Premium.jpg',
    badge: 'PAQUETE PROMOCIONAL (NORMAL $106.90)'
  },
  mayoreo12: {
    id: 'mayoreo12',
    name: 'Lote Mayorista (12 Escobas Estándar)',
    price: 432.0,
    wholesalePrice: 432.0,
    cost: 336.0,
    bottles: 264,
    img: 'assets/img/Standar.jpg',
    detailImg: 'assets/img/escoba-estandar.png',
    refImg: 'assets/img/Standar.jpg',
    badge: 'MAYOREO LOCAL • $36.00 POR PIEZA'
  }
};

// ==================== INTEGRANTES DEL PROYECTO (8 ALUMNOS CON ANIMACIÓN ÚNICA) ====================
const TEAM_MEMBERS = [
  {
    id: 'raquel',
    name: 'De Jesús Antonio Raquel',
    matricula: '2025340880',
    gender: 'female',
    photo: 'assets/img/Raquel.png',
    role: 'Dirección Contable y Costos',
    area: 'Control presupuestal, costos unitarios y viabilidad financiera',
    fxLabel: 'Aura de Mariposas y Precisión Contable',
    sprites: ['🦋', '🦋', '✨'],
    bio: 'Coordina el registro contable de materiales PET, el seguimiento de márgenes en las líneas Estándar y Premium y la estructura de costos operativos en San Felipe del Progreso.'
  },
  {
    id: 'marely',
    name: 'Montoya Caballero Marely',
    matricula: '2025341029',
    gender: 'female',
    photo: 'assets/img/Marely.png',
    role: 'Estrategia de Marca y Campañas',
    area: 'Identidad visual, redes sociales (@ecopet_sadecv) y fidelización',
    fxLabel: 'Destellos de Marca y Creatividad',
    sprites: ['✦', '✨', '💫'],
    bio: 'Impulsa las campañas de comunicación ecológica, el diseño de mensajes para Facebook e Instagram y el programa de referidos y canje comunitario de botellas PET.'
  },
  {
    id: 'abraham',
    name: 'Mateo Mateo Abraham',
    matricula: '2025340455',
    gender: 'male',
    photo: 'assets/img/Abraham.png',
    role: 'Logística y Cadena de Suministro',
    area: 'Acopio local, rutas de entrega y abastecimiento de PET',
    fxLabel: 'Impulso Logístico y Rutas Activas',
    sprites: ['⚡', '📦', '✨'],
    bio: 'Organiza la recolección de envases PET, el abastecimiento de insumos y la distribución eficiente hacia mercados, comercios y escuelas de la región.'
  },
  {
    id: 'fabritzzio',
    name: 'Primero Gómez Emir Fabrizio',
    matricula: '2025340332',
    gender: 'male',
    photo: 'assets/img/Fabritzzio.png',
    role: 'Operaciones y Control de Calidad',
    area: 'Procesamiento de cerdas PET, ensamble y pruebas de resistencia',
    fxLabel: 'Ingeniería de Cerdas y Precisión',
    sprites: ['⚙️', '⚡', '✦'],
    bio: 'Supervisa la selección del plástico, el acabado de las fibras y la revisión de firmeza para asegurar que cada escoba cumpla con el estándar de durabilidad de ECOPET.'
  },
  {
    id: 'sandra',
    name: 'Quintana González Sandra',
    matricula: '2025340860',
    gender: 'female',
    photo: 'assets/img/Sandra.png',
    role: 'Finanzas, Nómina y Planeación Fiscal',
    area: 'Cálculo de nómina, punto de equilibrio y proyección financiera',
    fxLabel: 'Florecimiento Financiero y Equilibrio',
    sprites: ['🌸', '🌼', '✨'],
    bio: 'Estructura los escenarios de nómina de 8 puestos a 300 días laborables, analiza el equilibrio entre escobas estándar y premium y vela por la salud financiera del proyecto.'
  },
  {
    id: 'monserrath',
    name: 'Ruiz Hernández Monserrath',
    matricula: '2025340578',
    gender: 'female',
    photo: 'assets/img/Monserath.png',
    role: 'Investigación de Mercado y Plaza',
    area: 'Segmentación en San Felipe del Progreso, encuestas y puntos de venta',
    fxLabel: 'Conexión Comunitaria y Rumbo Local',
    sprites: ['🕊️', '🌷', '✨'],
    bio: 'Analiza las preferencias de los consumidores locales, la dinámica de los mercados y tianguis y las estrategias de cercanía con hogares y negocios.'
  },
  {
    id: 'kevin',
    name: 'Ruiz Segundo Kevin Abimael',
    matricula: '2025340285',
    gender: 'male',
    photo: 'assets/img/Kevin.png',
    role: 'Ventas Mayoreo y Alianzas Locales',
    area: 'Convenios con escuelas, jarcerías y comercios aliados',
    fxLabel: 'Expansión Comercial y Alianzas',
    sprites: ['🚀', '⚡', '✦'],
    bio: 'Gestiona las propuestas comerciales por volumen, los paquetes promocionales y los acuerdos con establecimientos para ampliar la presencia de ECOPET.'
  },
  {
    id: 'daniela',
    name: 'Sánchez López Daniela',
    matricula: '2025340488',
    gender: 'female',
    photo: 'assets/img/Daniela.png',
    role: 'Sustentabilidad, Empaque y Cultura PET',
    area: 'Empaque en cartón reciclado, etiqueta informativa y educación ambiental',
    fxLabel: 'Brisa Verde y Cultura de Reciclaje',
    sprites: ['🍃', '🌿', '🦋'],
    bio: 'Promueve el uso responsable de materiales reciclados en empaques y etiquetas, reforzando el mensaje "Reciclamos hoy, un mejor mañana" en la comunidad.'
  }
];

// ==================== CONTENIDO DE MODALES INFORMATIVOS ====================
const MODAL_CONTENT = {
  identidadModal: {
    title: 'Identidad Corporativa — ECOPET S.A. de C.V.',
    html: `
      <h4>Slogan Oficial: "Reciclamos hoy, un mejor mañana"</h4>
      <p><strong>Misión:</strong> Recolectar, aprovechar y transformar botellas de plástico PET en escobas recicladas de calidad, resistentes y duraderas, ofreciendo productos a precios accesibles para hogares y negocios de San Felipe del Progreso.</p>
      <p><strong>Visión:</strong> Ser una empresa reconocida en San Felipe del Progreso y municipios cercanos por la elaboración y comercialización de escobas recicladas, destacándonos por calidad, resistencia, precio y emprendimiento sustentable.</p>
      <p><strong>Valores:</strong> Responsabilidad ambiental, compromiso, innovación, honestidad, calidad, creatividad y trabajo en equipo.</p>
    `
  },
  modalPet: {
    title: 'Aprovechamiento de Plástico PET (Economía Circular)',
    html: `
      <h4>De residuo contaminante a herramienta de limpieza</h4>
      <p>Cada escoba ECOPET reutiliza entre <strong>20 y 30 botellas de plástico PET</strong> recolectadas en San Felipe del Progreso.</p>
      <table class="modal-table">
        <tr><th>Etapa</th><th>Descripción Técnica</th></tr>
        <tr><td>1. Acopio</td><td>Recolección en rutas locales y programa "Recicla y Ahorra" (20 botellas = 15% OFF).</td></tr>
        <tr><td>2. Procesamiento</td><td>Corte en tiras uniformes y endurecimiento térmico para cerdas firmes.</td></tr>
        <tr><td>3. Impacto</td><td>Reducción directa de residuos plásticos en calles, mercados y comunidades.</td></tr>
      </table>
    `
  },
  modalResistencia: {
    title: 'Pruebas de Resistencia y Estudio de Mercado',
    html: `
      <h4>Resultados de Investigación de Mercado (97 encuestados)</h4>
      <p>• <strong>62% (60 personas):</strong> Señalaron que la durabilidad y resistencia de las cerdas es el atributo más importante al elegir una escoba.</p>
      <p>• <strong>66% (64 personas):</strong> Manifestaron intención favorable de compra hacia una escoba hecha con PET reciclado.</p>
      <p>• <strong>53% (51 personas):</strong> Eligieron <strong>ECOPET</strong> como el mejor nombre comercial.</p>
      <p>La línea <strong>Premium</strong> incorpora mayor densidad de cerdas seleccionadas, cabezal ancho y mango reforzado para exteriores, patios y banquetas.</p>
    `
  },
  modalEmpaque: {
    title: 'Empaque Ecológico y Etiqueta Informativa',
    html: `
      <h4>Diseño Sustentable sin Plásticos Innecesarios</h4>
      <p>• <strong>Empaque:</strong> Cartón reciclado con cinta de papel para sujetar y proteger el cabezal durante el traslado.</p>
      <p>• <strong>Etiqueta de cartón reutilizado:</strong> Colocada en el mango con logotipo ECOPET, materiales utilizados, instrucciones de cuidado, redes sociales y mensaje ambiental.</p>
    `
  },
  modalEtiqueta: {
    title: 'Ficha Oficial de Etiqueta ECOPET',
    html: `
      <table class="modal-table">
        <tr><th>Elemento</th><th>Detalle en Etiqueta</th></tr>
        <tr><td>Empresa y Marca</td><td>ECOPET S.A. de C.V. — "Reciclamos hoy, un mejor mañana"</td></tr>
        <tr><td>Producto</td><td>Escobas Recicladas (Línea Estándar y Línea Premium)</td></tr>
        <tr><td>Materiales</td><td>Botellas PET seleccionadas, cerdas termofijadas, base resistente y cartón reciclado.</td></tr>
        <tr><td>Cuidados</td><td>Guardar en lugar seco tras su uso para prolongar la vida útil (+12 meses).</td></tr>
        <tr><td>Contacto</td><td>Instagram: @ecopet_sadecv • WhatsApp: 712 255 0046 • San Felipe del Progreso</td></tr>
      </table>
    `
  },
  modalPlaza: {
    title: 'Estrategia de Plaza — San Felipe del Progreso, Edo. de México',
    html: `
      <h4>Segmentación de Mercado Local (144,924 habitantes)</h4>
      <table class="modal-table">
        <tr><th>Tipo de Mercado</th><th>Alcance</th><th>Tamaño Estimado</th></tr>
        <tr><td>Mercado Potencial</td><td>Todo el municipio (hogares, escuelas y comercios)</td><td>34,260 clientes</td></tr>
        <tr><td>Mercado Meta</td><td>6 localidades principales + 240 escuelas + 1,249 comercios</td><td>9,580 clientes</td></tr>
        <tr><td>Mercado Cautivo (Meta Año 1)</td><td>10 escuelas y 20 tiendas/jarcerías con carta compromiso</td><td>30 clientes fijos</td></tr>
      </table>
      <p><strong>Puntos clave:</strong> Mercados Vicente Guerrero y La Palma, Tianguis Dominical, localidades de San Nicolás Guadalupe, San Miguel La Labor, San Pedro el Alto y Calvario del Carmen.</p>
    `
  },
  modalMayoreo: {
    title: 'Cotizador Rápido para Escuelas, Tiendas y Jarcerías',
    html: `
      <p>Solicita tu lote con precio preferencial de <strong>$36.00 MXN por escoba estándar</strong> (desde 12 piezas) + exhibidor promocional ECOPET.</p>
      <input class="modal-input" id="b2bName" placeholder="Nombre de la escuela, tienda o responsable" />
      <input class="modal-input" id="b2bQty" type="number" min="12" value="24" placeholder="Cantidad de escobas (mínimo 12)" />
      <button class="btn btn-primary" onclick="sendB2BQuote()">Generar Cotización por WhatsApp</button>
    `
  },
  modalReferidos: {
    title: 'Programa "Recomienda ECOPET"',
    html: `
      <h4>Gana descuentos recomendando limpieza ecológica</h4>
      <p>Comparte tu código de cliente ECOPET con familiares, vecinos o comercios. Cuando realicen su primera compra, <strong>ambos reciben 10% de descuento</strong> en su siguiente pedido.</p>
      <div style="padding:12px;border-radius:12px;background:rgba(163,230,53,0.14);border:1px solid #a3e635;color:#a3e635;font-weight:800;text-align:center;">
        CÓDIGO ACTIVO: ECOPET-SANFELIPE
      </div>
    `
  }
};

// ==================== ETAPAS DEL CICLO DE VIDA ====================
const LIFECYCLE_DATA = {
  intro: {
    title: '1. Etapa de Introducción (Lanzamiento)',
    desc: 'Presentación de marca en San Felipe del Progreso mediante Facebook, Instagram (@ecopet_sadecv) y demostraciones físicas en hogares y negocios.',
    actions: ['Precio de introducción: $35.00 MXN en escoba estándar (primeros 2 meses).', 'Muestras físicas y videos de resistencia de cerdas PET.', 'Meta inicial: 30 clientes institucionales y comerciales con carta compromiso.']
  },
  crecimiento: {
    title: '2. Etapa de Crecimiento (Expansión Local)',
    desc: 'Incremento de demanda y ampliación de rutas hacia mercados Vicente Guerrero, La Palma y localidades vecinas.',
    actions: ['Promoción "Llévate más y paga menos" (20% OFF en 3+ piezas).', 'Programa "Recomienda ECOPET" y canje de botellas PET.', 'Alianzas con jarcerías, ferreterías y tiendas de abarrotes.']
  },
  madurez: {
    title: '3. Etapa de Madurez (Consolidación)',
    desc: 'Posicionamiento sólido frente a competidores tradicionales destacando durabilidad superior y responsabilidad ecológica.',
    actions: ['Optimización de costos unitarios y estandarización de línea Premium ($64.90).', 'Campañas estacionales (limpieza de primavera, regreso a clases y fin de año).', 'Fidelización mediante entregas programadas a escuelas.']
  },
  declive: {
    title: '4. Etapa de Prevención de Declive (Innovación)',
    desc: 'Renovación continua del catálogo y diseño para evitar saturación o sustitución por marcas foráneas.',
    actions: ['Nuevos modelos especializados: cepillos para patio, interior y recogedores PET.', 'Mejora ergonómica en mangos y nuevos colores de cerdas.', 'Encuestas periódicas de satisfacción postventa.']
  }
};

// ==================== ESTADO DE APLICACIÓN ====================
let state = {
  cart: JSON.parse(localStorage.getItem('ecopet_cart') || '[]'),
  petDiscount: false,
  user: JSON.parse(localStorage.getItem('ecopet_user') || 'null'),
  heroModel: 'premium'
};

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', () => {
  initHeroShowcase();
  renderTeamGrid();
  initModals();
  initCart();
  initTabsAndLifecycle();
  initFinanceCalculator();
  initSearchAndUser();
  renderCart();
  updateUserIndicator();
});

// ==================== HERO INTERACTIVO ====================
function initHeroShowcase() {
  const img = document.getElementById('heroProductImg');
  const badge = document.getElementById('heroModelBadge');
  const name = document.getElementById('heroProductName');
  const price = document.getElementById('heroProductPrice');
  const quickAdd = document.getElementById('heroQuickAddBtn');
  const inspectBtn = document.getElementById('heroInspectBtn');
  const petPromoBtn = document.getElementById('heroPetPromoBtn');

  document.querySelectorAll('[data-hero-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-hero-view]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.dataset.heroView;

      if (view === 'premium') {
        state.heroModel = 'premium';
        img.src = PRODUCTS.premium.img;
        badge.textContent = PRODUCTS.premium.badge;
        name.textContent = PRODUCTS.premium.name;
        price.innerHTML = `$64.90 MXN <span>(Costo unit. $40.00)</span>`;
      } else if (view === 'estandar') {
        state.heroModel = 'estandar';
        img.src = PRODUCTS.estandar.img;
        badge.textContent = PRODUCTS.estandar.badge;
        name.textContent = PRODUCTS.estandar.name;
        price.innerHTML = `$42.00 MXN <span>(Intro $35.00 | Mayoreo $36.00)</span>`;
      } else {
        img.src = state.heroModel === 'premium' ? PRODUCTS.premium.detailImg : PRODUCTS.estandar.detailImg;
        badge.textContent = 'MACRO CERDAS • PLÁSTICO PET TERMOPROCESADO';
        name.textContent = `Detalle Cerdas (${state.heroModel === 'premium' ? 'Premium' : 'Estándar'})`;
      }
    });
  });

  quickAdd.addEventListener('click', () => {
    addToCart(state.heroModel, 1);
  });

  inspectBtn.addEventListener('click', () => {
    openProductInspection(state.heroModel);
  });

  petPromoBtn.addEventListener('click', () => {
    const toggle = document.getElementById('petExchangeToggle');
    toggle.checked = true;
    state.petDiscount = true;
    renderCart();
    showToast('♻️ Descuento del 15% por canje de 20 botellas PET activado.');
  });

  document.querySelectorAll('[data-inspect]').forEach(el => {
    el.addEventListener('click', () => {
      const type = el.dataset.inspect;
      if (type === 'comparativa') {
        openCustomModal('Comparativa Estándar vs. Premium', `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div style="text-align:center;background:rgba(255,255,255,0.06);padding:12px;border-radius:14px;">
              <img src="assets/img/escoba-estandar.png" style="max-height:170px;object-fit:contain;" />
              <h4>Estándar ($42.00)</h4>
              <p>Costo: $28.00 • Uso diario hogar</p>
            </div>
            <div style="text-align:center;background:rgba(255,255,255,0.06);padding:12px;border-radius:14px;">
              <img src="assets/img/escoba-premium.png" style="max-height:170px;object-fit:contain;" />
              <h4>Premium ($64.90)</h4>
              <p>Costo: $40.00 • Alta densidad</p>
            </div>
          </div>
        `);
        return;
      }
      openProductInspection(type);
    });
  });
}

function openProductInspection(type) {
  const prod = PRODUCTS[type];
  openCustomModal(`Ficha y Cerdas: ${prod.name}`, `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center;">
      <div style="text-align:center;background:rgba(255,255,255,0.06);padding:14px;border-radius:14px;">
        <img src="${prod.img}" alt="${prod.name}" style="max-height:190px;object-fit:contain;" />
        <p style="font-size:0.78rem;margin-top:6px;">Modelo completo</p>
      </div>
      <div style="text-align:center;background:rgba(255,255,255,0.06);padding:14px;border-radius:14px;">
        <img src="${prod.detailImg}" alt="Detalle de cerdas" style="max-height:190px;object-fit:contain;" />
        <p style="font-size:0.78rem;margin-top:6px;">Cerdas PET reciclado</p>
      </div>
    </div>
    <p><strong>Precio al público:</strong> $${prod.price.toFixed(2)} MXN • <strong>Costo unitario:</strong> $${prod.cost.toFixed(2)} MXN • <strong>Impacto:</strong> ~${prod.bottles} botellas PET.</p>
    <button class="btn btn-primary" onclick="addToCart('${prod.id}', 1); closeModal();">Agregar ${prod.name} al Carrito</button>
  `);
}

// ==================== EQUIPO INTEGRANTE CON BRILLO Y ELEMENTOS ANIMADOS ====================
function renderTeamGrid() {
  const grid = document.getElementById('teamGrid');
  if (!grid) return;

  grid.innerHTML = TEAM_MEMBERS.map(m => {
    const themeClass = m.gender === 'female' ? 'member-theme-female' : 'member-theme-male';
    const [s1, s2, s3] = m.sprites;

    return `
      <article class="member-card ${themeClass}" onclick="openMemberModal('${m.id}')" title="Ver presentación de ${m.name}">
        <div class="member-fx-layer" aria-hidden="true">
          <span class="fx-sprite fx-1">${s1}</span>
          <span class="fx-sprite fx-2">${s2}</span>
          <span class="fx-sprite fx-3">${s3}</span>
        </div>
        <div class="member-content">
          <div class="member-photo-frame">
            <img src="${m.photo}" alt="${m.name}" />
          </div>
          <h3 class="member-name">${m.name}</h3>
          <span class="member-role-pill">${m.role}</span>
          <span class="member-id">Matrícula: ${m.matricula}</span>
          <span class="member-cta">Ver presentación →</span>
        </div>
      </article>
    `;
  }).join('');
}

function openMemberModal(memberId) {
  const m = TEAM_MEMBERS.find(item => item.id === memberId);
  if (!m) return;
  const themeClass = m.gender === 'female' ? 'member-theme-female' : 'member-theme-male';
  const [s1, s2, s3] = m.sprites;

  openCustomModal(`Presentación — ${m.name}`, `
    <div class="member-profile-banner ${themeClass}">
      <div class="member-fx-layer" aria-hidden="true">
        <span class="fx-sprite fx-1">${s1}</span>
        <span class="fx-sprite fx-2">${s2}</span>
        <span class="fx-sprite fx-3">${s3}</span>
      </div>
      <img src="${m.photo}" alt="${m.name}" />
      <div>
        <h4 style="color:#0b1914;font-size:1.15rem;margin-bottom:4px;">${m.name}</h4>
        <p style="color:#152b22;font-weight:700;font-size:0.84rem;">${m.role}</p>
        <p style="color:#1f3a30;font-size:0.8rem;margin-top:2px;">Matrícula: <strong>${m.matricula}</strong> • TESSFP 303</p>
      </div>
    </div>
    <div class="modal-fx-badge">${s1} ${m.fxLabel} ${s2}</div>
    <p><strong>Área clave en ECOPET:</strong> ${m.area}</p>
    <p>${m.bio}</p>
    <div style="padding:12px;border-radius:12px;background:rgba(163,230,53,0.12);border:1px solid rgba(163,230,53,0.35);color:var(--lime);font-size:0.84rem;">
      ${s3} "Reciclamos hoy, un mejor mañana" — Compromiso de calidad y sustentabilidad en San Felipe del Progreso.
    </div>
  `);
}

// ==================== CARRITO DE COMPRAS ====================
function initCart() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  const petToggle = document.getElementById('petExchangeToggle');

  document.getElementById('openCartBtn').addEventListener('click', () => {
    drawer.classList.add('open');
    backdrop.hidden = false;
  });

  const closeDrawer = () => {
    drawer.classList.remove('open');
    backdrop.hidden = true;
  };

  document.getElementById('closeCartBtn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  petToggle.addEventListener('change', e => {
    state.petDiscount = e.target.checked;
    renderCart();
    showToast(state.petDiscount ? '♻️ Canje de 20 botellas PET activado (-15%)' : 'Canje PET desactivado');
  });

  document.getElementById('checkoutBtn').addEventListener('click', finalizeOrder);
  document.getElementById('directWhatsappBtn').addEventListener('click', () => {
    window.open('https://wa.me/527122550046?text=' + encodeURIComponent('Hola ECOPET S.A. de C.V., me interesa información y precios de sus escobas de PET reciclado.'), '_blank');
  });
}

function addToCart(productId, qty = 1) {
  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }
  saveCart();
  renderCart();
  showToast(`✅ Agregado: ${PRODUCTS[productId].name} (x${qty})`);
}

function updateQty(productId, delta) {
  const idx = state.cart.findIndex(item => item.id === productId);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem('ecopet_cart', JSON.stringify(state.cart));
}

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  const countEl = document.getElementById('cartCount');
  const subtotalEl = document.getElementById('cartSubtotal');
  const discountEl = document.getElementById('cartDiscount');
  const totalEl = document.getElementById('cartTotal');
  const impactEl = document.getElementById('cartEcoImpact');
  const statusEl = document.getElementById('cartPromoStatus');

  let totalPieces = 0;
  let subtotal = 0;
  let bottles = 0;

  if (state.cart.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:var(--text-muted);margin-top:30px;">Tu carrito está vacío. Explora nuestras escobas ecológicas.</p>`;
  } else {
    container.innerHTML = state.cart.map(item => {
      const p = PRODUCTS[item.id];
      const piecesMultiplier = item.id === 'mayoreo12' ? 12 : item.id === 'paquete' ? 2 : 1;
      const unitPrice = (item.id === 'estandar' && item.qty >= 12) ? p.wholesalePrice : p.price;
      const lineTotal = unitPrice * item.qty;

      totalPieces += item.qty * piecesMultiplier;
      subtotal += lineTotal;
      bottles += p.bottles * item.qty;

      return `
        <div class="cart-item-card">
          <img src="${p.img}" alt="${p.name}" />
          <div class="cart-item-info">
            <h4>${p.name}</h4>
            <span>$${unitPrice.toFixed(2)} c/u ${item.id === 'estandar' && item.qty >= 12 ? '(Mayoreo)' : ''}</span>
          </div>
          <div class="qty-box">
            <button onclick="updateQty('${item.id}', -1)">-</button>
            <strong>${item.qty}</strong>
            <button onclick="updateQty('${item.id}', 1)">+</button>
          </div>
        </div>
      `;
    }).join('');
  }

  let discount = 0;
  let promoNotes = [];

  if (totalPieces >= 3 && totalPieces < 12) {
    discount += subtotal * 0.20;
    promoNotes.push('20% OFF "Llévate más y paga menos"');
  }
  if (state.petDiscount && subtotal > 0) {
    discount += (subtotal - discount) * 0.15;
    promoNotes.push('15% OFF Canje 20 botellas PET');
  }

  const finalTotal = Math.max(0, subtotal - discount);

  countEl.textContent = totalPieces;
  subtotalEl.textContent = `$${subtotal.toFixed(2)} MXN`;
  discountEl.textContent = `-$${discount.toFixed(2)} MXN`;
  totalEl.textContent = `$${finalTotal.toFixed(2)} MXN`;
  impactEl.textContent = `🌱 Impacto ecológico: ~${bottles} botellas PET reutilizadas`;
  statusEl.textContent = promoNotes.length
    ? `🎉 Promoción activa: ${promoNotes.join(' + ')}`
    : 'Tip: Lleva 3+ escobas para 20% OFF o 12 estándar a $36.00 c/u.';
}

function applyQuickPromo(type) {
  if (type === 'pet') {
    const toggle = document.getElementById('petExchangeToggle');
    toggle.checked = true;
    state.petDiscount = true;
    renderCart();
    showToast('♻️ Descuento del 15% por 20 botellas PET aplicado al carrito.');
  }
}

function finalizeOrder() {
  if (state.cart.length === 0) {
    showToast('⚠️ Agrega al menos una escoba antes de finalizar.');
    return;
  }
  const lines = state.cart.map(i => `• ${PRODUCTS[i.id].name} x${i.qty}`);
  const totalText = document.getElementById('cartTotal').textContent;
  const clientName = state.user ? state.user.name : 'Cliente Web';

  openCustomModal('🧾 Resumen de Pedido — ECOPET S.A. de C.V.', `
    <p><strong>Cliente:</strong> ${clientName}</p>
    <p><strong>Detalle del pedido:</strong><br/>${lines.join('<br/>')}</p>
    <p><strong>Total Final:</strong> <span style="color:var(--lime);font-size:1.15rem;font-weight:800;">${totalText}</span></p>
    <p><strong>Punto de entrega / contacto:</strong> Calle Benito Juárez, San Felipe del Progreso, Edo. de México (Tel. 712 255 0046).</p>
    <a class="btn btn-primary" target="_blank" rel="noopener noreferrer"
       href="https://wa.me/527122550046?text=${encodeURIComponent(`Hola ECOPET, soy ${clientName}. Quiero confirmar mi pedido:\n${lines.join('\n')}\nTotal: ${totalText}`)}">
       Enviar Pedido por WhatsApp Oficial ↗
    </a>
  `);
}

function sendB2BQuote() {
  const name = document.getElementById('b2bName').value || 'Institución / Comercio';
  const qty = Math.max(12, parseInt(document.getElementById('b2bQty').value || '12', 10));
  const total = (qty * 36).toFixed(2);
  window.open(
    'https://wa.me/527122550046?text=' +
      encodeURIComponent(`Hola ECOPET, solicito cotización mayorista para ${name}: ${qty} escobas estándar a $36.00 c/u (Total estimado: $${total} MXN).`),
    '_blank'
  );
}

// ==================== PESTAÑAS 4P Y CICLO DE VIDA ====================
function initTabsAndLifecycle() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  const renderLC = key => {
    const data = LIFECYCLE_DATA[key];
    document.getElementById('lifecycleDetail').innerHTML = `
      <h4 style="color:var(--lime);font-family:'Outfit',sans-serif;margin-bottom:8px;">${data.title}</h4>
      <p style="color:var(--text-muted);margin-bottom:12px;">${data.desc}</p>
      <ul style="padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:0.86rem;">
        ${data.actions.map(a => `<li>${a}</li>`).join('')}
      </ul>
    `;
  };

  renderLC('intro');
  document.querySelectorAll('.lc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lc-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderLC(btn.dataset.lc);
    });
  });
}

// ==================== CALCULADORA CONTABLE Y NÓMINA ====================
function initFinanceCalculator() {
  const priceSel = document.getElementById('calcPriceSelect');
  const paySel = document.getElementById('calcPayrollSelect');
  const grid = document.getElementById('calcResultsGrid');

  const updateCalc = () => {
    const price = parseFloat(priceSel.value);
    const annualPayroll = parseFloat(paySel.value);
    const annualBrooms = Math.ceil(annualPayroll / price);
    const dailyBrooms = Math.ceil(annualBrooms / 300);
    const dailyBottles = dailyBrooms * 25;

    grid.innerHTML = `
      <div class="calc-kpi">
        <span>Escobas al año</span>
        <strong>${annualBrooms.toLocaleString('es-MX')} pzas</strong>
      </div>
      <div class="calc-kpi">
        <span>Meta diaria (300 días)</span>
        <strong>${dailyBrooms} escobas/día</strong>
      </div>
      <div class="calc-kpi">
        <span>Botellas PET diarias</span>
        <strong>${dailyBottles.toLocaleString('es-MX')} botellas</strong>
      </div>
    `;
  };

  priceSel.addEventListener('change', updateCalc);
  paySel.addEventListener('change', updateCalc);
  updateCalc();
}

// ==================== BUSCADOR Y CUENTA DE USUARIO ====================
function initSearchAndUser() {
  document.getElementById('openSearchBtn').addEventListener('click', () => {
    openCustomModal('🔍 Buscar en ECOPET', `
      <input class="modal-input" id="liveSearchInput" placeholder="Escribe: premium, equipo, sandra, mayoreo, 4P, nómina..." autofocus />
      <div id="searchResultsBox"></div>
    `);

    const input = document.getElementById('liveSearchInput');
    const box = document.getElementById('searchResultsBox');
    const items = [
      { title: 'Escoba ECOPET Estándar ($42.00)', link: '#tienda' },
      { title: 'Escoba ECOPET Premium ($64.90)', link: '#tienda' },
      { title: 'Lote Mayorista 12 Escobas ($36.00 c/u)', link: '#tienda' },
      { title: 'Equipo Integrante (8 alumnos TESSFP)', link: '#equipo' },
      { title: 'Proceso de Reciclaje PET en 5 Pasos', link: '#proceso' },
      { title: 'Estrategia 4P y Simulador Contable de Nómina', link: '#estrategia' },
      { title: 'Instagram Oficial @ecopet_sadecv', link: '#anexos' }
    ];

    const renderList = q => {
      const filtered = items.filter(i => i.title.toLowerCase().includes(q.toLowerCase()));
      box.innerHTML = filtered
        .map(i => `<a href="${i.link}" onclick="closeModal()" style="display:block;padding:10px;border-radius:10px;background:rgba(255,255,255,0.06);color:#fff;text-decoration:none;margin-top:8px;">→ ${i.title}</a>`)
        .join('') || '<p>Sin coincidencias.</p>';
    };

    renderList('');
    input.addEventListener('input', e => renderList(e.target.value));
  });

  document.getElementById('openUserBtn').addEventListener('click', () => {
    if (state.user) {
      openCustomModal('👤 Perfil Ecológico ECOPET', `
        <p><strong>Bienvenido(a):</strong> ${state.user.name}</p>
        <p><strong>Tipo de cuenta:</strong> ${state.user.role}</p>
        <p><strong>Código de referido:</strong> <span style="color:var(--lime);font-weight:700;">ECOPET-${state.user.name.slice(0, 4).toUpperCase()}26</span></p>
        <button class="btn btn-glass" onclick="logoutUser()">Cerrar sesión</button>
      `);
    } else {
      openCustomModal('👤 Acceso Clientes y Distribuidores', `
        <p>Registra tus datos para guardar tus pedidos y generar tu código de referido.</p>
        <input class="modal-input" id="userNameInput" placeholder="Tu nombre o nombre de tu negocio" />
        <select class="modal-input" id="userRoleInput">
          <option value="Hogar / Consumidor">Hogar / Consumidor</option>
          <option value="Tienda / Jarcería (Mayoreo)">Tienda / Jarcería (Mayoreo)</option>
          <option value="Escuela / Institución">Escuela / Institución</option>
        </select>
        <button class="btn btn-primary" onclick="saveUserAccount()">Guardar Cuenta</button>
      `);
    }
  });

  const navLinks = document.getElementById('navLinks');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  mobileBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function saveUserAccount() {
  const name = document.getElementById('userNameInput').value.trim();
  const role = document.getElementById('userRoleInput').value;
  if (!name) {
    showToast('⚠️ Escribe tu nombre para continuar.');
    return;
  }
  state.user = { name, role };
  localStorage.setItem('ecopet_user', JSON.stringify(state.user));
  updateUserIndicator();
  closeModal();
  showToast(`👋 ¡Hola, ${name}! Tu cuenta ECOPET está activa.`);
}

function logoutUser() {
  state.user = null;
  localStorage.removeItem('ecopet_user');
  updateUserIndicator();
  closeModal();
  showToast('Sesión cerrada.');
}

function updateUserIndicator() {
  const dot = document.getElementById('userStatusDot');
  dot.hidden = !state.user;
}

// ==================== MODALES Y NOTIFICACIONES ====================
function initModals() {
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const key = trigger.dataset.modal;
      const data = MODAL_CONTENT[key];
      if (data) openCustomModal(data.title, data.html);
    });
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('universalModalBackdrop').addEventListener('click', e => {
    if (e.target.id === 'universalModalBackdrop') closeModal();
  });
}

function openCustomModal(title, html) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('universalModalBackdrop').hidden = false;
}

function closeModal() {
  document.getElementById('universalModalBackdrop').hidden = true;
}

function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}