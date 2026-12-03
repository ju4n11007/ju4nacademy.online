/* ju4nacademy · app.js — JS ligero, sin dependencias */
(() => {
  'use strict';

  /* ===== CONFIGURACIÓN (edita aquí) ===== */
  const CONFIG = {
    instagram: 'ju4n_Tech.404',
    formEndpoint: '',
    botEndpoint: ''
  };
  const IG_URL = `https://ig.me/m/${CONFIG.instagram}`;

  /* ===== CONTENIDO (reemplaza por tus cursos reales) ===== */
  const LEVELS = ['Principiante', 'Intermedio', 'Avanzado'];
  const COURSES = [
    { area: 'reparacion',   level: 1, title: 'Diagnóstico y reparación de PC', desc: 'Detecta fallas de hardware y software y corrígelas paso a paso.', skills: ['Diagnóstico', 'Hardware', 'Windows'],     href: 'cursos.html' },
    { area: 'optimizacion', level: 1, title: 'Optimización de sistemas',       desc: 'Haz que un equipo lento vuelva a rendir.',                          skills: ['Rendimiento', 'Limpieza', 'Windows'],     href: 'cursos.html' },
    { area: 'web',          level: 2, title: 'Desarrollo web desde cero',      desc: 'HTML, CSS y JavaScript construyendo cosas reales.',                  skills: ['HTML', 'CSS', 'JavaScript'],              href: 'cursos.html' },
    { area: 'seguridad',    level: 1, title: 'Seguridad informática básica',   desc: 'Protege tus cuentas, equipos y datos.',                              skills: ['Contraseñas', 'Privacidad', 'Antivirus'], href: 'cursos.html' },
    { area: 'video',        level: 1, title: 'Edición de video',               desc: 'De material en bruto a un video terminado.',                         skills: ['Cortes', 'Audio', 'Exportación'],         href: 'cursos.html' }
  ];
  const PATHS = {
    reparacion:   { label: 'Arreglar mi PC',  cmd: 'ju4n fix --pc',      steps: ['Diagnóstico y reparación de PC', 'Optimización de sistemas', 'Seguridad informática básica'] },
    web:          { label: 'Crear una web',   cmd: 'ju4n build --web',   steps: ['Desarrollo web desde cero', 'Seguridad informática básica'] },
    seguridad:    { label: 'Protegerme',      cmd: 'ju4n protect --me',  steps: ['Seguridad informática básica', 'Optimización de sistemas'] },
    video:        { label: 'Editar video',    cmd: 'ju4n edit --video',  steps: ['Edición de video', 'Optimización de sistemas'] }
  };

  /* ===== BANCO DE PREGUNTAS PARA EJERCICIOS ===== */
  const baseDeDatosPreguntas = {
    reparacion: [
      { pregunta: "¿Qué componente es conocido como el 'cerebro' de la PC?", opciones: ["Memoria RAM", "CPU (Procesador)", "Disco Duro", "Fuente de Poder"], respuestaCorrecta: 1 },
      { pregunta: "Si la PC no enciende y no hay luces, ¿qué deberías revisar primero?", opciones: ["El sistema operativo", "La fuente de poder", "El mouse", "El monitor"], respuestaCorrecta: 1 },
      { pregunta: "¿Qué herramienta se usa para aplicar pasta térmica?", opciones: ["Un destornillador", "Un hisopo", "El dedo o una tarjeta", "Un imán"], respuestaCorrecta: 2 }
    ],
    optimizacion: [
      { pregunta: "¿Qué es recomendable hacer para acelerar un PC lento?", opciones: ["Desinstalar programas innecesarios", "Instalar más antivirus", "Bajar la RAM", "Apagar el ventilador"], respuestaCorrecta: 0 },
      { pregunta: "¿Qué disco mejora más el rendimiento general?", opciones: ["HDD", "SSD", "Disquete", "CD-ROM"], respuestaCorrecta: 1 },
      { pregunta: "¿Cada cuánto conviene limpiar el polvo del equipo?", opciones: ["Nunca", "Cada 5 años", "Cada 6-12 meses", "Solo cuando falla"], respuestaCorrecta: 2 }
    ],
    web: [
      { pregunta: "¿Qué significa HTML?", opciones: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink Text Mode Language"], respuestaCorrecta: 0 },
      { pregunta: "¿Qué etiqueta se usa para crear un enlace?", opciones: ["<p>", "<a>", "<img>", "<div>"], respuestaCorrecta: 1 },
      { pregunta: "¿Cuál es el lenguaje principal para dar estilos a una página web?", opciones: ["JavaScript", "Python", "CSS", "SQL"], respuestaCorrecta: 2 }
    ],
    seguridad: [
      { pregunta: "¿Cuál es una contraseña más segura?", opciones: ["123456", "MiNombre2024", "P@ssw0rd!Segur4", "qwerty"], respuestaCorrecta: 2 },
      { pregunta: "¿Qué es el phishing?", opciones: ["Un tipo de virus", "Un engaño para robar datos", "Una red social", "Un firewall"], respuestaCorrecta: 1 },
      { pregunta: "¿Qué debes hacer si recibes un correo sospechoso?", opciones: ["Abrir el enlace", "Reenviarlo", "No hacer clic y reportarlo", "Descargar el archivo"], respuestaCorrecta: 2 }
    ],
    video: [
      { pregunta: "¿Qué significa editar video en 'línea de tiempo'?", opciones: ["Grabar en vivo", "Organizar clips en orden", "Comprimir el video", "Subir a YouTube"], respuestaCorrecta: 1 },
      { pregunta: "¿Qué formato de video es más común para editar?", opciones: ["MP3", "MP4", "JPG", "PDF"], respuestaCorrecta: 1 },
      { pregunta: "¿Qué es un 'corte' en edición?", opciones: ["Un efecto", "Cambiar de un clip a otro", "Subir el volumen", "Agregar música"], respuestaCorrecta: 1 }
    ]
  };

  let cursoActualEjercicio = "";

  /* ===== FUNCIONES GLOBALES DE EJERCICIO (para onclick) ===== */
  window.abrirEjercicio = function(cursoId, tituloCurso) {
    if (!baseDeDatosPreguntas[cursoId]) {
      alert("Aún no hay ejercicios para este curso. ¡Pronto los habrá!");
      return;
    }
    cursoActualEjercicio = cursoId;
    const preguntas = baseDeDatosPreguntas[cursoId];
    const contenedor = document.getElementById('contenedor-preguntas');
    
    contenedor.innerHTML = '';
    contenedor.style.display = 'block';
    document.getElementById('resultado-ejercicio').style.display = 'none';
    document.getElementById('btn-enviar-respuestas').style.display = 'block';
    document.getElementById('modal-titulo').textContent = `Ejercicio: ${tituloCurso}`;

    preguntas.forEach((p, index) => {
      let html = `<div class="pregunta">`;
      html += `<p>${index + 1}. ${p.pregunta}</p>`;
      p.opciones.forEach((opcion, opIndex) => {
        html += `
          <label class="opcion">
            <input type="radio" name="pregunta_${index}" value="${opIndex}">
            ${opcion}
          </label>`;
      });
      html += `</div>`;
      contenedor.innerHTML += html;
    });

    document.getElementById('modal-ejercicio').classList.add('activo');
  };

  window.cerrarModal = function() {
    document.getElementById('modal-ejercicio').classList.remove('activo');
  };

  window.evaluarRespuestas = function() {
    const preguntas = baseDeDatosPreguntas[cursoActualEjercicio];
    let aciertos = 0;
    let todasRespondidas = true;

    preguntas.forEach((p, index) => {
      const seleccionada = document.querySelector(`input[name="pregunta_${index}"]:checked`);
      if (seleccionada) {
        if (parseInt(seleccionada.value) === p.respuestaCorrecta) aciertos++;
      } else {
        todasRespondidas = false;
      }
    });

    if (!todasRespondidas) {
      alert("Por favor, responde todas las preguntas antes de enviar.");
      return;
    }

    let estrellas = 0;
    if (aciertos === 3) estrellas = 5;
    else if (aciertos === 2) estrellas = 4;
    else if (aciertos === 1) estrellas = 2;

    document.getElementById('contenedor-preguntas').style.display = 'none';
    document.getElementById('btn-enviar-respuestas').style.display = 'none';
    
    const contEstrellas = document.getElementById('estrellas-resultado');
    contEstrellas.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      contEstrellas.innerHTML += i < estrellas ? '★' : '<span class="estrella-vacia">★</span>';
    }

    const texto = document.getElementById('texto-resultado');
    if (estrellas === 5) texto.textContent = `¡Excelente! Acertaste ${aciertos} de 3. ¡Eres un experto!`;
    else if (estrellas >= 3) texto.textContent = `¡Buen trabajo! Acertaste ${aciertos} de 3. Sigue practicando.`;
    else texto.textContent = `Acertaste ${aciertos} de 3. Te recomendamos repasar el material del curso.`;

    document.getElementById('resultado-ejercicio').style.display = 'block';
  };

  const $ = (s, r = document) => r.querySelector(s);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = t => { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; };

  /* ===== Tema claro/oscuro ===== */
  $('#theme').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ===== Menú móvil ===== */
  const menu = $('.menu'), nav = $('#nav');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });

  /* ===== Terminal con tipeo ===== */
  const lines = [
    '$ ju4n learn --gratis',
    '> reparación · optimización · web',
    '> seguridad · edición de video',
    '> sin registro. con PDFs. $0.'
  ].join('\n');
  const out = $('#typed');
  if (reduced) out.textContent = lines;
  else { let i = 0; (function t() { out.textContent = lines.slice(0, ++i); if (i < lines.length) setTimeout(t, 28); })(); }

  /* ===== Borde lumínico que sigue al cursor ===== */
  const glows = () => document.querySelectorAll('.glow');
  document.addEventListener('pointermove', e => {
    glows().forEach(el => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - r.left}px`);
      el.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
  }, { passive: true });

  /* ===== Reveal al hacer scroll ===== */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ===== Cursos (MODIFICADO: ahora con botón de ejercicio) ===== */
  $('#grid').innerHTML = COURSES.map(c => `
    <div class="card glow">
      <div class="card-top">
        <small>${LEVELS[c.level - 1]}</small>
        <span class="level" role="img" aria-label="Nivel: ${LEVELS[c.level - 1]}">${[1, 2, 3].map(n => `<i class="${n <= c.level ? 'on' : ''}"></i>`).join('')}</span>
      </div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.desc)}</p>
      <ul class="skills">${c.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
      <div class="card-actions">
        <button class="btn-ejercicio-card" onclick="abrirEjercicio('${c.area}', '${esc(c.title)}')">📝 Ejercicio</button>
        <a href="${c.href}" class="btn primary">Ver curso</a>
      </div>
    </div>`).join('');

  /* ===== Ruta interactiva ===== */
  const chips = $('.chips'), route = $('#route');
  chips.innerHTML = Object.entries(PATHS).map(([k, p]) => `<button class="chip" role="radio" aria-checked="false" data-k="${k}">${esc(p.label)}</button>`).join('');
  function showPath(k) {
    const p = PATHS[k];
    chips.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-checked', c.dataset.k === k));
    route.innerHTML = `<span class="cmd">$ ${p.cmd}</span><ol>${p.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
  }
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) showPath(b.dataset.k); });
  route.innerHTML = '<span class="cmd">$</span> elige un objetivo para ver tu ruta sugerida…';

  /* ===== Formulario de contacto ===== */
  const form = $('#form'), status = $('#status'), btn = form.querySelector('button[type=submit]');
  const rules = {
    nombre: v => v.trim().length >= 2 || 'Escribe tu nombre.',
    tema: v => !!v || 'Elige un tema.',
    mensaje: v => v.trim().length >= 10 || 'Cuéntame un poco más (mín. 10 caracteres).'
  };
  function validate(field) {
    const ok = rules[field.name](field.value);
    field.setAttribute('aria-invalid', ok !== true);
    field.parentElement.querySelector('.err').textContent = ok === true ? '' : ok;
    return ok === true;
  }
  form.querySelectorAll('input[name=nombre],select,textarea').forEach(f => f.addEventListener('blur', () => validate(f)));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.web.value) return;
    const fields = [...form.querySelectorAll('input[name=nombre],select,textarea')];
    if (!fields.map(validate).every(Boolean)) { status.textContent = 'Revisa los campos marcados.'; return; }

    const data = Object.fromEntries(new FormData(form));
    const text = `Hola, soy ${data.nombre}. [${data.tema}] ${data.mensaje}`;
    btn.disabled = true; btn.querySelector('.spin').hidden = false; btn.querySelector('.lbl').textContent = 'Enviando…';
    status.textContent = '';
    try {
      if (CONFIG.formEndpoint) {
        const r = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('http');
        status.textContent = '✓ Mensaje enviado. Te respondo pronto.';
      } else {
        await new Promise(r => setTimeout(r, 700));
        try { await navigator.clipboard.writeText(text); } catch (_) {}
        status.innerHTML = `✓ Mensaje listo y copiado. <a href="${IG_URL}" target="_blank" rel="noopener">Abrir Instagram y pegarlo →</a>`;
      }
      form.reset();
    } catch (_) {
      status.textContent = 'No se pudo enviar. Inténtalo de nuevo.';
    } finally {
      btn.disabled = false; btn.querySelector('.spin').hidden = true; btn.querySelector('.lbl').textContent = 'Enviar mensaje';
    }
  });

  /* ===== Mini-bot ===== */
  const fab = $('#bot-fab'), panel = $('#bot-panel'), log = $('#bot-log'), quick = $('#bot-quick'), bform = $('#bot-form'), bin = $('#bot-in');
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const KB = [
    { k: ['gratis', 'costo', 'precio', 'pagar', 'cuesta'], a: 'Todos los cursos son 100% gratuitos, sin tarjeta.' },
    { k: ['curso', 'aprender', 'temas', 'que hay'], a: 'Hay cursos de reparación, optimización, desarrollo web, seguridad y edición de video. Mira la sección Cursos.' },
    { k: ['material', 'pdf', 'video', 'descargar'], a: 'Cada curso incluye videos, PDFs descargables y diagramas.' },
    { k: ['quien', 'autor', 'juan', 'fundador'], a: 'Lo creó Juan Bruna, autodidacta en informática. Puedes ver su portafolio en <a href="https://ju4nstudio.online" rel="noopener">ju4nstudio.online</a>.' },
    { k: ['contacto', 'contactar', 'escribir', 'hablar', 'instagram', 'asesoria', 'ayuda'], a: `Escríbele desde el formulario de la página o por <a href="${IG_URL}" target="_blank" rel="noopener">Instagram</a>.` },
    { k: ['hola', 'buenas', 'hey'], a: '¡Hola! Pregúntame por los cursos, el material o cómo contactar.' }
  ];
  const FALLBACK = `Eso no lo tengo claro. Mejor pregúntaselo directo por <a href="${IG_URL}" target="_blank" rel="noopener">Instagram</a>.`;

  function say(html, who) {
    const m = document.createElement('div');
    m.className = `msg ${who}`; m.innerHTML = html;
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  }
  async function reply(q) {
    if (CONFIG.botEndpoint) {
      try {
        const r = await fetch(CONFIG.botEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q }) });
        const j = await r.json(); return esc(j.reply || '').replace(/\n/g, '<br>') || FALLBACK;
      } catch (_) { return FALLBACK; }
    }
    const n = norm(q);
    const hit = KB.find(x => x.k.some(w => n.includes(w)));
    return hit ? hit.a : FALLBACK;
  }
  async function ask(q) {
    q = q.trim(); if (!q) return;
    say(esc(q), 'me');
    const typing = say('…', 'bot');
    const [ans] = await Promise.all([reply(q), new Promise(r => setTimeout(r, 450))]);
    typing.innerHTML = ans; log.scrollTop = log.scrollHeight;
  }
  ['¿Es gratis?', '¿Qué cursos hay?', 'Contacto'].forEach(t => {
    const b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; b.textContent = t;
    b.addEventListener('click', () => ask(t)); quick.appendChild(b);
  });
  bform.addEventListener('submit', e => { e.preventDefault(); ask(bin.value); bin.value = ''; });

  let greeted = false;
  function toggleBot(open) {
    panel.hidden = !open; fab.setAttribute('aria-expanded', open);
    if (open) { if (!greeted) { say('Hola, soy el asistente de ju4nacademy. ¿En qué te ayudo?', 'bot'); greeted = true; } bin.focus(); } else fab.focus();
  }
  fab.addEventListener('click', () => toggleBot(panel.hidden));
  $('#bot-x').addEventListener('click', () => toggleBot(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) toggleBot(false); });
})();
