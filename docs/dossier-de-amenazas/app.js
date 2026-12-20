/* Dossier de Amenazas · lógica principal (pestañas, filtros, búsqueda, glosario y burbujas). */
(function(){
  var cases = Array.prototype.slice.call(document.querySelectorAll('#case-list .case'));
  var tools = Array.prototype.slice.call(document.querySelectorAll('#tool-list .tool'));
  var search = document.getElementById('search');
  var filters = document.getElementById('filters');
  var resultCount = document.getElementById('result-count');
  var emptyState = document.getElementById('empty-state');
  var toggleAll = document.getElementById('toggle-all');
  var statUpdated = document.getElementById('stat-updated');
  var activeCats = new Set();

  // ---------- Fecha de la última entrada ----------
  (function(){
    var MESES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    var fmt = function(d){ return d.getDate() + ' ' + MESES[d.getMonth()] + ' ' + d.getFullYear(); };
    var today = new Date();
    var maxDate = null;
    var sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    cases.concat(tools).forEach(function(el){
      var added = el.dataset.added;
      if (!added) return;
      var d = new Date(added + 'T00:00:00Z');
      if (isNaN(d.getTime())) return;
      if (!maxDate || d > maxDate) maxDate = d;
    });
    if (maxDate && statUpdated) statUpdated.textContent = fmt(maxDate);
  })();

  // Orden cronológico, de lo más reciente a lo más antiguo según el año del caso o de la herramienta.
  // A igualdad de año va primero lo último añadido al dossier; sin año conocido, al final.
  function newestFirst(a,b){
    var ya = parseInt(a.dataset.year,10) || 0, yb = parseInt(b.dataset.year,10) || 0;
    if (yb !== ya) return yb - ya;
    return (b.dataset.added || '').localeCompare(a.dataset.added || '');
  }
  var caseListEl = document.getElementById('case-list');
  cases.sort(newestFirst);
  cases.forEach(function(el){ caseListEl.appendChild(el); });
  var toolListEl = document.getElementById('tool-list');
  tools.sort(newestFirst);
  tools.forEach(function(el){ toolListEl.appendChild(el); });

  function applyFilters(){
    var q = search.value.trim().toLowerCase();
    var visible = 0;
    cases.forEach(function(el){
      var matchesText = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
      var matchesCat = activeCats.size === 0 || activeCats.has(el.dataset.cat);
      var show = matchesText && matchesCat && (!window.__onlyEss || el.dataset.ess === '1');
      el.hidden = !show;
      if (show) visible++;
    });
    resultCount.textContent = visible + (visible === 1 ? ' caso' : ' casos') + (cases.length !== visible ? ' de ' + cases.length : '');
    emptyState.style.display = visible === 0 ? 'block' : 'none';
  }

  search.addEventListener('input', applyFilters);
  var essBtn = document.getElementById('ess-toggle');
  if(essBtn) essBtn.addEventListener('click', function(){ window.__onlyEss = !window.__onlyEss; essBtn.setAttribute('aria-pressed', window.__onlyEss ? 'true' : 'false'); essBtn.style.background = window.__onlyEss ? 'var(--ink)' : ''; essBtn.style.color = window.__onlyEss ? 'var(--paper)' : ''; applyFilters(); });

  filters.querySelectorAll('.chip').forEach(function(chip){
    chip.addEventListener('click', function(){
      var cat = chip.dataset.cat;
      if (activeCats.has(cat)){
        activeCats.delete(cat);
        chip.classList.remove('active');
      } else {
        activeCats.add(cat);
        chip.classList.add('active');
      }
      applyFilters();
    });
  });

  toggleAll.addEventListener('click', function(){
    var opening = toggleAll.dataset.state === 'closed';
    cases.forEach(function(el){ if(!el.hidden) el.open = opening; });
    toggleAll.dataset.state = opening ? 'open' : 'closed';
    toggleAll.textContent = opening ? 'Colapsar todo' : 'Expandir todo';
  });

  applyFilters();

  // ---------- Herramientas: search + chips + expand ----------
  var searchTools = document.getElementById('search-tools');
  var filtersTools = document.getElementById('filters-tools');
  var toolsCount = document.getElementById('tools-count');
  var toolsEmpty = document.getElementById('tools-empty');
  var toggleAllTools = document.getElementById('toggle-all-tools');
  var activeToolCats = new Set();
  var activePrice = null;
  function priceOk(el){
    if (!activePrice) return true;
    var p = el.dataset.price;
    return activePrice === 'free' ? (p === 'free' || p === 'freemium') : p === activePrice;
  }

  function applyToolFilters(){
    var q = searchTools.value.trim().toLowerCase();
    var visible = 0;
    tools.forEach(function(el){
      var show = (!q || el.textContent.toLowerCase().indexOf(q) !== -1) &&
                 (activeToolCats.size === 0 || activeToolCats.has(el.dataset.cat)) && priceOk(el);
      el.hidden = !show;
      if (show) visible++;
    });
    toolsCount.textContent = visible + (visible === 1 ? ' herramienta' : ' herramientas') + (tools.length !== visible ? ' de ' + tools.length : '');
    toolsEmpty.style.display = visible === 0 ? 'block' : 'none';
  }
  searchTools.addEventListener('input', applyToolFilters);
  filtersTools.querySelectorAll('.chip').forEach(function(chip){
    chip.addEventListener('click', function(){
      var cat = chip.dataset.cat;
      if (activeToolCats.has(cat)){ activeToolCats.delete(cat); chip.classList.remove('active'); }
      else { activeToolCats.add(cat); chip.classList.add('active'); }
      applyToolFilters();
    });
  });
  document.querySelectorAll('#filters-price .chip').forEach(function(chip){
    chip.addEventListener('click', function(){
      var p = chip.dataset.price;
      activePrice = activePrice === p ? null : p;
      document.querySelectorAll('#filters-price .chip').forEach(function(c){ c.classList.toggle('active', c.dataset.price === activePrice); });
      applyToolFilters();
    });
  });
  toggleAllTools.addEventListener('click', function(){
    var opening = toggleAllTools.dataset.state === 'closed';
    tools.forEach(function(el){ if(!el.hidden) el.open = opening; });
    toggleAllTools.dataset.state = opening ? 'open' : 'closed';
    toggleAllTools.textContent = opening ? 'Colapsar todo' : 'Expandir todo';
  });
  applyToolFilters();

  // ---------- Tabs ----------
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll('.tab-btn'));
  var views = Array.prototype.slice.call(document.querySelectorAll('.view'));
  function showView(name){
    tabBtns.forEach(function(b){
      var on = b.dataset.view === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    views.forEach(function(v){ v.hidden = v.dataset.view !== name; });
    try { localStorage.setItem('dossier-view', name); } catch(e){}
  }
  tabBtns.forEach(function(b){ b.addEventListener('click', function(){ showView(b.dataset.view); }); });
  document.getElementById('tab-count-ataques').textContent = cases.length;
  document.getElementById('tab-count-herramientas').textContent = tools.length;
  var statTools = document.getElementById('stat-tools');
  if (statTools) statTools.textContent = tools.length;
  try {
    var savedView = localStorage.getItem('dossier-view');
    if (savedView && document.getElementById('view-' + savedView)) showView(savedView);
  } catch(e){}

  // ---------- Clickable jargon glossary ----------
  var GLOSSARY = window.__GLOSSARY || [];

  // ---------- Glosario view: alphabetical list + search ----------
  (function(){
    var listEl = document.getElementById('glosario-list');
    var searchEl = document.getElementById('search-glosario');
    var countEl = document.getElementById('glosario-count');
    var emptyEl = document.getElementById('glosario-empty');
    var norm = function(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
    var alpha = GLOSSARY.slice().sort(function(a,b){ return norm(a.p).localeCompare(norm(b.p), 'es'); });
    document.getElementById('tab-count-glosario').textContent = alpha.length;
    var statTerms = document.getElementById('stat-terms');
    if (statTerms) statTerms.textContent = alpha.length;

    var groups = {}, order = [];
    var weekAgo = Date.now() - 7*24*60*60*1000;
    var isNew = function(t){ return t.a && new Date(t.a + 'T00:00:00Z').getTime() >= weekAgo; };
    var fresh = alpha.filter(isNew).sort(function(x,y){ return (y.a).localeCompare(x.a) || norm(x.p).localeCompare(norm(y.p), 'es'); });
    if (fresh.length){ groups['Nuevos esta semana'] = fresh; order.push('Nuevos esta semana'); }
    alpha.forEach(function(t){
      if (isNew(t)) return;
      var first = norm(t.p).charAt(0);
      var letter = /[a-z]/.test(first) ? first.toUpperCase() : '0–9';
      if (!groups[letter]){ groups[letter] = []; order.push(letter); }
      groups[letter].push(t);
    });

    var rows = [];
    order.forEach(function(letter){
      var section = document.createElement('div');
      section.className = 'term-group';
      var h = document.createElement('p');
      h.className = 'gcat';
      h.textContent = letter;
      var dl = document.createElement('dl');
      dl.className = 'glist';
      groups[letter].forEach(function(t){
        var row = document.createElement('div');
        row.className = 'gterm';
        var dt = document.createElement('dt');
        dt.textContent = t.p;
        var dd = document.createElement('dd');
        dd.textContent = t.def;
        row.appendChild(dt);
        row.appendChild(dd);
        dl.appendChild(row);
        rows.push({el:row, text:norm(t.p + ' ' + t.def)});
      });
      section.appendChild(h);
      section.appendChild(dl);
      listEl.appendChild(section);
    });

    function filterGlosario(){
      var q = norm(searchEl.value.trim());
      var visible = 0;
      rows.forEach(function(r){
        var show = !q || r.text.indexOf(q) !== -1;
        r.el.hidden = !show;
        if (show) visible++;
      });
      listEl.querySelectorAll('.term-group').forEach(function(g){
        g.hidden = !g.querySelector('.gterm:not([hidden])');
      });
      countEl.textContent = visible + (visible === 1 ? ' término' : ' términos') + (visible !== rows.length ? ' de ' + rows.length : '');
      emptyEl.style.display = visible === 0 ? 'block' : 'none';
      listEl.style.display = visible === 0 ? 'none' : '';
    }
    searchEl.addEventListener('input', filterGlosario);
    filterGlosario();
  })();

  var termTooltip = document.getElementById('term-tooltip');
  var termTooltipTerm = document.getElementById('term-tooltip-term');
  var termTooltipDef = document.getElementById('term-tooltip-def');
  var activeTermBtn = null;

  function escapeRegex(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  // Plain \b word-boundary (not Unicode lookbehind) on purpose: every glossary
  // term starts/ends in a plain ASCII letter, so \b is correct here and works
  // on every browser, including older Safari where lookbehind support is spotty.
  var sortedGlossary = GLOSSARY.slice().sort(function(a,b){ return b.p.length - a.p.length; });
  var termRegex = new RegExp(
    '\\b(' + sortedGlossary.map(function(t){ return escapeRegex(t.p); }).join('|') + ')\\b',
    'gi'
  );
  var defByKey = {};
  GLOSSARY.forEach(function(t){ defByKey[t.p.toLowerCase()] = t; });

  function annotateParagraph(p, usedInCard){
    var walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node){
        var parent = node.parentElement;
        while (parent && parent !== p){
          if (parent.tagName === 'CODE' || parent.tagName === 'A' || parent.classList.contains('term')) return NodeFilter.FILTER_REJECT;
          parent = parent.parentElement;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var textNodes = [];
    var n;
    while ((n = walker.nextNode())) textNodes.push(n);

    textNodes.forEach(function(node){
      var text = node.nodeValue;
      termRegex.lastIndex = 0;
      var match, lastIndex = 0, frag = null;
      while ((match = termRegex.exec(text))){
        var key = match[1].toLowerCase();
        if (usedInCard.has(key)) continue;
        if (!frag) frag = document.createDocumentFragment();
        frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'term';
        btn.dataset.term = key;
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = match[1];
        frag.appendChild(btn);
        lastIndex = match.index + match[1].length;
        usedInCard.add(key);
      }
      if (frag){
        frag.appendChild(document.createTextNode(text.slice(lastIndex)));
        node.parentNode.replaceChild(frag, node);
      }
    });
  }

  cases.concat(tools).forEach(function(caseEl){
    var usedInCard = new Set();
    caseEl.querySelectorAll('.case-body .field p:not(.field-label)').forEach(function(p){
      annotateParagraph(p, usedInCard);
    });
  });

  function hideTooltip(){
    termTooltip.hidden = true;
    if (activeTermBtn){ activeTermBtn.setAttribute('aria-expanded', 'false'); activeTermBtn = null; }
  }

  function showTooltip(btn){
    var entry = defByKey[btn.dataset.term];
    if (!entry) return;
    termTooltipTerm.textContent = entry.p;
    termTooltipDef.textContent = entry.def;
    termTooltip.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    activeTermBtn = btn;

    var rect = btn.getBoundingClientRect();
    var margin = 12;
    termTooltip.style.left = '0px'; termTooltip.style.top = '0px'; // reset before measuring
    var tw = termTooltip.offsetWidth, th = termTooltip.offsetHeight;

    var left = rect.left + rect.width / 2 - tw / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - tw - margin));

    var showBelow = rect.top < th + 20;
    var top = showBelow ? rect.bottom + 10 : rect.top - th - 10;
    termTooltip.dataset.side = showBelow ? 'bottom' : 'top';

    termTooltip.style.left = left + 'px';
    termTooltip.style.top = top + 'px';

    var arrow = termTooltip.querySelector('.term-tooltip-arrow');
    var arrowLeft = Math.max(10, Math.min(rect.left + rect.width / 2 - left - 4, tw - 18));
    arrow.style.left = arrowLeft + 'px';
  }

  document.addEventListener('click', function(e){
    var btn = e.target.closest ? e.target.closest('.term') : null;
    if (btn){
      if (activeTermBtn === btn){ hideTooltip(); return; }
      showTooltip(btn);
      return;
    }
    if (!e.target.closest('#term-tooltip')) hideTooltip();
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') hideTooltip(); });
  window.addEventListener('scroll', hideTooltip, {passive:true});
  window.addEventListener('resize', hideTooltip);
})();
