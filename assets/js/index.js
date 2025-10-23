(function(){
  const qs = (sel, root=document) => root.querySelector(sel);
  const qsa = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  function createToolCard(tool){
    const a = document.createElement('a');
    a.href = `/tools/${tool.file}`;
    a.className = 'list-group-item list-group-item-action d-flex align-items-center gap-2';
    a.innerHTML = `<i class="fa-regular fa-circle-check text-success"></i><span>${tool.name}</span>`;
    return a;
  }

  function renderCategories(data, container){
    container.innerHTML = '';
    data.forEach(cat => {
      const section = document.createElement('section');
      section.id = cat.id;
      section.className = 'category';

      const header = document.createElement('div');
      header.className = 'd-flex align-items-center justify-content-between mb-2';
      header.innerHTML = `
        <h3 class="h4 mb-0"><i class="fa-solid ${cat.icon} text-primary me-2"></i>${cat.title}</h3>
        <span class="badge rounded-pill text-bg-light border badge-cat">${cat.tools.length} tools</span>
      `;

      const card = document.createElement('div');
      card.className = 'card tool-card mb-4';

      const body = document.createElement('div');
      body.className = 'card-body';

      const list = document.createElement('div');
      list.className = 'list-group list-group-flush';

      cat.tools.forEach(t => list.appendChild(createToolCard(t)));

      body.appendChild(list);
      card.appendChild(body);

      // Inline ad after list
      const ad = document.createElement('div');
      ad.className = 'ad-slot ad-inline my-3 text-center p-3 bg-white border rounded';
      ad.innerHTML = '<div class="small text-secondary">Ad space</div>';

      section.appendChild(header);
      section.appendChild(card);
      section.appendChild(ad);

      container.appendChild(section);
    });
  }

  function filterTools(query){
    const q = query.toLowerCase();
    const filtered = window.TOOLS_DATA.map(cat => ({
      ...cat,
      tools: cat.tools.filter(t => t.name.toLowerCase().includes(q) || t.slug.includes(q))
    })).filter(cat => cat.tools.length > 0);
    return filtered;
  }

  function applySearchFromURL(){
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if(q){
      const input = document.getElementById('mainSearch');
      if(input) input.value = q;
      performSearch(q);
    }
  }

  function performSearch(q){
    const container = document.getElementById('tools-sections');
    if(!container) return;
    if(!q){ renderCategories(window.TOOLS_DATA, container); return; }
    const filtered = filterTools(q);
    renderCategories(filtered, container);
    const empty = filtered.length === 0;
    const noRes = document.getElementById('no-results');
    if(noRes){ noRes.classList.toggle('d-none', !empty); }
  }

  window.addEventListener('tools4u:search', (e)=> performSearch(e.detail.q));

  document.addEventListener('DOMContentLoaded', ()=>{
    const container = document.getElementById('tools-sections');
    renderCategories(window.TOOLS_DATA, container);

    const form = document.getElementById('mainSearchForm');
    const input = document.getElementById('mainSearch');
    if(form && input){
      form.addEventListener('submit', (e)=>{ e.preventDefault(); performSearch(input.value.trim()); });
    }

    applySearchFromURL();
  });
})();
