/* Fharm theme JS — minimal, no dependencies */
(function () {
  'use strict';

  // Mobile menu toggle
  var toggle = document.querySelector('[data-mobile-toggle]');
  var nav = document.getElementById('SiteNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Product gallery thumbnails
  var mainMedia = document.querySelector('[data-product-media]');
  var thumbs = document.querySelectorAll('[data-thumb]');
  if (mainMedia && thumbs.length) {
    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var url = thumb.getAttribute('data-media-url');
        if (!url) return;
        var img = mainMedia.querySelector('img');
        if (img) img.src = url;
        thumbs.forEach(function (t) { t.classList.remove('is-active'); });
        thumb.classList.add('is-active');
      });
    });
  }

  // Quantity steppers
  document.querySelectorAll('.quantity').forEach(function (group) {
    var input = group.querySelector('input[type="number"]');
    var minus = group.querySelector('[data-qty-minus]');
    var plus = group.querySelector('[data-qty-plus]');
    if (!input) return;
    if (minus) minus.addEventListener('click', function () {
      var v = parseInt(input.value, 10) || 1;
      input.value = Math.max(parseInt(input.min || '1', 10), v - 1);
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
    if (plus) plus.addEventListener('click', function () {
      var v = parseInt(input.value, 10) || 1;
      input.value = v + 1;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });
})();
