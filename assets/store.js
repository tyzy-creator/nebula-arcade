// Nebula Arcade store switch. STORE_URL is the address of the store (the Cloudflare Worker), e.g.
// "https://nebula-arcade-store.<name>.workers.dev". While it's empty the buy buttons stay hidden and "Get it on
// Discord" shows, like before. Add ?store=preview to a page address to see the store parts anyway.
(function () {
  var STORE_URL = 'https://nebula-store.nebula-b15.workers.dev';
  // LIVE: false while Stripe is in test mode, so only people with a ?store=preview link see the buy buttons
  // (a test card would otherwise give anyone a real role). Set it to true after switching Stripe to live.
  var LIVE = false;
  var preview = /[?&]store=preview\b/.test(location.search);
  var on = (!!STORE_URL && LIVE) || preview;
  document.documentElement.classList.toggle('store-on', on);
  var base = STORE_URL.replace(/\/+$/, '');
  function apply() {
    document.querySelectorAll('.store-only').forEach(function (el) { el.hidden = !on; });
    document.querySelectorAll('.store-off').forEach(function (el) { el.hidden = on; });
    document.querySelectorAll('[data-buy]').forEach(function (a) {
      a.href = base ? base + '/buy?item=' + encodeURIComponent(a.getAttribute('data-buy')) : '#get';
      if (!base) a.addEventListener('click', function (e) { e.preventDefault(); alert('The store opens soon. This is a preview.'); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
