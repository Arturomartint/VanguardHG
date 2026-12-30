(function () {
  const el = document.getElementById('site-page-hero');
  if (!el) return;

  // Text from data-* attributes (edited in Pages CMS) is escaped before it goes into innerHTML.
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const crumb    = esc(el.dataset.crumb    || '');
  const title    = esc(el.dataset.title    || '');
  const subtitle = esc(el.dataset.subtitle || '');

  el.innerHTML = `
    <div class="page-hero">
      <div class="page-hero-content container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          <span class="breadcrumb-sep" aria-hidden="true">/</span>
          <span>${crumb}</span>
        </nav>
        <h1>${title}</h1>
        ${subtitle ? `<p>${subtitle}</p>` : ''}
      </div>
    </div>
  `;
})();
