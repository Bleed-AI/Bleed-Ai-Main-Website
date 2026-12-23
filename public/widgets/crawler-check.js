// The box on /blog/does-chatgpt-read-your-website/. Asks /api/crawler-check and prints one line per crawler.
(function () {
  var box = document.getElementById('crawler-check'); if (!box || box.dataset.on) return; box.dataset.on = '1';
  var form = box.querySelector('[data-form]'), out = box.querySelector('[data-out]'), input = form.querySelector('input'), btn = form.querySelector('button'), busy = false;
  var tone = { good: '#1F7A4D', warn: '#B26A00', bad: '#C4161C' }, word = { good: 'Open', warn: 'Ask', bad: 'Shut' };
  function el(tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = text; return e; }
  var askedFor = { 'ChatGPT-User': 'OpenAI', 'Claude-User': '', 'Perplexity-User': 'Perplexity' };
  function verdict(b, browser, noFile) {
    var yes = noFile ? 'You have no robots.txt, so nothing there says no' : 'robots.txt says yes';
    if (b.robots === false && askedFor[b.bot]) return ['warn', 'Your robots.txt says no (' + b.rule + '), but ' + askedFor[b.bot] + ' says these visits may ignore it'];
    if (b.robots === false) return ['bad', 'Your robots.txt says no (' + b.rule + ')'];
    if (browser === 200 && [401, 403, 429].indexOf(b.status) > -1) return ['warn', yes + ', but the server refused our visit (' + b.status + ')'];
    if (b.robots === null) return ['warn', 'We could not read your robots.txt'];
    if (b.status !== 200) return ['warn', yes + ', our visit got ' + (b.status || 'no answer')];
    return ['good', yes + ', and the home page answered'];
  }
  function show(r) {
    out.textContent = '';
    if (!r || !r.ok) { out.appendChild(el('p', 'margin-top:14px;font-weight:600;color:' + tone.bad, (r && r.error) || 'The check did not go through. Try again.')); return; }
    var rows = r.bots.map(function (b) { return [b, verdict(b, r.browserStatus, r.robotsState === 'none')]; });
    var bad = rows.filter(function (x) { return x[1][0] !== 'good'; }).length;
    out.appendChild(el('p', 'margin:18px 0 8px;font-weight:650;font-size:17px', bad ? r.host + ': ' + bad + ' of ' + rows.length + ' need a look' : r.host + ': none of the ' + rows.length + ' was refused'));
    if (r.browserStatus !== 200) out.appendChild(el('p', 'margin:0 0 8px;font-size:14.5px', 'An ordinary visit from our server also got ' + r.browserStatus + ', so your site may be refusing our server and not the crawlers. The robots.txt answers still hold.'));
    var list = el('ul', 'list-style:none;margin:0;padding:0');
    rows.forEach(function (x) {
      var li = el('li', 'display:grid;grid-template-columns:54px 1fr;gap:12px;padding:9px 0;border-top:1px solid #D9D4C8;font-size:15px;line-height:1.4');
      li.appendChild(el('span', 'font-weight:700;color:' + tone[x[1][0]], word[x[1][0]]));
      var d = el('span'); d.appendChild(el('b', '', x[0].bot)); d.appendChild(el('span', 'color:#5B5B66', '  ' + x[0].company + ', ' + x[0].job)); d.appendChild(el('span', 'display:block', x[1][1])); li.appendChild(d); list.appendChild(li);
    });
    out.appendChild(list);
    out.appendChild(el('p', 'margin:12px 0 0;font-size:13.5px;color:#5B5B66', '"Ask" is a question for whoever runs your site. Some firewalls refuse our imitation and still let the real crawler in. We only visit the home page.'));
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); if (busy) return; var d = input.value.trim(); if (!d) { input.focus(); return; }
    busy = true; btn.textContent = 'Checking'; btn.style.opacity = '.6'; out.textContent = '';
    fetch('/api/crawler-check?domain=' + encodeURIComponent(d)).then(function (r) { return r.json(); }).then(show).catch(function () { show(null); }).then(function () { busy = false; btn.textContent = 'Check'; btn.style.opacity = '1'; });
  });
})();
