// ============================================================
//  CarWorld — controllers/app.js
// ============================================================

var App = {

  state: {
    view: 'brands',
    brand: null,
    models: [],
    cmpMode: false,
    cmpSlots: []
  },

  init: function() {
    this.bindEvents();
    View.showView('brands');
    View.renderBrands(CarData.brands, []);
  },

  // ── Navigation ───────────────────────────────────────────
  setView: function(name) {
    this.state.view = name;
    View.showView(name);
    View.updateBackBtn(name !== 'brands');
    View.updateBreadcrumb(this.state.brand, name);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  goBrands: function() {
    this.state.brand = null;
    this.state.models = [];
    document.getElementById('search-input').value = '';
    document.getElementById('search-input').placeholder = 'Buscar marca...';
    View.renderBrands(CarData.brands, this.state.cmpSlots);
    this.setView('brands');
  },

  goBack: function() {
    if (this.state.view === 'compare') { this.setView('models'); }
    else { this.goBrands(); }
  },

  // ── Brands ───────────────────────────────────────────────
  clickBrand: function(brandId) {
    var brand = CarData.getBrand(brandId);
    if (!brand) return;
    this.state.brand = brand;
    this.state.models = CarData.getModels(brandId);
    document.getElementById('search-input').value = '';
    document.getElementById('search-input').placeholder = 'Buscar modelo...';
    View.renderBrandHero(brand, this.state.cmpMode);
    View.showModelSpinner(brand);
    this.setView('models');
    var self = this;
    setTimeout(function() {
      View.hideModelSpinner();
      View.renderModels(self.state.models, brand, self.state.cmpSlots);
      Info.history(brand).then(function(extra) {
        if (self.state.brand !== brand) return;
        self.state.models = Info.merge(self.state.models, extra);
        if (self.state.view === 'models') self.handleSearch(document.getElementById('search-input').value);
      });
    }, 60);
  },

  // ── Models / Modal ───────────────────────────────────────
  clickModel: function(idx) {
    if (this.state.cmpMode) return;
    var model = this.state.models[idx];
    var brand = this.state.brand;
    if (!model || !brand) return;
    View.renderModal(brand, model, getSpecs(brand.id, model));
    document.getElementById('modal-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
    Info.sheet(brand.name, model.name);
  },

  // ── Compare ──────────────────────────────────────────────
  toggleCmpMode: function() {
    this.state.cmpMode = !this.state.cmpMode;
    document.body.classList.toggle('cmp-on', this.state.cmpMode);
    var btn = document.getElementById('compare-btn');
    if (this.state.cmpMode) {
      btn.classList.add('btn-act'); btn.textContent = '✕ Cancelar';
    } else {
      btn.classList.remove('btn-act'); btn.textContent = '⚡ Comparar';
      this.state.cmpSlots = [];
      this.updateBar();
    }
    if (this.state.view === 'models') View.renderModels(this.state.models, this.state.brand, this.state.cmpSlots);
    if (this.state.view === 'brands') View.renderBrands(CarData.brands, this.state.cmpSlots);
  },

  toggleSlot: function(idx) {
    var model = this.state.models[idx];
    var brand = this.state.brand;
    if (!model || !brand) return;
    var ei = -1;
    for (var i = 0; i < this.state.cmpSlots.length; i++) {
      if (this.state.cmpSlots[i].brandId === brand.id && this.state.cmpSlots[i].model.name === model.name) { ei = i; break; }
    }
    if (ei >= 0) { this.state.cmpSlots.splice(ei, 1); }
    else if (this.state.cmpSlots.length < 4) { this.state.cmpSlots.push({ brandId: brand.id, brandName: brand.name, model: model }); }
    View.renderModels(this.state.models, brand, this.state.cmpSlots);
    this.updateBar();
  },

  removeSlot: function(idx) {
    this.state.cmpSlots.splice(idx, 1);
    this.updateBar();
    if (this.state.view === 'compare' && this.state.cmpSlots.length < 2) { this.setView('models'); return; }
    if (this.state.view === 'compare') { this.openCompare(); }
    if (this.state.view === 'models') { View.renderModels(this.state.models, this.state.brand, this.state.cmpSlots); }
  },

  updateBar: function() {
    var bar  = document.getElementById('compare-bar');
    var go   = document.getElementById('compare-go-btn');
    var now  = document.getElementById('compare-now-btn');
    var hint = document.getElementById('compare-bar-hint');
    var sc   = document.getElementById('compare-slots');
    if (!this.state.cmpMode || !this.state.cmpSlots.length) {
      bar.classList.remove('visible'); go.style.display = 'none';
      document.getElementById('main').classList.remove('has-bar'); return;
    }
    bar.classList.add('visible');
    document.getElementById('main').classList.add('has-bar');
    var rem = 4 - this.state.cmpSlots.length;
    hint.textContent = rem > 0 ? ('Selecione até ' + rem + ' mais') : '';
    go.style.display  = this.state.cmpSlots.length >= 2 ? '' : 'none';
    go.textContent    = 'Ver (' + this.state.cmpSlots.length + ') →';
    now.style.display = this.state.cmpSlots.length >= 2 ? '' : 'none';
    var h = '<span class="cbar-label">Comparando:</span>';
    var self = this;
    this.state.cmpSlots.forEach(function(s, i) {
      h += '<div class="cbar-slot">' + s.brandName + ' ' + s.model.name + '<button class="cbar-remove" onclick="App.removeSlot(' + i + ')">✕</button></div>';
    });
    for (var i = this.state.cmpSlots.length; i < 4; i++) h += '<div class="cbar-empty">vazio</div>';
    sc.innerHTML = h;
  },

  openCompare: function() {
    this.setView('compare');
    var map = {};
    this.state.cmpSlots.forEach(function(s) { map[s.brandId + '_' + s.model.name] = getSpecs(s.brandId, s.model); });
    View.renderCmpTable(this.state.cmpSlots, map);
  },

  clearCompare: function() {
    this.state.cmpSlots = []; this.state.cmpMode = false;
    document.body.classList.remove('cmp-on');
    var btn = document.getElementById('compare-btn');
    btn.classList.remove('btn-act'); btn.textContent = '⚡ Comparar';
    document.getElementById('compare-bar').classList.remove('visible');
    document.getElementById('compare-go-btn').style.display = 'none';
    document.getElementById('main').classList.remove('has-bar');
    this.goBrands();
  },

  handleSearch: function(q) {
    var v = q.toLowerCase();
    if (this.state.view === 'brands') {
      var list = CarData.brands.filter(function(b){ return b.name.toLowerCase().indexOf(v) >= 0; });
      View.renderBrands(list, this.state.cmpSlots);
    } else if (this.state.view === 'models') {
      var list2 = this.state.models.filter(function(m){ return m.name.toLowerCase().indexOf(v) >= 0; });
      View.renderModels(list2, this.state.brand, this.state.cmpSlots);
    }
  },

  // ── Events ───────────────────────────────────────────────
  bindEvents: function() {
    var self = this;

    document.getElementById('logo').addEventListener('click', function(){ self.clearCompare(); });
    document.getElementById('back-btn').addEventListener('click', function(){ self.goBack(); });
    document.getElementById('search-input').addEventListener('input', function(e){ self.handleSearch(e.target.value); });
    document.getElementById('compare-btn').addEventListener('click', function(){ self.toggleCmpMode(); });
    document.getElementById('compare-go-btn').addEventListener('click', function(){ self.openCompare(); });
    document.getElementById('compare-now-btn').addEventListener('click', function(){ self.openCompare(); });
    document.getElementById('compare-clear-btn').addEventListener('click', function(){ self.clearCompare(); });
    document.getElementById('modal-close').addEventListener('click', function(){ View.closeModal(); });
    document.getElementById('modal-overlay').addEventListener('click', function(e){
      if (e.target === document.getElementById('modal-overlay')) View.closeModal();
    });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') View.closeModal(); });

    document.getElementById('breadcrumb').addEventListener('click', function(e) {
      if (e.target.dataset.go === 'brands') self.goBrands();
    });

    document.getElementById('brand-grid').addEventListener('click', function(e) {
      var card = e.target.closest('[data-bid]');
      if (card) self.clickBrand(card.dataset.bid);
    });

    document.getElementById('model-grid').addEventListener('click', function(e) {
      var chk = e.target.closest('[data-chk]');
      if (chk) { e.stopPropagation(); self.toggleSlot(parseInt(chk.dataset.chk)); return; }
      var card = e.target.closest('[data-mid]');
      if (card) self.clickModel(parseInt(card.dataset.mid));
    });

    document.getElementById('compare-content').addEventListener('click', function(e) {
      var btn = e.target.closest('[data-rmv]');
      if (btn) self.removeSlot(parseInt(btn.dataset.rmv));
    });
  }
};
