const APP_DATA = {
  avatars: [
    { id: "turquesa", color: "#4fc3b8", label: "Exploradora turquesa" },
    { id: "amarillo", color: "#f6cf4f", label: "Explorador amarillo" },
    { id: "coral", color: "#f39b80", label: "Aventurera coral" },
    { id: "azul", color: "#9dadc3", label: "Viajero azul" },
  ],
  destinations: [
    {
      id: "izamal",
      name: "Izamal",
      nickname: "Ciudad amarilla",
      description: "Historia, cultura y arquitectura colonial",
      available: true,
      imageClass: "photo-izamal",
    },
    {
      id: "valladolid",
      name: "Valladolid",
      nickname: "Ciudad de las aguas",
      description: "Cenotes y cultura maya",
      available: false,
      imageClass: "photo-valladolid",
    },
    {
      id: "mani",
      name: "Maní",
      nickname: "Pueblo de tradición",
      description: "Cochinita pibil y patrimonio",
      available: false,
      imageClass: "photo-mani",
    },
    {
      id: "sisal",
      name: "Sisal",
      nickname: "Puerto mágico",
      description: "Playa, naturaleza y pesca",
      available: false,
      imageClass: "photo-sisal",
    },
  ],
  route: {
    id: "ruta-cultural-izamal",
    title: "Ruta guiada de Izamal",
    subtitle: "3 puntos culturales · ~90 min · 100 pts",
    missionTitle: "Descubre la historia de Izamal",
    missionDescription: "Visita 3 puntos clave y desbloquea una insignia cultural.",
    badge: "Explorador Cultural",
    reward: 100,
  },
  places: [
    {
      id: "convento-san-antonio",
      name: "Convento de San Antonio de Padua",
      shortName: "Convento de San Antonio de Padua",
      location: "Izamal, Yucatán · Centro histórico",
      category: "Patrimonio Colonial · Siglo XVI",
      imageClass: "photo-convento",
      history:
        "El Convento de San Antonio de Padua fue construido en el siglo XVI sobre una plataforma maya. Es uno de los conventos franciscanos más grandes del continente americano. Su imponente fachada amarilla y su atrio son símbolo de Izamal.",
      fact:
        "Su atrio cerrado es considerado uno de los más grandes del mundo y combina historia colonial con la memoria de una antigua ciudad maya.",
      recommendation:
        "Visítalo temprano, lleva agua y observa los detalles de los corredores. Es un punto ideal para comenzar la ruta cultural.",
    },
    {
      id: "kinich-kakmo",
      name: "Pirámide Kinich Kakmó",
      shortName: "Pirámide Kinich Kakmó",
      location: "Izamal, Yucatán · Zona arqueológica",
      category: "Herencia Maya",
      imageClass: "photo-piramide",
      history:
        "Kinich Kakmó fue un templo dedicado al dios solar maya. Desde su estructura se aprecia la relación entre la ciudad actual y su pasado prehispánico.",
      fact:
        "Su nombre se asocia con una guacamaya de fuego que, según la tradición, descendía para recibir ofrendas bajo el sol.",
      recommendation:
        "Sube con calma y usa calzado cómodo. El calor puede ser fuerte durante el mediodía.",
    },
    {
      id: "mercado-local",
      name: "Mercado local",
      shortName: "Mercado local",
      location: "Izamal, Yucatán · Centro",
      category: "Vida cotidiana",
      imageClass: "photo-mercado",
      history:
        "El mercado local reúne sabores, artesanías y conversaciones cotidianas que muestran la vida cultural de Izamal más allá de sus monumentos.",
      fact:
        "Los mercados son puntos clave para reconocer ingredientes, oficios y tradiciones que siguen vivas en la comunidad.",
      recommendation:
        "Pregunta por platillos locales y observa los colores de textiles, frutas y productos artesanales.",
    },
  ],
  experiences: [
    {
      title: "Recorrido cultural con guía local",
      label: "Experiencia destacada",
      description: "Conoce la historia y leyendas de Izamal con un guía certificado y apasionado.",
      action: "Contactar guía",
      imageClass: "photo-guide",
      accent: "teal",
    },
    {
      title: "Taller artesanal",
      label: "Aliado local",
      description: "Explora técnicas y productos elaborados por artesanos locales de Izamal.",
      action: "Guardar",
      imageClass: "photo-artesania",
      accent: "coral",
    },
    {
      title: "Evento cultural",
      label: "Próximo evento",
      description: "Consulta actividades temporales y celebraciones de la agenda cultural.",
      action: "Ver información",
      imageClass: "photo-evento",
      accent: "navy",
    },
  ],
};

