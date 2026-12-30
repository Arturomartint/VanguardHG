(function () {
  const el = document.getElementById('site-cta');
  if (!el) return;

  // Copy comes from content/shared.json via data attributes (editable in Pages CMS).
  const heading = el.dataset.heading || 'Ready to get started?';
  const text    = el.dataset.text    || 'Connect with our team to discuss your healthcare workforce needs. We respond within one business day.';

  el.innerHTML = `
    <section class="cta-banner" aria-labelledby="cta-heading">
      <div class="cta-dots-bg" aria-hidden="true"></div>
      <div class="container cta-banner-inner">
        <h2 id="cta-heading">${heading}</h2>
        <p>${text}</p>
        <div class="cta-banner-actions">
          <div class="cta-ring-wrap">
            <div class="cta-ring-spin" aria-hidden="true"></div>
            <div class="cta-ring-inner">
              <a href="request.html" class="cta-ring-btn">Request a Service</a>
            </div>
          </div>
          <a href="work-with-us.html" class="btn btn-outline">Work With Us</a>
        </div>
      </div>
    </section>
  `;
})();
