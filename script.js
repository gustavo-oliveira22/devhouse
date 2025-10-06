
// theme + search
(function(){
  const html = document.documentElement;
  const key = 'devlib-theme';
  const saved = localStorage.getItem(key) || 'dark';
  html.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');

  function updateToggleVisual(){
    const btn = document.querySelector('.toggle');
    if(!btn) return;
    const isDark = html.getAttribute('data-theme') === 'dark';
    btn.innerHTML = (isDark ? '<img src="assets/moon.svg" style="height:18px;opacity:0.9;margin-right:6px"/> Tema escuro' : '<img src="assets/sun.svg" style="height:18px;opacity:0.95;margin-right:6px"/> Tema claro');
  }

  window.toggleTheme = function(){
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem(key, next);
    updateToggleVisual();
  };

  document.addEventListener('DOMContentLoaded', ()=>{
    updateToggleVisual();

    // small progressive enhancement for search on courses page
    const search = document.getElementById('course-search');
    if(search){
      search.addEventListener('input', ()=>{
        const q = search.value.trim().toLowerCase();
        document.querySelectorAll('.card').forEach(card=>{
          const t = (card.textContent||'').toLowerCase();
          card.style.display = q === '' || t.includes(q) ? '' : 'none';
        });
      });
    }
  });
})();


// page transition: fade out on link click, fade in on load
document.addEventListener('DOMContentLoaded', function(){
  document.documentElement.classList.remove('page-fade-out');
  document.querySelectorAll('.fade-enter').forEach(el=>setTimeout(()=>el.classList.add('show'),40));
  // fade-out for internal links
  document.querySelectorAll('a').forEach(a=>{
    const href = a.getAttribute('href') || '';
    if(href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('http')) return;
    a.addEventListener('click', function(e){
      e.preventDefault();
      const url = this.getAttribute('href');
      document.documentElement.classList.add('page-fade-out');
      setTimeout(()=> window.location = url, 260);
    });
  });
});
