// Ficha (Wikipédia) e histórico de modelos (Wikidata), buscados na hora para qualquer carro.
var Info = (function () {
  function get(url) { return fetch(url).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  function wiki(p) { return get('https://en.wikipedia.org/w/api.php?format=json&origin=*&' + new URLSearchParams(p)); }
  function norm(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,''); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function clean(v) {
    v = v.replace(/<!--[\s\S]*?-->|<ref[^>]*\/>|<ref[\s\S]*?<\/ref>/g,'')
      .replace(/\{\{(?:convert|cvt)\|([^|}]+)\|([^|}]+)[^}]*\}\}/gi,'$1 $2')
      .replace(/\{\{(?:unbulleted list|ubl|plainlist|flatlist)\|?/gi,'');
    for (var i = 0; i < 3; i++) v = v.replace(/\{\{[^{}]*\}\}/g,'');
    return v.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g,'$1').replace(/<[^>]+>|'{2,}|\{\{|\}\}|&nbsp;/g,' ')
      .replace(/\s*[*|]\s*/g,' • ').replace(/^[\s•]+|[\s•]+$/g,'').slice(0,180);
  }
  var FIELDS = { production:'Produção', engine:'Motor (Wikipédia)', transmission:'Câmbio (Wikipédia)', layout:'Configuração',
    wheelbase:'Entre-eixos', length:'Comprimento', width:'Largura', height:'Altura', weight:'Peso (Wikipédia)', designer:'Design' };
  function sheet(brand, model) {
    var grid = document.querySelector('#modal-body .spec-grid'), name = model.replace(/\(.*?\)|Classic/g,'').trim();
    if (!grid) return;
    wiki({ action:'query', list:'search', srsearch: brand + ' ' + name, srlimit:5 }).then(function (d) {
      var hit = d.query.search.find(function (p) { return norm(p.title).indexOf(norm(name)) >= 0; });
      if (!hit) return;
      return wiki({ action:'parse', page:hit.title, prop:'wikitext', section:0, redirects:1 }).then(function (p) {
        var text = p.parse.wikitext['*'], html = '';
        Object.keys(FIELDS).forEach(function (k) {
          var m = text.match(new RegExp('\\n\\s*\\|\\s*' + k + '\\s*=([\\s\\S]*?)(?=\\n\\s*\\|\\s*[a-z_0-9 ]+=|\\n\\}\\})','i'));
          var v = m && clean(m[1]);
          if (v) html += '<div class="spec-box"><div class="spec-label">' + FIELDS[k] + '</div><div class="spec-value">' + esc(v) + '</div></div>';
        });
        grid.insertAdjacentHTML('beforeend', html);
        grid.insertAdjacentHTML('afterend', '<p><a target="_blank" rel="noopener" style="color:#888" href="https://en.wikipedia.org/wiki/' + encodeURIComponent(hit.title) + '">Fonte: Wikipédia, ' + esc(hit.title) + ' (CC BY-SA)</a></p>');
      });
    }).catch(function () {});
  }
  var TITLES = { ford:'Ford Motor Company', tesla:'Tesla, Inc.', jaguar:'Jaguar Cars' };
  var cache = {};
  function history(brand) {
    if (!cache[brand.id]) cache[brand.id] = wiki({ action:'query', prop:'pageprops', redirects:1, titles: TITLES[brand.id] || brand.name }).then(function (d) {
      var q = Object.values(d.query.pages)[0].pageprops.wikibase_item;
      var sparql = 'SELECT ?mLabel (MIN(YEAR(?d)) AS ?y) WHERE { ?m wdt:P176|wdt:P1716 wd:' + q + '; wdt:P31 ?t; wdt:P571|wdt:P729|wdt:P5204 ?d. ' +
        'VALUES ?t { wd:Q3231690 wd:Q59773381 wd:Q850270 } SERVICE wikibase:label { bd:serviceParam wikibase:language "pt,en". } } GROUP BY ?mLabel';
      return get('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(sparql));
    }).then(function (d) {
      return d.results.bindings.map(function (b) {
        var n = b.mLabel.value.replace(new RegExp('^' + brand.name + '\\s+','i'),'');
        return { name:n, year:+b.y.value, extra:true };
      }).filter(function (m) { return m.year <= 2027 && !/^Q\d+$/.test(m.name); });
    }).catch(function () { delete cache[brand.id]; return []; });
    return cache[brand.id];
  }
  function merge(list, extra) {
    var seen = {};
    list.forEach(function (m) { seen[norm(m.name)] = 1; });
    return list.concat(extra.filter(function (m) { var k = norm(m.name); return seen[k] ? false : (seen[k] = 1); }));
  }
  return { sheet:sheet, history:history, merge:merge };
})();
