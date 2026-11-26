// Baidu Tongji (百度统计). base.html includes this file only when the server sets BAIDU_TONGJI_ID.
window._hmt = window._hmt || [];
(() => {
  const id = document.querySelector('meta[name="baidu-tongji"]')?.content;
  if (!id) return;
  // Count each page view once, ourselves: the map page's views live after "#", e.g. /#/stall/s044 -> /stall/s044.
  // (Baidu's automatic page view would count a shared stall link twice.)
  const path = location.hash.startsWith('#/') ? location.hash.slice(1) : location.pathname;
  window._hmt.push(['_setAutoPageview', false], ['_trackPageview', path]);
  const s = document.createElement('script');
  s.src = `https://hm.baidu.com/hm.js?${id}`;
  s.async = true;
  document.head.append(s);
})();
