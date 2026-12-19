(() => {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const scriptUrl = document.currentScript.src;
  const root = new URL('../', scriptUrl);
  const link = (path) => new URL(path, root).href;
  const currentPath = window.location.pathname.replace(/\\/$/, '/');
  const currentHash = window.location.hash;

  const groups = [
    {
      label: 'ADULTO',
      items: [
        { type: 'link', text: '📚 Todos los apuntes', path: 'pages/apuntes.html' },
        { title: '❤️ Cardiovascular', links: [
          ['Cardiopatía isquémica', 'pages/apuntes.html#cardiovascular'],
          ['Insuficiencia cardíaca', 'pages/apuntes.html#cardiovascular'],
          ['Arritmias', 'pages/apuntes.html#cardiovascular'],
          ['Valvulopatías', 'pages/apuntes.html#cardiovascular'],
          ['TVP', 'pages/tvp.html']
        ]},
        { title: '🫁 Respiratorio', links: [
          ['Insuficiencia respiratoria', 'pages/apuntes.html#respiratorio'],
          ['EPOC y asma', 'pages/apuntes.html#respiratorio'],
          ['TEP', 'pages/tep.html'],
          ['Neumonía', 'pages/neumonia.html']
        ]},
        { title: '🩺 Gastroenterología', links: [
          ['Hepatopatías', 'pages/apuntes.html#gastro'],
          ['Hemorragia digestiva', 'pages/apuntes.html#gastro'],
          ['Abdomen agudo', 'pages/abdomen-agudo.html']
        ]},
        { title: '🧠 Neurología', links: [
          ['ACV', 'pages/apuntes.html#neuro'],
          ['Convulsiones', 'pages/apuntes.html#neuro']
        ]},
        { title: '🧪 Nefrología', links: [
          ['Injuria renal aguda', 'pages/ira.html'],
          ['Trastornos hidroelectrolíticos', 'pages/apuntes.html#renal']
        ]},
        { title: '🦠 Infectología', links: [
          ['Sepsis', 'pages/apuntes.html#infecciones'],
          ['Endocarditis', 'pages/apuntes.html#infecciones'],
          ['ITU y Pielonefritis', 'pages/itu.html']
        ]},
        { title: '🩸 Hematología', links: [
          ['Anemias', 'pages/apuntes.html#hemato'],
          ['Leucemias', 'pages/apuntes.html#hemato']
        ]},
        { title: '⚕️ Endocrinología', links: [
          ['Descompensación diabética', 'pages/descompensacion-diabetica.html'],
          ['Diabetes', 'pages/apuntes.html#endocrino'],
          ['Tiroides', 'pages/apuntes.html#endocrino']
        ]},
        { title: '🦴 Reumatología', links: [
          ['Enfermedades autoinmunes', 'pages/apuntes.html#reuma']
        ]},
        { title: '🧬 AUTOINMUNES', links: [
          ['LUPUS (LES)', 'pages/lupus.html']
        ]}
      ]
    },
    {
      label: 'PEDIATRÍA',
      items: [
        { type: 'link', text: '🧒 Temario de pediatría', path: 'pages/pediatria.html' },
        { title: '🫁 Respiratorio', links: [
          ['Bronquiolitis', 'pages/bronquiolitis.html'],
          ['Neumonía de la comunidad no complicada y supuración pleuropulmonar', 'pages/pediatria.html#neumonia-supuracion'],
          ['Sibilancias en el preescolar', 'pages/sibilancias-preescolar.html'],
          ['Asma', 'pages/asma-6-anos.html'],
          ['Fibrosis quística', 'pages/pediatria.html#fibrosis-quistica']
        ]},
        { title: '❤️ Cardiovascular', links: [
          ['Contenido pediátrico', 'pages/pediatria.html#cardiovascular']
        ]},
        { title: '🩺 Gastrointestinal', links: [
          ['Contenido pediátrico', 'pages/pediatria.html#gastrointestinal']
        ]},
        { title: '🧪 Nefrología', links: [
          ['Síndrome nefrótico', 'pages/nefrologia-pediatrica.html#nefrotico'],
          ['Síndrome nefrítico', 'pages/nefrologia-pediatrica.html#nefritico'],
          ['Síndrome urémico hemolítico (SUH)', 'pages/nefrologia-pediatrica.html#suh']
        ]},
        { title: '💧 Medio Interno', links: [
          ['Deshidratación', 'pages/pediatria.html#deshidratacion-sodio'],
          ['Shock hipovolémico', 'pages/pediatria.html#shock-hipovolemico'],
          ['Diskalemias', 'pages/pediatria.html#diskalemias-clinica'],
          ['Disnatremias', 'pages/pediatria.html#disnatremias-clinica'],
          ['Hipocalcemia aguda', 'pages/pediatria.html#hipocalcemia'],
          ['Cetoacidosis diabética (CAD)', 'pages/pediatria.html#cad']
        ]},
        { type: 'link', text: '💧 Deshidratación', path: 'pages/deshidratacion-pediatrica.html' },
        { type: 'link', text: '💊 Fármacos', path: 'pages/pediatria-farmacos.html' }
      ]
    },
    {
      label: 'OTRAS ÁREAS',
      items: [
        { title: '👩‍⚕️ Ginecología y Obstetricia', links: [
          ['Abrir sección', 'pages/gineco-obstetricia.html']
        ]},
        { title: '💊 Farmacología', links: [
          ['Antibióticos', 'pages/farmacologia.html#antibioticos'],
          ['Analgésicos', 'pages/farmacologia.html#analgesicos'],
          ['Enfermedades crónicas', 'pages/farmacologia.html#enfermedades-cronicas']
        ]}
      ]
    }
  ];

  const isActive = (path) => {
    const target = new URL(path, root);
    if (target.pathname !== currentPath) return false;
    if (!target.hash) return true;
    return currentHash ? target.hash === currentHash : target.hash === '#nefrotico';
  };

  let nav = '';
  for (const group of groups) {
    nav += '<p class="nav-label">' + group.label + '</p>';
    for (const item of group.items) {
      if (item.type === 'link') {
        const active = isActive(item.path);
        nav += '<a href="' + link(item.path) + '"' +
          (active ? ' class="active-nav"' : '') + '>' + item.text + '</a>';
      } else {
        const active = item.links.some((entry) => isActive(entry[1]));
        nav += '<details' + (active ? ' open' : '') + '><summary>' + item.title + '</summary>';
        for (const entry of item.links) {
          const selected = isActive(entry[1]);
          nav += '<a href="' + link(entry[1]) + '"' +
            (selected ? ' class="active-nav"' : '') + '>' + entry[0] + '</a>';
        }
        nav += '</details>';
      }
    }
  }

  sidebar.innerHTML =
    '<div class="sidebar-brand">CATEDRA <span>51</span></div>' +
    '<nav aria-label="Sistemas">' + nav + '</nav>' +
    '<div class="sidebar-bottom">' +
      '<a href="' + link('pages/graficos.html') + '">📊 Gráficos y algoritmos</a>' +
      '<a href="' + link('pages/encuestas.html') + '">📋 Encuestas</a>' +
      '<a href="' + link('pages/acerca.html') + '">ℹ️ Acerca de CATEDRA 51</a>' +
    '</div>';
})();