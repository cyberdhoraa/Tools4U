(function(){
  const loadFragment = async (path, targetId) => {
    try{
      const res = await fetch(path,{cache:'no-cache'});
      const html = await res.text();
      const target = document.getElementById(targetId);
      if(target){ target.innerHTML = html; }
      if(path.endsWith('header.html')){ wireHeaderSearch(); }
    }catch(e){ console.error('Failed to load', path, e); }
  };

  const wireHeaderSearch = () => {
    const form = document.getElementById('sitewideSearchForm');
    const input = document.getElementById('sitewideSearch');
    if(!form || !input) return;
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const q = (input.value||'').trim();
      if(!q) return;
      const hereIsIndex = /index\.html?$/.test(location.pathname) || location.pathname==='/' || location.pathname==='';
      if(hereIsIndex){
        const evt = new CustomEvent('tools4u:search', {detail:{q}});
        window.dispatchEvent(evt);
      }else{
        location.href = `/index.html?q=${encodeURIComponent(q)}`;
      }
    });
  };

  document.addEventListener('DOMContentLoaded', ()=>{
    loadFragment('/header.html','site-header');
    loadFragment('/footer.html','site-footer');
  });
})();