const VALID_ROUTES = new Set([
  "welcome",
  "login",
  "create-profile",
  "destinations",
  "home",
  "map",
  "missions",
  "place-detail",
  "experiences",
  "achievement",
  "profile",
]);

const PROFILE_KEY = "rutaMagicaProfile";
const PROGRESS_KEY = "rutaMagicaProgress";

function lockAppViewportHeight() {
  document.documentElement.style.setProperty("--app-height", `${window.innerHeight}px`);
}

function resetDemoOnFreshAccess() {
  localStorage.removeItem(PROFILE_KEY);
  localStorage.removeItem(PROGRESS_KEY);

  if (window.location.hash) {
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }
}

lockAppViewportHeight();
resetDemoOnFreshAccess();

function loadProfile() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY)) || null;
  } catch {
    return null;
  }
}

function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

function loadProgress() {
  try {
    return (
      JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {
        completedPlaces: [],
        points: 0,
        badgeUnlocked: false,
        savedRoutes: 0,
        favorites: 0,
      }
    );
  } catch {
    return {
      completedPlaces: [],
      points: 0,
      badgeUnlocked: false,
      savedRoutes: 0,
      favorites: 0,
    };
  }
}

function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

function currentRoute() {
  const requested = window.location.hash.replace(/^#\/?/, "");
  return VALID_ROUTES.has(requested) ? requested : "welcome";
}

function navigate(route) {
  const safeRoute = VALID_ROUTES.has(route) ? route : "welcome";
  if (currentRoute() === safeRoute) {
    window.dispatchEvent(new Event("routechange"));
    return;
  }
  window.location.hash = `#/${safeRoute}`;
}

function startRouter(render) {
  const handleRoute = () => {
    render(currentRoute());
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  window.addEventListener("hashchange", handleRoute);
  window.addEventListener("routechange", handleRoute);
  handleRoute();
}

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");

const savedProfile = loadProfile();
const savedProgress = loadProgress();
const state = {
  profile: savedProfile || { alias: "Explorador", avatar: APP_DATA.avatars[1].id },
  draftAvatar: savedProfile?.avatar || APP_DATA.avatars[1].id,
  progress: savedProgress,
  activeDetailTab: "history",
  activePlaceId: "convento-san-antonio",
};

let toastTimer;

function escapeHtml(value = "") {
  return String(value).replace(/[&<>'"]/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" };
    return entities[character];
  });
}

function avatarById(id) {
  return APP_DATA.avatars.find((avatar) => avatar.id === id) || APP_DATA.avatars[1];
}

function activePlace() {
  return APP_DATA.places.find((place) => place.id === state.activePlaceId) || APP_DATA.places[0];
}

function completedCount() {
  return state.progress.completedPlaces.length;
}

function progressPercent() {
  return Math.round((completedCount() / APP_DATA.places.length) * 100);
}

function isRouteComplete() {
  return completedCount() >= APP_DATA.places.length;
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function avatarMarkup(avatarId, extraClass = "") {
  const avatar = avatarById(avatarId);
  return `
    <span class="avatar-face ${extraClass}" style="--avatar-color:${avatar.color}" aria-label="${avatar.label}" role="img">
      <span></span>
    </span>
  `;
}

function topbar(backRoute) {
  return `
    <header class="topbar">
      <button class="icon-btn" type="button" data-route="${backRoute}" aria-label="Volver">←</button>
    </header>
  `;
}

function bottomNav(active) {
  const items = [
    { route: "home", label: "Inicio", icon: "⌂" },
    { route: "map", label: "Mapa", icon: "♧" },
    { route: "missions", label: "Misiones", icon: "◎" },
    { route: "achievement", label: "Logros", icon: "♙" },
    { route: "profile", label: "Perfil", icon: "♙" },
  ];

  return `
    <nav class="bottom-nav" aria-label="Navegación principal">
      ${items
        .map(
          (item) => `
            <button
              type="button"
              data-route="${item.route}"
              class="${active === item.route ? "is-active" : ""}"
              ${active === item.route ? 'aria-current="page"' : ""}
            >
              <span aria-hidden="true">${item.icon}</span>${item.label}
            </button>
          `,
        )
        .join("")}
    </nav>
  `;
}

function progressBar(percent, label = "") {
  return `
    <div class="progress-track" aria-label="${label || `${percent}% completado`}">
      <span style="width:${percent}%"></span>
    </div>
  `;
}

function welcomeScreen() {
  return `
    <section class="screen screen--welcome" data-screen="welcome">
      <div class="welcome-photo photo-izamal">
        <div class="status-bar status-bar--light"><span>9:41</span><span>••• ▭</span></div>
        <img class="welcome-logo" src="assets/icons/logo.svg" alt="Logo de Ruta Mágica" />
        <div class="welcome-copy">
          <h1>Ruta Mágica</h1>
          <p>Explora los Pueblos Mágicos de Yucatán con retos culturales.</p>
        </div>
        <div class="guide-bubble guide-bubble--welcome">
          ${avatarMarkup("turquesa", "avatar-face--small")}
          <p>Te acompañaré a descubrir los Pueblos Mágicos de Yucatán mediante rutas, retos e historias culturales.</p>
        </div>
      </div>
      <div class="welcome-actions">
        <button class="btn btn--full" type="button" data-route="create-profile">Registrarse</button>
        <button class="btn btn--full btn--outline" type="button" data-route="login">Iniciar sesión</button>
        <button class="link-btn" type="button" data-route="create-profile">Continuar como invitado →</button>
      </div>
    </section>
  `;
}

function loginScreen() {
  return `
    <section class="screen" data-screen="login">
      <div class="status-bar"><span>9:41</span><span>••• ▭</span></div>
      ${topbar("welcome")}
      <h1 class="screen-title">Inicia sesión</h1>
      <p class="screen-subtitle">Accede con un usuario de prueba para continuar tu recorrido cultural.</p>

      <form id="login-form" class="profile-form">
        <label class="field-label" for="login-user">Correo o alias</label>
        <input
          class="field-input"
          id="login-user"
          name="loginUser"
          type="text"
          maxlength="32"
          placeholder="Ej. ana@demo.com"
          autocomplete="username"
          required
        />

        <label class="field-label" for="login-password">Contraseña</label>
        <input
          class="field-input"
          id="login-password"
          name="loginPassword"
          type="password"
          minlength="4"
          placeholder="1234"
          autocomplete="current-password"
          required
        />
        <p class="field-help">Login simulado para el MVP: puedes usar cualquier alias y una contraseña de 4 caracteres.</p>

        <div class="guide-bubble guide-bubble--bottom">
          ${avatarMarkup("turquesa", "avatar-face--small")}
          <p>Esta función demuestra el acceso básico de usuario antes de explorar rutas y misiones.</p>
        </div>

        <button class="btn btn--full profile-form__button" type="submit">Entrar a la app</button>
        <button class="link-btn" type="button" data-route="create-profile">Crear perfil nuevo</button>
      </form>
    </section>
  `;
}

function createProfileScreen() {
  return `
    <section class="screen" data-screen="create-profile">
      <div class="status-bar"><span>9:41</span><span>••• ▭</span></div>
      ${topbar("welcome")}
      <h1 class="screen-title">Crea tu perfil</h1>
      <p class="screen-subtitle">Elige un avatar y escribe tu alias para comenzar.</p>

      <form id="profile-form" class="profile-form">
        <label class="field-label">Elige tu avatar</label>
        <div class="avatar-grid" role="group" aria-label="Avatares disponibles">
          ${APP_DATA.avatars
            .map(
              (avatar) => `
                <button
                  class="avatar-option ${state.draftAvatar === avatar.id ? "is-selected" : ""}"
                  type="button"
                  data-avatar="${avatar.id}"
                  aria-label="${avatar.label}"
                  aria-pressed="${state.draftAvatar === avatar.id}"
                >${avatarMarkup(avatar.id)}</button>
              `,
            )
            .join("")}
        </div>

        <label class="field-label" for="alias">Tu alias de explorador</label>
        <input
          class="field-input"
          id="alias"
          name="alias"
          type="text"
          maxlength="24"
          value="${escapeHtml(state.profile.alias)}"
          placeholder="Escribe tu alias..."
          autocomplete="nickname"
          required
        />
        <p class="field-help">Tu alias aparecerá en tus logros y rutas guardadas.</p>

        <div class="guide-bubble guide-bubble--bottom">
          ${avatarMarkup("turquesa", "avatar-face--small")}
          <p>¡Elige un avatar y escribe tu alias para comenzar tu aventura por Yucatán!</p>
        </div>

        <button class="btn btn--full profile-form__button" type="submit">Continuar</button>
      </form>
    </section>
  `;
}

function destinationsScreen() {
  return `
    <section class="screen" data-screen="destinations">
      <div class="status-bar"><span>9:41</span><span>••• ▭</span></div>
      ${topbar("create-profile")}
      <h1 class="screen-title">Elige tu destino</h1>
      <p class="screen-subtitle">Selecciona un Pueblo Mágico de Yucatán</p>

      <button class="destination-feature" type="button" data-route="home">
        <span class="destination-feature__photo photo-izamal"></span>
        <span class="pill pill--yellow">✦ Disponible</span>
        <span class="destination-feature__copy">
          <strong>Izamal</strong>
          <small>Ciudad amarilla · Historia, cultura y arquitectura colonial</small>
        </span>
        <span class="destination-feature__footer">
          <strong>Historia, cultura y arquitectura colonial</strong>
          <b>Explorar →</b>
        </span>
      </button>

      <p class="section-label">Próximamente</p>
      <div class="locked-list">
        ${APP_DATA.destinations
          .filter((destination) => !destination.available)
          .map(
            (destination) => `
              <button class="locked-town" type="button" data-notice="${destination.name} estará disponible próximamente.">
                <span class="locked-town__image ${destination.imageClass}"></span>
                <span><strong>${destination.name}</strong><small>${destination.description}</small></span>
                <b>◷ Próximo</b>
              </button>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function homeScreen() {
  const percent = progressPercent();
  return `
    <section class="screen screen--with-nav" data-screen="home">
      <div class="status-bar"><span>9:41</span><span>••• ▭</span></div>
      <header class="home-hero">
        <div>
          <p class="eyebrow">Estás explorando</p>
          <p class="home-place">Izamal, Yucatán</p>
        </div>
        <button class="avatar-ring" type="button" data-route="profile" aria-label="Abrir perfil">${avatarMarkup(state.profile.avatar, "avatar-face--small")}</button>
        <h1>Hola, ${escapeHtml(state.profile.alias)}</h1>
        <p>¿Listo para explorar hoy?</p>
        <div class="progress-pill">
          ${progressBar(percent)}
          <strong>${percent}% explorado</strong>
        </div>
      </header>

      <article class="route-card photo-convento">
        <div>
          <span class="tag tag--gold">◎ Acción principal</span>
          <h2>${APP_DATA.route.title}</h2>
          <p>${APP_DATA.route.subtitle}</p>
        </div>
        <button class="btn btn--yellow" type="button" data-route="missions">Iniciar →</button>
      </article>

      <div class="quick-grid">
        <button class="quick-card" type="button" data-route="missions"><span>♧</span><strong>Continuar ruta</strong><small>Ruta Cultural de Izamal</small></button>
        <button class="quick-card" type="button" data-route="experiences"><span>☆</span><strong>Experiencias locales</strong><small>Guías, talleres y más</small></button>
        <button class="quick-card" type="button" data-notice="Guardaste esta ruta para verla después."><span>♡</span><strong>Lugares guardados</strong><small>${state.progress.favorites || 3} lugares guardados</small></button>
        <button class="quick-card" type="button" data-route="experiences"><span>▣</span><strong>Evento cultural</strong><small>Próximos en Izamal</small></button>
      </div>

      <button class="daily-challenge" type="button" data-route="place-detail">
        <span>ϟ</span>
        <span><b>Desafío del día</b><strong>Visita el Convento de San Antonio de Padua</strong></span>
        <em>Ver</em>
      </button>
      ${bottomNav("home")}
    </section>
  `;
}

function mapScreen() {
  return `
    <section class="screen screen--with-nav" data-screen="map">
      <div class="status-bar"><span>9:41</span><span>••• ▭</span></div>
      <h1 class="screen-title">Mapa de ruta</h1>
      <p class="screen-subtitle">Simulación de puntos de encuentro. En la app final se usaría GPS.</p>

      <div class="map-stage" aria-label="Mapa ilustrativo de Izamal">
        ${APP_DATA.places
          .map(
            (place, index) => `
              <button
                class="map-point map-point--${index + 1} ${state.progress.completedPlaces.includes(place.id) ? "is-complete" : ""}"
                type="button"
                data-place="${place.id}"
                data-route="place-detail"
              >
                ${state.progress.completedPlaces.includes(place.id) ? "✓" : index + 1}
              </button>
            `,
          )
          .join("")}
        <article class="map-panel">
          <span class="tag">Ruta activa</span>
          <h3>${APP_DATA.route.title}</h3>
          <p>Elige un punto para consultar su contenido cultural.</p>
          <button class="btn btn--full" type="button" data-route="missions">Ver misión</button>
        </article>
      </div>
      ${bottomNav("map")}
    </section>
  `;
}

function missionsScreen() {
  const percent = progressPercent();
  return `
    <section class="screen screen--mission screen--with-nav" data-screen="missions">
      <div class="status-bar status-bar--light"><span>9:41</span><span>••• ▭</span></div>
      <header class="mission-hero photo-izamal">
        <span class="tag tag--gold">◎ Misión activa</span>
        <h1>${APP_DATA.route.missionTitle}</h1>
        <p>${APP_DATA.route.missionDescription}</p>
      </header>

      <section class="mission-progress-card">
        <div class="progress-row"><strong>Progreso</strong><b>${completedCount()}/${APP_DATA.places.length} lugares</b></div>
        ${progressBar(percent)}
      </section>

      <h2 class="section-title">Lugares de la misión</h2>
      <div class="mission-list">
        ${APP_DATA.places
          .map((place) => {
            const done = state.progress.completedPlaces.includes(place.id);
            return `
              <button class="mission-item ${done ? "is-complete" : ""}" type="button" data-place="${place.id}" data-route="place-detail">
                <span class="mission-thumb ${place.imageClass}"></span>
                <strong>${place.shortName}</strong>
                <em>${done ? "✓" : "›"}</em>
              </button>
            `;
          })
          .join("")}
      </div>

      <article class="reward-card">
        <span class="reward-icon">♕</span>
        <span><small>Recompensa al completar</small><strong>+${APP_DATA.route.reward} pts</strong><b>Insignia: ${APP_DATA.route.badge}</b></span>
      </article>

      <button class="btn btn--full" type="button" data-route="place-detail">Comenzar misión →</button>
      ${bottomNav("missions")}
    </section>
  `;
}

function detailText() {
  const place = activePlace();
  const textByTab = {
    history: place.history,
    fact: place.fact,
    recommendation: place.recommendation,
  };
  return textByTab[state.activeDetailTab];
}

function placeDetailScreen() {
  const place = activePlace();
  const alreadyDone = state.progress.completedPlaces.includes(place.id);
  return `
    <section class="screen screen--detail screen--with-nav" data-screen="place-detail">
      <div class="detail-hero ${place.imageClass}">
        <div class="status-bar status-bar--light"><span>9:41</span><span>••• ▭</span></div>
        <button class="icon-btn detail-back" type="button" data-route="missions" aria-label="Volver">←</button>
        <button class="icon-btn detail-fav" type="button" data-save-place aria-label="Guardar lugar">♡</button>
        <span class="place-label">▥ ${place.category}</span>
      </div>

      <div class="detail-body">
        <h1>${place.name}</h1>
        <p class="location">⌖ ${place.location}</p>

        <div class="guide-bubble">
          ${avatarMarkup("turquesa", "avatar-face--small")}
          <p>Al presionar ¡Lo logré! completarás este punto de tu misión y avanzarás al siguiente.</p>
        </div>

        <div class="tab-row" role="tablist" aria-label="Información del lugar">
          <button class="tab-btn ${state.activeDetailTab === "history" ? "is-active" : ""}" type="button" data-tab="history" role="tab">Historia</button>
          <button class="tab-btn ${state.activeDetailTab === "fact" ? "is-active" : ""}" type="button" data-tab="fact" role="tab">Dato curioso</button>
          <button class="tab-btn ${state.activeDetailTab === "recommendation" ? "is-active" : ""}" type="button" data-tab="recommendation" role="tab">Recomendación</button>
        </div>
        <div class="detail-copy" role="tabpanel">${detailText()}</div>
      </div>

      <div class="detail-actions">
        <button class="btn" type="button" data-complete-place="${place.id}">${alreadyDone ? "Punto completado ✓" : "¡Lo logré! ✓"}</button>
        <button class="btn btn--outline" type="button" data-save-place>▱ Guardar</button>
      </div>
      ${bottomNav("missions")}
    </section>
  `;
}

function experiencesScreen() {
  return `
    <section class="screen screen--with-nav" data-screen="experiences">
      <div class="status-bar"><span>9:41</span><span>••• ▭</span></div>
      ${topbar("home")}
      <h1 class="screen-title">Experiencias locales en Izamal</h1>
      <p class="screen-subtitle">Actividades culturales y recorridos recomendados cerca de ti.</p>

      <div class="experience-list">
        ${APP_DATA.experiences
          .map(
            (experience) => `
              <article class="experience-card">
                <div class="experience-photo ${experience.imageClass}">
                  <span class="pill pill--${experience.accent}">${experience.label}</span>
                  <h2>${experience.title}</h2>
                </div>
                <p>${experience.description}</p>
                <div class="experience-actions">
                  <button class="btn btn--small btn--${experience.accent}" type="button" data-notice="Información de ${experience.title} consultada.">Ver información</button>
                  <button class="btn btn--small btn--outline" type="button" data-notice="${experience.action}: función simulada para el MVP.">${experience.action}</button>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
      ${bottomNav("home")}
    </section>
  `;
}

function achievementScreen() {
  const unlocked = state.progress.badgeUnlocked;
  return `
    <section class="screen screen--achievement screen--with-nav" data-screen="achievement">
      <div class="status-bar"><span>9:41</span><span>••• ▭</span></div>
      <header class="achievement-hero">
        <div class="medal">★</div>
        <p class="eyebrow">Nuevo logro ${unlocked ? "desbloqueado" : "pendiente"}</p>
        <h1>${unlocked ? "¡Felicidades!" : "Sigue explorando"}</h1>
        <h2>${APP_DATA.route.badge}</h2>
        <p>${unlocked ? "Has completado tu primera misión en Izamal." : "Completa los 3 puntos de la ruta para desbloquear esta insignia."}</p>
      </header>

      <article class="points-card">
        <span>★</span>
        <div><small>Puntos ganados en esta misión</small><strong>+${state.progress.points} pts</strong></div>
      </article>

      <article class="level-card">
        <div class="progress-row"><strong>Nivel 1 — Explorador</strong><b>${state.progress.points} / 500 pts</b></div>
        ${progressBar(Math.min((state.progress.points / 500) * 100, 100))}
        <p>400 pts para desbloquear el Nivel 2 — Viajero</p>
      </article>

      <div class="guide-bubble">
        ${avatarMarkup("turquesa", "avatar-face--small")}
        <p>${unlocked ? "Excelente trabajo. Continúa explorando Izamal para completar más misiones y acumular insignias." : "Aún te faltan puntos de encuentro por completar. ¡Vamos paso a paso!"}</p>
      </div>

      <button class="btn btn--full" type="button" data-route="missions">Ver siguiente misión →</button>
      <button class="btn btn--full btn--outline" type="button" data-notice="Ruta guardada en tu historial del MVP.">Guardar ruta</button>
      ${bottomNav("achievement")}
    </section>
  `;
}

function profileScreen() {
  const percentToNext = Math.min((state.progress.points / 500) * 100, 100);
  return `
    <section class="screen screen--profile screen--with-nav" data-screen="profile">
      <div class="status-bar"><span>9:41</span><span>••• ▭</span></div>
      <header class="profile-hero">
        ${avatarMarkup(state.profile.avatar, "avatar-face--large")}
        <h1>${escapeHtml(state.profile.alias)}</h1>
        <span class="rank-pill">♕ Rango: Explorador</span>
        <p>Nivel 1 de 4 · Próximo rango: Viajero</p>
        <div class="profile-progress-labels"><span>${state.progress.points} pts</span><span>500 pts para Viajero</span></div>
        ${progressBar(percentToNext)}
      </header>

      <div class="stat-grid">
        <div class="stat-card"><strong>${completedCount()}</strong><span>Lugares</span></div>
        <div class="stat-card"><strong>${state.progress.badgeUnlocked ? 1 : 0}</strong><span>Insignias</span></div>
        <div class="stat-card"><strong>${state.progress.points}</strong><span>Pts totales</span></div>
      </div>

      <section class="badges">
        <h2 class="section-title">Insignias obtenidas</h2>
        <div class="badge-row">
          <span class="badge-slot ${state.progress.badgeUnlocked ? "is-earned" : ""}">♕</span>
          <span class="badge-slot">＋</span>
          <span class="badge-slot">＋</span>
          <span class="badge-slot">＋</span>
          <span class="badge-slot">＋</span>
        </div>
      </section>

      <div class="profile-menu">
        <button type="button" data-route="destinations"><span>♧ Mis viajes</span><b>1 ›</b></button>
        <button type="button" data-route="missions"><span>⌘ Mis rutas guardadas</span><b>2 ›</b></button>
        <button type="button" data-notice="Favoritos simulados para el MVP."><span>♡ Mis favoritos</span><b>3 ›</b></button>
        <button type="button" data-route="create-profile"><span>✎ Editar alias y avatar</span><b>›</b></button>
        <button type="button" data-notice="Configuración disponible próximamente."><span>⚙ Configuración</span><b>›</b></button>
      </div>
      ${bottomNav("profile")}
    </section>
  `;
}

const screens = {
  welcome: welcomeScreen,
  login: loginScreen,
  "create-profile": createProfileScreen,
  destinations: destinationsScreen,
  home: homeScreen,
  map: mapScreen,
  missions: missionsScreen,
  "place-detail": placeDetailScreen,
  experiences: experiencesScreen,
  achievement: achievementScreen,
  profile: profileScreen,
};

function render(route) {
  const screen = screens[route] || screens.welcome;
  app.innerHTML = screen();
  document.title = `${app.querySelector("h1, h2")?.textContent || "Ruta Mágica"} · Ruta Mágica`;
}

function completePlace(placeId) {
  if (!state.progress.completedPlaces.includes(placeId)) {
    state.progress.completedPlaces = [...state.progress.completedPlaces, placeId];
  }

  if (isRouteComplete() && !state.progress.badgeUnlocked) {
    state.progress.badgeUnlocked = true;
    state.progress.points = APP_DATA.route.reward;
    state.progress.savedRoutes = 2;
    state.progress.favorites = 3;
    saveProgress(state.progress);
    showToast("¡Misión completada! Ganaste 100 puntos.");
    navigate("achievement");
    return;
  }

  saveProgress(state.progress);
  showToast("Punto cultural completado. Sigue con la ruta.");
  navigate("missions");
}

app.addEventListener("click", (event) => {
  const avatarButton = event.target.closest("[data-avatar]");
  if (avatarButton) {
    const draftAlias = document.querySelector("#alias")?.value;
    if (draftAlias !== undefined) state.profile = { ...state.profile, alias: draftAlias };
    state.draftAvatar = avatarButton.dataset.avatar;
    render(currentRoute());
    document.querySelector("#alias")?.focus();
    return;
  }

  const placeButton = event.target.closest("[data-place]");
  if (placeButton) {
    state.activePlaceId = placeButton.dataset.place;
  }

  const tabButton = event.target.closest("[data-tab]");
  if (tabButton) {
    state.activeDetailTab = tabButton.dataset.tab;
    render(currentRoute());
    return;
  }

  const completeButton = event.target.closest("[data-complete-place]");
  if (completeButton) {
    completePlace(completeButton.dataset.completePlace);
    return;
  }

  const saveButton = event.target.closest("[data-save-place]");
  if (saveButton) {
    state.progress.favorites = Math.max(state.progress.favorites || 0, 3);
    saveProgress(state.progress);
    showToast("Lugar guardado en favoritos.");
    return;
  }

  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    navigate(routeButton.dataset.route);
    return;
  }

  const noticeButton = event.target.closest("[data-notice]");
  if (noticeButton) showToast(noticeButton.dataset.notice);
});

app.addEventListener("submit", (event) => {
  if (!["profile-form", "login-form"].includes(event.target.id)) return;
  event.preventDefault();

  const formData = new FormData(event.target);
  if (event.target.id === "login-form") {
    const loginUser = String(formData.get("loginUser") || "").trim();
    const password = String(formData.get("loginPassword") || "").trim();

    if (!loginUser || password.length < 4) {
      showToast("Escribe un usuario y una contraseña de mínimo 4 caracteres.");
      return;
    }

    const alias = loginUser.includes("@") ? loginUser.split("@")[0] : loginUser;
    state.profile = { alias: alias.slice(0, 24), avatar: APP_DATA.avatars[0].id };
    state.draftAvatar = state.profile.avatar;
    saveProfile(state.profile);
    showToast("Inicio de sesión simulado correctamente.");
    navigate("destinations");
    return;
  }

  const alias = String(formData.get("alias") || "").trim();
  if (!alias) {
    showToast("Escribe un alias para continuar.");
    return;
  }

  state.profile = { alias: alias.slice(0, 24), avatar: state.draftAvatar };
  saveProfile(state.profile);
  navigate("destinations");
});

startRouter(render);
