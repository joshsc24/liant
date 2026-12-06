const app = document.querySelector('#app');

const state = {
  activeView: 'inicio',
  missionDone: false,
  water: 3,
};

const views = {
  inicio: {
    label: 'Lunes, 6 de diciembre',
    title: 'Tu siguiente nivel empieza hoy.',
  },
  actividad: {
    label: 'Rutina de hoy',
    title: 'Entrena con intención.',
  },
  inventario: {
    label: 'Tu inventario',
    title: 'Todo lo que te hace avanzar.',
  },
  perfil: {
    label: 'Perfil del atleta',
    title: 'Conoce tus números.',
  },
};

function navButton(id, label) {
  return `<button class="nav-button ${state.activeView === id ? 'active' : ''}" data-view="${id}">${label}</button>`;
}

function dashboard() {
  const missionLabel = state.missionDone ? 'Misión completada' : 'Comenzar misión';
  return `
    <div class="view">
      <header class="topbar">
        <div><div class="eyebrow">${views.inicio.label}</div><h1>${views.inicio.title}</h1><p class="date">Día 18 del ciclo · Nivel base</p></div>
        <div class="profile-chip"><span>Alex</span><span class="avatar">A</span></div>
      </header>
      <div class="grid">
        <section class="panel hero">
          <div class="hero-content">
            <div class="hero-label"><span>MISIÓN PRINCIPAL</span><span class="streak">${state.missionDone ? '18 días' : '17 días'} de racha</span></div>
            <div class="mission-title">Fuerza tranquila</div>
            <p class="mission-copy">Un bloque corto para activar todo el cuerpo. Hoy no necesitas demostrar nada: solo presentarte.</p>
            <button class="cta" data-action="mission">${missionLabel} →</button>
          </div>
        </section>
        <section class="panel stats-panel">
          <div class="section-heading"><h2>Estado actual</h2><button class="link-button" data-view="perfil">Ver perfil</button></div>
          ${stat('Fuerza', 62, 'orange')}${stat('Resistencia', 48, 'blue')}${stat('Movilidad', 71, '')}${stat('Energía', 80, 'orange')}
        </section>
      </div>
      <section class="section three-col">
        <div class="panel metric"><div class="metric-icon">◷</div><div><strong>7:42 h</strong><small>Descanso anoche</small></div></div>
        <div class="panel metric"><div class="metric-icon">♧</div><div><strong>${state.water}/8</strong><small>Vasos de agua</small></div></div>
        <div class="panel metric"><div class="metric-icon">↗</div><div><strong>+240 XP</strong><small>Esta semana</small></div></div>
      </section>
      <section class="section">
        <div class="section-heading"><h2>Sidequests activas</h2><button class="link-button" data-view="actividad">Ver todas</button></div>
        <div class="panel quest"><div class="quest-copy"><h3>La primera dominada</h3><p>Completa 3 sesiones de tirón esta semana.</p></div><div class="quest-progress"><b>2 / 3</b><div class="track"><div class="fill" style="width: 66%"></div></div></div></div>
      </section>
    </div>`;
}

function stat(name, value, tone) { return `<div class="stat-row"><span class="stat-name">${name}</span><div class="track"><div class="fill ${tone}" style="width:${value}%"></div></div><span class="stat-value">${value}</span></div>`; }

function simpleView(id) {
  const content = id === 'actividad'
    ? `<div class="panel hero"><div class="hero-content"><div class="eyebrow">Bloque recomendado · 18 min</div><div class="mission-title">Fuerza de base</div><p class="mission-copy">Sentadilla a silla · flexiones inclinadas · puente de glúteo. 3 rondas, descansando cuando tu técnica lo pida.</p><button class="cta" data-action="mission">Empezar bloque →</button></div></div><section class="section three-col"><div class="panel metric"><div><strong>3</strong><small>Ejercicios</small></div></div><div class="panel metric"><div><strong>18 min</strong><small>Duración</small></div></div><div class="panel metric"><div><strong>Base</strong><small>Intensidad</small></div></div></section>`
    : id === 'inventario'
    ? `<div class="three-col"><div class="panel"><div class="eyebrow">Equipo</div><h2 style="margin-top:12px">Peso corporal</h2><p class="date">Disponible para tu próxima sesión</p></div><div class="panel"><div class="eyebrow">Consumible</div><h2 style="margin-top:12px">Agua</h2><p class="date">Meta dinámica · 2 L hoy</p></div><div class="panel"><div class="eyebrow">Próximo desbloqueo</div><h2 style="margin-top:12px">Banda elástica</h2><p class="date">Requiere Fuerza 70</p></div></div>`
    : `<div class="grid"><div class="panel"><div class="section-heading"><h2>Perfil base</h2><span class="eyebrow">Nivel 02</span></div>${stat('Fuerza', 62, 'orange')}${stat('Resistencia', 48, 'blue')}${stat('Movilidad', 71, '')}</div><div class="panel"><div class="eyebrow">Próxima revisión</div><h2 style="margin-top:12px">En 7 días</h2><p class="date">El agente usará sueño, energía, cargas y adherencia para ajustar tu plan.</p></div></div>`;
  return `<div class="view"><header class="topbar"><div><div class="eyebrow">${views[id].label}</div><h1>${views[id].title}</h1></div><div class="profile-chip"><span>Alex</span><span class="avatar">A</span></div></header>${content}</div>`;
}

function render() {
  app.innerHTML = `<aside class="sidebar"><div class="brand">LIANT<span>ENTRENA TU CONSTANCIA</span></div><nav class="nav">${navButton('inicio', '▦  Inicio')}${navButton('actividad', '◉  Actividad')}${navButton('inventario', '□  Inventario')}${navButton('perfil', '○  Perfil')}</nav><div class="sidebar-footer">Racha actual<br><strong style="color:var(--lime);font-size:18px">17 días</strong></div></aside><main class="content">${state.activeView === 'inicio' ? dashboard() : simpleView(state.activeView)}</main><nav class="mobile-nav">${navButton('inicio', 'Inicio')}${navButton('actividad', 'Actividad')}${navButton('inventario', 'Inventario')}${navButton('perfil', 'Perfil')}</nav>`;
  document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => { state.activeView = button.dataset.view; render(); }));
  document.querySelectorAll('[data-action="mission"]').forEach((button) => button.addEventListener('click', () => { state.missionDone = true; state.water = Math.min(8, state.water + 1); render(); }));
}

render();
