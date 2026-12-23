// Fotos e logos. Prioridade: arquivo local; senão, Wikimedia Commons (com crédito).
//   assets/images/<idMarca>/<modelo>/1.jpg ... 6.jpg    (ex.: ferrari/f40/1.jpg)
//   assets/logos/<idMarca>.svg
var Media = (function () {
  var cache = {};
  var TITLES = { ford:'Ford Motor Company', tesla:'Tesla, Inc.', jaguar:'Jaguar Cars', mg:'MG Motor', saic:'MG Motor', mazda:'Mazda', lexus:'Lexus' };
  function norm(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,''); }
  function slug(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function exists(url) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(url); }; i.onerror = function () { ok(null); }; i.src = url; }); }
  function api(host, params) {
    return fetch('https://' + host + '/w/api.php?format=json&origin=*&' + new URLSearchParams(params)).then(function (r) { return r.json(); });
  }
  function commons(brand, model) {
    var clean = model.replace(/\(.*?\)/g,'').replace(/\b(Classic|19\d\d|20\d\d)\b/g,'').trim() || model;
    return api('commons.wikimedia.org', { action:'query', generator:'search', gsrnamespace:6, gsrlimit:30,
      gsrsearch: brand + ' ' + clean + ' filetype:bitmap', prop:'imageinfo', iiprop:'url|extmetadata', iiurlwidth:800 })
    .then(function (d) {
      return Object.values((d.query || {}).pages || {})
        .filter(function (p) { return norm(p.title).indexOf(norm(clean)) >= 0; })   // evita carro errado
        .sort(function (a, b) { return a.index - b.index; }).slice(0, 6)
        .map(function (p) {
          var i = p.imageinfo[0], m = i.extmetadata || {};
          return { src:i.thumburl, page:i.descriptionurl,
            credit: ((m.Artist || {}).value || 'Autor na página').replace(/<[^>]+>/g,'').trim() + ' · ' + ((m.LicenseShortName || {}).value || '') };
        });
    });
  }
  function photos(brandId, brand, model) {
    var key = brandId + '|' + model;
    if (!cache[key]) {
      var base = 'assets/images/' + brandId + '/' + slug(model) + '/';
      cache[key] = Promise.all([1,2,3,4,5,6].map(function (n) { return exists(base + n + '.jpg'); })).then(function (l) {
        l = l.filter(Boolean).map(function (src) { return { src:src }; });
        return l.length ? l : commons(brand, model);
      }).catch(function () { delete cache[key]; return []; });
    }
    return cache[key];
  }
  function logo(id) {
    var key = 'logo|' + id;
    if (!cache[key]) {
      var b = CarData.getBrand(id);
      cache[key] = exists('assets/logos/' + id + '.svg').then(function (local) {
        if (local) return local;
        return api('en.wikipedia.org', { action:'query', prop:'pageprops', redirects:1, titles: TITLES[id] || b.name }).then(function (d) {
          var q = Object.values(d.query.pages)[0].pageprops.wikibase_item;
          return api('www.wikidata.org', { action:'wbgetclaims', entity:q, property:'P154' });
        }).then(function (d) {
          var c = d.claims.P154;
          return c && 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(c[c.length-1].mainsnak.datavalue.value) + '?width=200';
        });
      }).catch(function () { return null; });
    }
    return cache[key];
  }
  function fill(el) {
    if (el.dataset.done) return;
    el.dataset.done = 1;
    if (el.dataset.logo) {
      logo(el.dataset.logo).then(function (url) {
        if (url) el.innerHTML = '<img src="' + url + '" alt="" style="width:100%;height:100%;object-fit:contain;background:#fff;border-radius:8px;padding:6px;box-sizing:border-box"/>';
      });
      return;
    }
    var p = el.dataset.ph.split('|'), n = +el.dataset.n;
    photos(p[0], p[1], p[2]).then(function (list) {
      var f = list[n];
      if (!f) { el.innerHTML = n ? '' : '<div style="padding:40px 8px;text-align:center;color:#777">Sem foto</div>'; return; }
      el.innerHTML = '<img src="' + esc(f.src) + '" alt="' + esc(p[1] + ' ' + p[2]) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover"/>' +
        (f.page ? '<a href="' + esc(f.page) + '" target="_blank" rel="noopener" style="position:absolute;bottom:0;right:0;max-width:100%;overflow:hidden;white-space:nowrap;font-size:9px;background:#000a;color:#fff;padding:2px 5px" onclick="event.stopPropagation()">' + esc(f.credit) + '</a>' : '');
    });
  }
  var orig = Logos.get.bind(Logos);
  Logos.get = function (id) { return '<div data-logo="' + id + '" style="width:100%;height:100%">' + orig(id) + '</div>'; };
  new MutationObserver(function () { document.querySelectorAll('[data-logo],[data-ph]').forEach(fill); })
    .observe(document.documentElement, { childList:true, subtree:true });
  return { slot: function (b, model, n) { return '<div data-ph="' + esc(b.id + '|' + b.name + '|' + model) + '" data-n="' + n + '" style="position:relative;width:100%;height:100%;min-height:150px"></div>'; } };
})();
