// Poster lightbox: clicking a poster shows the full plate first;
// a button below the image leads to the paper's DOI record on Zenodo.
(function () {
  var overlay = document.createElement('div');
  overlay.className = 'poster-lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Poster preview');
  overlay.hidden = true;
  overlay.innerHTML =
    '<figure class="poster-lightbox-figure">' +
    '<img class="poster-lightbox-img" alt="">' +
    '<figcaption class="poster-lightbox-caption"></figcaption>' +
    '<div class="poster-lightbox-actions">' +
    '<a class="poster-lightbox-paper" target="_blank" rel="noopener">Read the paper on Zenodo</a>' +
    '<button type="button" class="poster-lightbox-close">Close</button>' +
    '</div></figure>';
  document.body.appendChild(overlay);

  var img = overlay.querySelector('.poster-lightbox-img');
  var caption = overlay.querySelector('.poster-lightbox-caption');
  var paper = overlay.querySelector('.poster-lightbox-paper');
  var closeBtn = overlay.querySelector('.poster-lightbox-close');
  var lastFocus = null;

  function open(link, image) {
    lastFocus = document.activeElement;
    img.src = image.currentSrc || image.src;
    img.alt = image.alt || '';
    var label = link.querySelector('span');
    caption.textContent = label ? label.textContent.trim() : (image.alt || '');
    paper.href = link.href;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function close() {
    overlay.hidden = true;
    img.removeAttribute('src');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target.closest ? event.target.closest('a[href*="doi.org/10.5281/zenodo."]') : null;
    if (!link || link.classList.contains('poster-lightbox-paper')) return;
    var image = link.querySelector('img[src*="assets/poster-"]');
    if (!image) return; // plain DOI text links go straight to Zenodo
    event.preventDefault();
    open(link, image);
  });

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', function (event) {
    if (event.target === overlay) close();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !overlay.hidden) close();
  });
})();
