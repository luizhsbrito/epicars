// ============================================================
//  CarWorld — views/view.js
// ============================================================

var View = {

  showView: function(name) {
    var views = document.querySelectorAll('.view');
    for (var i = 0; i < views.length; i++) views[i].classList.remove('active');
    var el = document.getElementById('view-' + name);
    if (el) el.classList.add('active');
  },

  updateBackBtn: function(show) {
    document.getElementById('back-btn').style.display = show ? '' : 'none';
  },

  updateBreadcrumb: function(brand, view) {
    var bc = document.getElementById('breadcrumb');
    if (view === 'compare') {
      bc.innerHTML = '<span style="color:var(--accent);font-weight:700">⚡ Comparação</span>';
      return;
    }
    var h = '<span class="bc-item ' + (view === 'brands' ? 'bc-active' : '') + '" data-go="brands">Marcas</span>';
    if (brand && view !== 'brands') {
      h += '<span class="bc-sep">›</span><span class="bc-active">' + brand.name + '</span>';
    }
    bc.innerHTML = h;
  },

  // ── Brands ─────────────────────────────────────────────
  renderBrands: function(list, slots) {
    var g = document.getElementById('brand-grid');
    if (!list.length) { g.innerHTML = '<p style="color:#555;text-align:center;padding:60px 0;width:100%">Nenhuma marca encontrada.</p>'; return; }
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      var sel = false;
      for (var j = 0; j < slots.length; j++) { if (slots[j].brandId === b.id) { sel = true; break; } }
      html += '<div class="brand-card fi" data-bid="' + b.id + '" style="animation-delay:' + (i * 0.025) + 's;border-color:' + (sel ? b.col : 'rgba(255,255,255,.08)') + ';box-shadow:' + (sel ? '0 0 0 2px ' + b.col : 'none') + '"';
      html += ' onmouseenter="View.bIn(this,\'' + b.col + '\')" onmouseleave="View.bOut(this,\'' + b.col + '\',' + sel + ')">';
      html += '<div class="bchk" style="border-color:' + (sel ? b.col : '#444') + ';background:' + (sel ? b.col : 'transparent') + '">' + (sel ? '✓' : '') + '</div>';
      html += '<div class="lw">' + Logos.get(b.id) + '</div>';
      html += '<div class="bn">' + b.name + '</div>';
      html += '<div class="bf">' + b.c + ' ' + b.f + '</div>';
      html += '</div>';
    }
    g.innerHTML = html;
  },

  bIn: function(el, col) {
    el.style.borderColor = col; el.style.transform = 'translateY(-6px) scale(1.03)';
    el.style.boxShadow = '0 16px 48px ' + col + '28';
    var bn = el.querySelector('.bn'); if (bn) bn.style.color = '#fff';
    var lw = el.querySelector('.lw'); if (lw) lw.style.filter = 'brightness(1.15) drop-shadow(0 0 8px ' + col + '55)';
  },
  bOut: function(el, col, sel) {
    el.style.borderColor = sel ? col : 'rgba(255,255,255,.08)';
    el.style.transform = ''; el.style.boxShadow = sel ? '0 0 0 2px ' + col : 'none';
    var bn = el.querySelector('.bn'); if (bn) bn.style.color = '#777';
    var lw = el.querySelector('.lw'); if (lw) lw.style.filter = '';
  },

  // ── Brand Hero ─────────────────────────────────────────
  renderBrandHero: function(brand, cmpMode) {
    var hl = document.getElementById('brand-hero-logo');
    hl.innerHTML = Logos.get(brand.id);
    hl.style.background = brand.col + '14'; hl.style.border = '2px solid ' + brand.col + '44';
    document.getElementById('brand-hero-name').textContent = brand.name;
    document.getElementById('brand-hero-sub').innerHTML = brand.c + ' &nbsp;•&nbsp; Fundada em ' + brand.f +
      (cmpMode ? '<span class="hint"> • Clique no ✓ para comparar</span>' : '');
  },

  showModelSpinner: function(brand) {
    var sp = document.getElementById('model-spinner');
    sp.style.cssText = 'width:44px;height:44px;border:3px solid ' + brand.col + '33;border-top:3px solid ' + brand.col + ';border-radius:50%;animation:spin .8s linear infinite';
    document.getElementById('model-loading').style.display = 'flex';
    document.getElementById('model-grid').innerHTML = '';
  },
  hideModelSpinner: function() { document.getElementById('model-loading').style.display = 'none'; },

  // ── Models ─────────────────────────────────────────────
  renderModels: function(list, brand, slots) {
    var g = document.getElementById('model-grid');
    if (!list.length) { g.innerHTML = '<p style="color:#555;text-align:center;padding:40px 0;width:100%">Nenhum modelo encontrado.</p>'; return; }
    var html = '';
    var sorted = list.slice().sort(function(a,b){ return a.year - b.year || a.name.localeCompare(b.name); });
    var last = null;
    for (var k = 0; k < sorted.length; k++) {
      var m = sorted[k];
      var i = App.state.models.indexOf(m);
      if (m.year !== last) { last = m.year; html += '<h3 style="grid-column:1/-1;width:100%;margin:18px 0 0;border-bottom:1px solid ' + brand.col + '66">' + m.year + '</h3>'; }
      var sel = false;
      for (var j = 0; j < slots.length; j++) { if (slots[j].brandId === brand.id && slots[j].model.name === m.name) { sel = true; break; } }
      html += '<div class="model-card fi" data-mid="' + i + '" style="animation-delay:' + (Math.min(k, 20) * 0.04) + 's">';
      html += '<div class="card-img">';
      html += Media.slot(brand, m.name, 0);
      html += '<div class="card-overlay"></div>';
      if (m.year) html += '<div class="year-badge">' + m.year + '</div>';
      html += '<div class="mchk" data-chk="' + i + '" style="border-color:' + (sel ? '#4ade80' : 'rgba(255,255,255,.5)') + ';background:' + (sel ? '#4ade80' : 'rgba(0,0,0,.6)') + '">' + (sel ? '✓' : '') + '</div>';
      html += '</div>';
      html += '<div class="card-body">';
      html += '<div class="card-name">' + m.name + '</div>';
      if (m.type)  html += '<div class="card-type">'  + m.type  + '</div>';
      if (m.power) html += '<div class="card-power">⚡ ' + m.power + '</div>';
      html += '</div></div>';
    }
    g.innerHTML = html;
  },

  // ── Modal ──────────────────────────────────────────────
  showModalSpinner: function(brand) {
    document.getElementById('modal-body').innerHTML = '<div class="spinner-wrap" style="padding:60px 0"><div class="spinner" style="border:3px solid ' + brand.col + '33;border-top:3px solid ' + brand.col + '"></div><div class="spinner-text">Buscando especificações com IA...</div></div>';
    document.getElementById('modal-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  },
  closeModal: function() {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
  },

  renderModal: function(brand, model, sp) {
    var full = brand.name + ' ' + model.name;
    var rowDefs = [
      ['🔧','Motor',sp.engine],['💨','Cilindrada',sp.displacement],
      ['🔩','Cilindros',sp.cylinders ? sp.cylinders + ' cil' : null],
      ['⚡','Potência',sp.power_hp ? sp.power_hp + ' cv' : null],
      ['🌀','Torque',sp.torque_nm ? sp.torque_nm + ' Nm' : null],
      ['⚙️','Câmbio',sp.transmission],['🚗','Tração',sp.drivetrain],
      ['🏁','0–100 km/h',sp.acceleration_0_100 ? sp.acceleration_0_100 + 's' : null],
      ['🚀','Vel. Máxima',sp.top_speed_kmh ? sp.top_speed_kmh + ' km/h' : null],
      ['⚖️','Peso',sp.weight_kg ? sp.weight_kg + ' kg' : null],
      ['⛽','Combustível',sp.fuel_type],['💰','Preço (aprox.)',sp.price_brl]
    ];
    var rows = rowDefs.filter(function(r){ return r[2]; });
    var ytURL = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(sp.yt || (full + ' ' + (model.year || '') + ' review'));

    var h = '<div style="margin-bottom:22px">';
    h += '<div class="modal-title"><span style="color:' + brand.col + '">' + brand.name + '</span> ' + model.name;
    if (model.year) h += ' <span style="font-size:18px;color:#555;font-weight:300;margin-left:8px">' + model.year + '</span>';
    h += '</div>';
    h += '<div class="modal-meta">';
    if (model.type)  h += '<span class="modal-badge" style="background:' + brand.col + '22;color:' + brand.col + '">' + model.type + '</span>';
    if (model.power) h += '<span class="modal-badge" style="background:rgba(255,255,255,.07);color:#aaa">⚡ ' + model.power + '</span>';
    h += '</div>';
    if (sp.description) h += '<p class="modal-desc">' + sp.description + '</p>';
    h += '</div>';

    h += '<div class="section-label">📸 Galeria de Fotos</div>';
    h += '<div class="photo-grid">';
    for (var i = 0; i < 6; i++) h += '<div class="photo-cell">' + Media.slot(brand, model.name, i) + '</div>';
    h += '</div>';

    h += '<div class="section-label">⚙️ Especificações Técnicas</div>';
    h += '<div class="spec-grid">';
    for (var i = 0; i < rows.length; i++) {
      h += '<div class="spec-box"><div class="spec-label">' + rows[i][0] + ' ' + rows[i][1] + '</div><div class="spec-value">' + rows[i][2] + '</div></div>';
    }
    h += '</div>';

    h += '<p><a href="https://veiculos.fipe.org.br/" target="_blank" rel="noopener" style="color:#C0A060">Consultar Tabela FIPE</a></p>';

    h += '<div class="section-label">🎥 Vídeos no YouTube</div>';
    h += '<a class="yt-link" href="' + ytURL + '" target="_blank" rel="noopener">';
    h += '<svg viewBox="0 0 24 24"><path fill="red" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1C4.5 20.5 12 20.5 12 20.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8z"/><polygon fill="white" points="9.75,15.02 15.5,12 9.75,8.98"/></svg>';
    h += 'Assistir vídeos do ' + model.name + ' no YouTube</a>';

    if (sp.curiosity) {
      h += '<div class="section-label">💡 Curiosidade</div>';
      h += '<div class="curiosity-box" style="background:' + brand.col + '10;border:1px solid ' + brand.col + '30"><p class="curiosity-text">' + sp.curiosity + '</p></div>';
    }

    document.getElementById('modal-body').innerHTML = h;
  },

  // ── Compare ────────────────────────────────────────────
  showCmpSpinner: function() {
    document.getElementById('compare-content').innerHTML = '<div class="spinner-wrap"><div class="spinner" style="border:3px solid var(--accent)33;border-top:3px solid var(--accent)"></div><div class="spinner-text">Buscando especificações...</div></div>';
  },

  renderCmpTable: function(slots, map) {
    var COLORS = ['#E63946','#16a34a','#6366f1','#c2710c'];
    var ROWS = [
      {k:'engine',l:'Motor',ic:'🔧'},
      {k:'displacement',l:'Cilindrada',ic:'💨'},
      {k:'power_hp',l:'Potência (cv)',ic:'⚡',n:true,hi:true},
      {k:'torque_nm',l:'Torque (Nm)',ic:'🌀',n:true,hi:true},
      {k:'transmission',l:'Câmbio',ic:'⚙️'},
      {k:'drivetrain',l:'Tração',ic:'🚗'},
      {k:'acceleration_0_100',l:'0–100 km/h',ic:'🏁',n:true,hi:false,sx:'s'},
      {k:'top_speed_kmh',l:'Vel. Máxima',ic:'🚀',n:true,hi:true,sx:' km/h'},
      {k:'weight_kg',l:'Peso (kg)',ic:'⚖️',n:true,hi:false},
      {k:'fuel_type',l:'Combustível',ic:'⛽'},
      {k:'price_brl',l:'Preço (aprox.)',ic:'💰'}
    ];
    var cols = slots.length;
    var gtpl = '180px repeat(' + cols + ',1fr)';

    var h = '<div class="cmp-grid" style="grid-template-columns:' + gtpl + ';gap:12px;margin-bottom:16px"><div></div>';
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i];
      h += '<div class="cmp-card" style="background:' + COLORS[i] + '12;border:1.5px solid ' + COLORS[i] + '44">';
      h += '<button class="cmp-rm" data-rmv="' + i + '">✕</button>';
      h += '<div class="cmp-card-logo">' + Logos.get(s.brandId) + '</div>';
      h += '<div class="cmp-card-brand" style="color:' + COLORS[i] + '">' + s.brandName + '</div>';
      h += '<div class="cmp-card-model">' + s.model.name + '</div>';
      if (s.model.year) h += '<div class="cmp-card-year">' + s.model.year + '</div>';
      h += '<div class="cmp-card-bar" style="background:' + COLORS[i] + '"></div>';
      h += '</div>';
    }
    h += '</div>';

    for (var r = 0; r < ROWS.length; r++) {
      var row = ROWS[r];
      var vals = [];
      for (var i = 0; i < slots.length; i++) {
        var key = slots[i].brandId + '_' + slots[i].model.name;
        vals.push(map[key] ? map[key][row.k] : undefined);
      }
      var nums = vals.map(function(v){ return parseFloat(String(v||'').replace(/[^0-9.]/g,'')); });
      var winner = -1;
      if (row.n) {
        var allValid = true;
        for (var i = 0; i < nums.length; i++) { if (isNaN(nums[i]) || nums[i] <= 0) { allValid = false; break; } }
        if (allValid) {
          var best = row.hi ? Math.max.apply(null,nums) : Math.min.apply(null,nums);
          winner = nums.indexOf(best);
        }
      }
      h += '<div class="cmp-grid" style="grid-template-columns:' + gtpl + ';gap:12px;margin-bottom:8px">';
      h += '<div class="cmp-row-label"><span class="cmp-row-icon">' + row.ic + '</span><span class="cmp-row-text">' + row.l + '</span></div>';
      for (var i = 0; i < slots.length; i++) {
        var v = vals[i];
        var win = winner === i;
        var disp = v ? (row.sx ? v + row.sx : v) : '—';
        h += '<div class="cmp-cell" style="background:' + (win ? COLORS[i]+'18' : 'rgba(255,255,255,.03)') + ';border:1px solid ' + (win ? COLORS[i]+'55' : 'rgba(255,255,255,.06)') + '">';
        h += '<div class="cmp-val' + (win ? ' cmp-win' : '') + '" style="color:' + (win ? COLORS[i] : '#bbb') + '">' + disp + '</div>';
        if (win) h += '<div class="cmp-best" style="color:' + COLORS[i] + '">✓ MELHOR</div>';
        h += '</div>';
      }
      h += '</div>';
    }
    document.getElementById('compare-content').innerHTML = h;
  }
};
