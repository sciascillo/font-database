// Font Database - prova e download gratuito.
// Akiba Brawlers: proprietario e designer sciascillo - Francesco Maria Mongelli.
// Citazione obbligatoria ogni volta che il font viene usato.
(function () {
  var tryText = document.getElementById('try-text');
  var tryOutput = document.getElementById('try-output');
  var trySize = document.getElementById('try-size');
  var sizeVal = document.getElementById('size-val');
  var preview = document.getElementById('preview');

  function updateTry() {
    tryOutput.textContent = tryText.value || 'Akiba Brawlers';
    tryOutput.style.fontSize = trySize.value + 'px';
    sizeVal.textContent = trySize.value + 'px';
  }
  tryText.addEventListener('input', updateTry);
  trySize.addEventListener('input', updateTry);
  updateTry();

  document.getElementById('toggle-bg').addEventListener('click', function () {
    preview.classList.toggle('dark');
    tryOutput.classList.toggle('dark');
    this.textContent = preview.classList.contains('dark') ? 'Sfondo chiaro' : 'Sfondo scuro';
  });

  function download(name) {
    var b64 = window.FONT_DOWNLOADS && window.FONT_DOWNLOADS[name];
    if (!b64) { alert('File non disponibile: ' + name); return; }
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var type = name.endsWith('.zip') ? 'application/zip' : 'font/ttf';
    var url = URL.createObjectURL(new Blob([bytes], { type: type }));
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  document.querySelectorAll('[data-download]').forEach(function (btn) {
    btn.addEventListener('click', function () { download(btn.getAttribute('data-download')); });
  });

  document.getElementById('copy-credit').addEventListener('click', function () {
    var text = document.getElementById('credit-text').textContent;
    var btn = this;
    function done() { btn.textContent = 'Citazione copiata ✓'; setTimeout(function () { btn.textContent = 'Copia citazione'; }, 2000); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, done);
    } else { done(); }
  });

  var search = document.getElementById('search');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.font-card'));
  var noResults = document.getElementById('no-results');
  var count = document.getElementById('count');
  var activeCat = 'all';
  function filter() {
    var q = search.value.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var okName = !q || card.getAttribute('data-name').indexOf(q) !== -1;
      var okCat = activeCat === 'all' || card.getAttribute('data-cats').split(' ').indexOf(activeCat) !== -1;
      var show = okName && okCat;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    noResults.hidden = visible !== 0;
    count.textContent = visible + (visible === 1 ? ' font' : ' font');
  }
  search.addEventListener('input', filter);
  document.querySelectorAll('.cat').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.cat').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeCat = btn.getAttribute('data-cat');
      filter();
    });
  });
})();
