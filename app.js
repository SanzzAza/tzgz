
const BASE = "https://api.sanzzxd.indevs.in";

async function loadStats() {
  try {
    const res = await fetch(BASE + '/stats');
    if (!res.ok) return;
    const stats = await res.json();
    
    document.getElementById('stat-total-hits').textContent = (stats.total_hits || 0).toLocaleString();
    document.getElementById('stat-visitors').textContent = (stats.unique_visitors || 0).toLocaleString();
    
    if (stats.hits_by_group && Object.keys(stats.hits_by_group).length > 0) {
      const filteredGroups = Object.entries(stats.hits_by_group)
        .filter(([path]) => path !== '/favicon.ico' && !path.startsWith('/stats'))
        .sort((a, b) => b[1] - a[1]);
      if (filteredGroups.length > 0) {
        document.getElementById('stat-top-endpoint').textContent = filteredGroups[0][0];
      }
    }
    
    if (stats.hits_by_method && Object.keys(stats.hits_by_method).length > 0) {
      const topMethod = Object.entries(stats.hits_by_method).sort((a, b) => b[1] - a[1])[0];
      document.getElementById('stat-top-method').textContent = topMethod[0];
    }
  } catch (err) {
    console.error('Failed to load stats', err);
  }
}

// ═══════════════════════════════════════════════════════════════════════
// PROVIDER CONFIG — To add a new API, just add an entry here!
// ═══════════════════════════════════════════════════════════════════════
const PROVIDERS = [
  {
    id: 'melolo', name: 'Melolo Short Drama', color: '#3b82f6', badge: 'VIDEO', category: 'Short Drama API',
    endpoints: [
      { id: 'search', path: '/melolo/search', desc: 'Search', fields: [
        { name: 'q', label: 'query', required: true, value: 'cinta' },
        { name: 'result', label: 'result', type: 'number', value: '10' },
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'home', path: '/melolo/home', desc: 'Homepage', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'populer', path: '/melolo/populer', desc: 'Trending', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'new', path: '/melolo/new', desc: 'Latest', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'detail', path: '/melolo/detail', desc: 'Detail', pathParam: true, fields: [
        { name: 'id', label: 'id', required: true, value: '7604805998028524597' }
      ]},
      { id: 'stream', path: '/melolo/stream', desc: 'Stream', pathParam: true, fields: [
        { name: 'id', label: 'id', required: true, value: '7605082003200805893' }
      ]}
    ]
  },
  {
    id: 'meloshort', name: 'Meloshort Short Drama', color: '#ec4899', badge: 'VIDEO', category: 'Short Drama API',
    endpoints: [
      { id: 'home', path: '/meloshort/home', desc: 'Homepage', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'populer', path: '/meloshort/populer', desc: 'Trending', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'new', path: '/meloshort/new', desc: 'Latest', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'search', path: '/meloshort/search', desc: 'Search', fields: [
        { name: 'query', label: 'query', required: true, value: 'cinta' },
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'detail', path: '/meloshort/detail', desc: 'Detail', fields: [
        { name: 'dramaId', label: 'dramaId', required: true, value: '68fb509fcfb66cb496173efd' }
      ]},
      { id: 'stream', path: '/meloshort/stream', desc: 'Stream', fields: [
        { name: 'dramaId', label: 'dramaId', required: true, value: '68fb509fcfb66cb496173efd' },
        { name: 'episodeId', label: 'episodeId', required: true, value: '68fb50a1cfb66cb496173efe' }
      ]}
    ]
  },
  {
    id: 'goodshort', name: 'GoodShort Short Drama', color: '#10b981', badge: 'VIDEO', category: 'Short Drama API',
    endpoints: [
      { id: 'home', path: '/goodshort/home', desc: 'Homepage', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'populer', path: '/goodshort/populer', desc: 'Trending', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'new', path: '/goodshort/new', desc: 'Latest', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'nav', path: '/goodshort/nav', desc: 'Categories', fields: [] },
      { id: 'search', path: '/goodshort/search', desc: 'Search', fields: [
        { name: 'query', label: 'query', required: true, value: 'SISTEM' },
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'detail', path: '/goodshort/detail', desc: 'Detail', fields: [
        { name: 'bookId', label: 'bookId', required: true, value: '31001293031' }
      ]},
      { id: 'stream', path: '/goodshort/stream', desc: 'Chapters', fields: [
        { name: 'bookId', label: 'bookId', required: true, value: '31001020259' }
      ]}
    ]
  },
  {
    id: 'dramawave', name: 'DramaWave Short Drama', color: '#8b5cf6', badge: 'VIDEO', category: 'Short Drama API',
    endpoints: [
      { id: 'home', path: '/dramawave/home', desc: 'Homepage', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'new', path: '/dramawave/new', desc: 'Latest', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'populer', path: '/dramawave/populer', desc: 'Trending', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'search', path: '/dramawave/search', desc: 'Search', fields: [
        { name: 'q', label: 'query', required: true, value: 'cinta' },
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'detail', path: '/dramawave/detail', desc: 'Detail', fields: [
        { name: 'id', label: 'id', required: true, value: 'jYV3ctG1s0' }
      ]},
      { id: 'stream', path: '/dramawave/stream', desc: 'Stream', fields: [
        { name: 'dramaId', label: 'dramaId', required: true, value: 'jYV3ctG1s0' },
        { name: 'episode', label: 'episode', required: true, type: 'number', value: '1' }
      ]}
    ]
  },
  {
    id: 'reelshort', name: 'ReelShort Short Drama', color: '#f59e0b', badge: 'VIDEO', category: 'Short Drama API',
    endpoints: [
      { id: 'home', path: '/reelshort/home', desc: 'Homepage', fields: [] },
      { id: 'populer', path: '/reelshort/populer', desc: 'Trending', fields: [] },
      { id: 'new', path: '/reelshort/new', desc: 'Latest', fields: [] },
      { id: 'search', path: '/reelshort/search', desc: 'Search', fields: [
        { name: 'query', label: 'query', required: true, value: 'sistem' },
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'detail', path: '/reelshort/detail', desc: 'Detail', fields: [
        { name: 'bookId', label: 'bookId', required: true, value: '6912a740a243495b7d09ace2' }
      ]},
      { id: 'stream', path: '/reelshort/stream', desc: 'Stream', fields: [
        { name: 'bookId', label: 'bookId', required: true, value: '6912a740a243495b7d09ace2' },
        { name: 'chapterId', label: 'chapterId', required: true, value: 'sfe7zypnx6' }
      ]}
    ]
  },
  {
    id: 'freereels', name: 'FreeReels Short Drama', color: '#06b6d4', badge: 'VIDEO', category: 'Short Drama API',
    endpoints: [
      { id: 'home', path: '/freereels/home', desc: 'Homepage', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'populer', path: '/freereels/populer', desc: 'Trending', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'new', path: '/freereels/new', desc: 'Latest', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'search', path: '/freereels/search', desc: 'Search', fields: [
        { name: 'q', label: 'query', required: true, value: 'love' },
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'detail', path: '/freereels/detail', desc: 'Detail', fields: [
        { name: 'dramaId', label: 'dramaId', required: true, value: 'UxhVGruD4D' }
      ]},
      { id: 'stream', path: '/freereels/stream', desc: 'Stream', fields: [
        { name: 'dramaId', label: 'dramaId', required: true, value: 'UxhVGruD4D' },
        { name: 'episode', label: 'episode', required: true, type: 'number', value: '1' }
      ]}
    ]
  },
  {
    id: 'netshort', name: 'NetShort Short Drama', color: '#f43f5e', badge: 'VIDEO', category: 'Short Drama API',
    endpoints: [
      { id: 'home', path: '/netshort/home', desc: 'Homepage', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'populer', path: '/netshort/populer', desc: 'Trending', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'new', path: '/netshort/new', desc: 'Latest', fields: [] },
      { id: 'search', path: '/netshort/search', desc: 'Search', fields: [
        { name: 'query', label: 'query', required: true, value: 'cinta' },
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'detail', path: '/netshort/detail', desc: 'Detail', fields: [
        { name: 'dramaId', label: 'dramaId', required: true, value: '2001954146244636674' }
      ]},
      { id: 'stream', path: '/netshort/stream', desc: 'Stream', fields: [
        { name: 'dramaId', label: 'dramaId', required: true, value: '2001954146244636674' }
      ]}
    ]
  },
  {
    id: 'dramabox', name: 'DramaBox Short Drama', color: '#a855f7', badge: 'VIDEO', category: 'Short Drama API',
    endpoints: [
      { id: 'home', path: '/dramabox/home', desc: 'Homepage', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'populer', path: '/dramabox/populer', desc: 'Trending', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'new', path: '/dramabox/new', desc: 'Latest', fields: [
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'search', path: '/dramabox/search', desc: 'Search', fields: [
        { name: 'q', label: 'query', required: true, value: 'cinta' },
        { name: 'result', label: 'result', type: 'number', value: '10' },
        { name: 'page', label: 'page', type: 'number', value: '1' }
      ]},
      { id: 'detail', path: '/dramabox/detail', desc: 'Detail', pathParam: true, fields: [
        { name: 'id', label: 'id', required: true, value: '42000001340' }
      ]},
      { id: 'stream', path: '/dramabox/stream', desc: 'Stream', fields: [
        { name: 'dramaId', label: 'dramaId', required: true, value: '42000001340' },
        { name: 'episodeIndex', label: 'episode', required: true, type: 'number', value: '0' }
      ]}
    ]
  },
  {
    id: 'drama', name: 'Drama (Drakor)', color: '#14b8a6', badge: 'MOVIE', category: 'Movie API',
    endpoints: [
      { id: 'search', path: '/drama/search', desc: 'Search', fields: [
        { name: 'q', label: 'query', required: true, value: 'Squid Game' },
        { name: 'limit', label: 'limit', type: 'number', value: '10' }
      ]},
      { id: 'info', path: '/drama/info', desc: 'Info', fields: [
        { name: 'id', label: 'id', required: true, value: '3135' }
      ]},
      { id: 'stream', path: '/drama/stream', desc: 'Stream', fields: [
        { name: 'id', label: 'id', required: true, value: '36943' }
      ]}
    ]
  },
  {
    id: 'sosmed', name: 'Social Media Downloader', color: '#ec4899', badge: 'TOOL', category: 'Tool API',
    endpoints: [
      { id: 'tiktok', path: '/sosmed/tiktok', desc: 'Download TikTok', fields: [
        { name: 'url', label: 'url', required: true, value: 'https://vt.tiktok.com/ZSmbFjNGC/' }
      ]},
      { id: 'facebook', path: '/sosmed/facebook', desc: 'Download Facebook', fields: [
        { name: 'url', label: 'url', required: true, value: 'https://www.facebook.com/share/r/19f798L4GQ/' }
      ]},
      { id: 'instagram', path: '/sosmed/instagram', desc: 'Download Instagram', fields: [
        { name: 'url', label: 'url', required: true, value: 'https://www.instagram.com/reels/DUAj4SRD_IV' }
      ]}
    ]
  },
  {
    id: 'terabox', name: 'TeraBox Downloader', color: '#22d3ee', badge: 'TOOL', single: true, category: 'Tool API',
    endpoints: [
      { id: 'dl', path: '/terabox', desc: 'Download', fields: [
        { name: 'url', label: 'url', required: true, value: 'https://1024terabox.com/s/1HcZ4bbKShOS8o69NX7MXFg' },
        { name: 'pwd', label: 'pwd' }
      ]}
    ]
  },
  {
    id: 'youtube', name: 'YouTube Downloader', color: '#ef4444', badge: 'TOOL', category: 'Tool API',
    endpoints: [
      { id: 'video', path: '/youtube/video', desc: 'Download Video', fields: [
        { name: 'url', label: 'url', required: true, value: 'https://www.youtube.com/watch?v=rcAw6ZQ0jbE' }
      ]},
      { id: 'music', path: '/youtube/music', desc: 'Download Audio', fields: [
        { name: 'url', label: 'url', required: true, value: 'https://www.youtube.com/watch?v=rcAw6ZQ0jbE' }
      ]}
    ]
  },
  {
    id: 'samehada', name: 'Samehadaku Anime', color: '#ef4444', badge: 'ANIME', category: 'Anime API',
    endpoints: [
      { id: 'search', path: '/samehada', desc: 'Search', fields: [
        { name: 's', label: 'search', required: true, value: 'tensei' }
      ]},
      { id: 'dl', path: '/samehada', desc: 'Download', fields: [
        { name: 'dl', label: 'url', required: true, value: 'tensei-shitara-dragon-no-tamago-datta-episode-1' }
      ]}
    ]
  },
  {
    id: 'shinigami', name: 'Shinigami Manga', color: '#6366f1', badge: 'MANGA', category: 'Manga API',
    endpoints: [
      { id: 'search', path: '/shinigami/search', desc: 'Search', fields: [
        { name: 'q', label: 'query', required: true, value: 'villain' }
      ]},
      { id: 'list', path: '/shinigami/chapter', desc: 'Chapters', pathParam: true, fields: [
        { name: 'id', label: 'id', required: true, value: 'aec5b7bf-63ca-4ed7-a7da-eea78f227036' }
      ]},
      { id: 'dl', path: '/shinigami/download', desc: 'Download', pathParam: true, isDownload: true, fields: [
        { name: 'id', label: 'id', required: true, value: '93f5cda7-344a-434b-b9d7-bc29caff34c2' }
      ]}
    ]
  }
];

// ═══════════════════════════════════════════════════════════════════════
// UI GENERATOR — No need to touch this when adding new APIs
// ═══════════════════════════════════════════════════════════════════════

function uid(provider, ep) { return provider.id + '_' + ep.id; }

function buildUrl(provider, ep) {
  const key = uid(provider, ep);
  const params = new URLSearchParams();
  let path = ep.path;

  for (const f of ep.fields) {
    const el = document.getElementById('f_' + key + '_' + f.name);
    const val = el ? el.value : '';
    if (ep.pathParam && f.name === 'id' && val) {
      path += '/' + val;
    } else if (val) {
      params.append(f.name, val);
    }
  }

  const qs = params.toString();
  return BASE + path + (qs ? '?' + qs : '');
}

function refreshUrl(provider, ep) {
  const key = uid(provider, ep);
  const urlEl = document.getElementById('url_' + key);
  const builtUrl = buildUrl(provider, ep);
  if (urlEl) urlEl.value = builtUrl;
  
  if (ep.isDownload) {
    const btn = document.getElementById('btn_' + key);
    if (btn) btn.href = builtUrl;
  }
}

function renderField(key, f) {
  return '<div class="field">' +
    '<label class="' + (f.required ? 'req' : '') + '">' + f.label + (f.required ? '*' : '') + '</label>' +
    '<input id="f_' + key + '_' + f.name + '" type="' + (f.type || 'text') + '" value="' + (f.value || '') + '"' +
    ' oninput="refreshUrl_' + key + '()">' +
    '</div>';
}

function renderEndpoint(provider, ep) {
  const key = uid(provider, ep);
  const color = provider.color;

  return '<div class="ep">' +
    '<div class="ep-header" onclick="toggleEp(\'' + key + '\')">' +
      '<span class="ep-method">GET</span>' +
      '<span class="ep-path">' + ep.path + '</span>' +
      '<span class="ep-desc">' + ep.desc + '</span>' +
    '</div>' +
    '<div class="ep-body" id="epb_' + key + '">' +
      ep.fields.map(f => renderField(key, f)).join('') +
      '<div class="url-bar">' +
        '<input type="text" id="url_' + key + '" readonly>' +
        '<button class="btn-copy" onclick="copyUrl(\'' + key + '\')">Copy</button>' +
      '</div>' +
      (ep.isDownload 
        ? '<a class="btn-send" id="btn_' + key + '" style="background:' + color + ';display:block;text-decoration:none;text-align:center" target="_blank" href="#">Open / Download File</a>'
        : '<button class="btn-send" id="btn_' + key + '" style="background:' + color + '" onclick="sendReq(\'' + key + '\')">Send Request</button>') +
      '<div class="resp">' +
        '<div class="resp-bar">' +
          '<span class="resp-status" id="st_' + key + '">READY</span>' +
          '<span class="resp-time" id="tm_' + key + '"></span>' +
          '<button class="btn-copy-resp" id="btncopy_' + key + '" onclick="copyResp(\'' + key + '\')">Copy</button>' +
        '</div>' +
        '<div class="resp-body"><pre id="out_' + key + '">// Waiting...</pre></div>' +
      '</div>' +
    '</div>' +
  '</div>';
}

function renderProvider(p) {
  const epCount = p.endpoints.length;
  return '<div class="group">' +
    '<div class="group-header" onclick="toggleGroup(\'' + p.id + '\')">' +
      '<div style="display:flex;align-items:center">' +
        '<span class="group-title" style="color:' + p.color + '">' + p.name + '</span>' +
        '<span class="group-badge" style="background:' + p.color + '22;color:' + p.color + ';border:1px solid ' + p.color + '33">' + p.badge + '</span>' +
        '<span class="group-count">' + epCount + ' endpoint' + (epCount > 1 ? 's' : '') + '</span>' +
      '</div>' +
      '<span class="chevron" id="chev_' + p.id + '">▼</span>' +
    '</div>' +
    '<div class="group-body" id="gb_' + p.id + '">' +
      p.endpoints.map(ep => renderEndpoint(p, ep)).join('') +
    '</div>' +
  '</div>';
}

// Group by category and render
const CATEGORY_ORDER = ['Short Drama API', 'Movie API', 'Tool API', 'Anime API', 'Manga API'];
const grouped = {};
PROVIDERS.forEach(p => {
  const cat = p.category || 'Other';
  if (!grouped[cat]) grouped[cat] = [];
  grouped[cat].push(p);
});

let html = '';
CATEGORY_ORDER.forEach(cat => {
  if (!grouped[cat]) return;
  html += '<div class="category">' +
    '<div class="cat-header"><span class="cat-label">' + cat + '</span><span class="cat-line"></span></div>' +
    grouped[cat].map(renderProvider).join('') +
  '</div>';
});

// Footer
html += '<div class="footer">' +
  '<p>Built with ⚡ by SanzzXD · All APIs are for educational purposes only</p>' +
  '<div class="footer-links">' +
    '<a href="https://rest-api-nine-phi.vercel.app/docsBio" target="_blank" class="tg">📢 Telegram Channel</a>' +
    '<a href="https://rest-api-nine-phi.vercel.app/docs" target="_blank" class="tg">💬 Contact Developer</a>' +
    '<a href="https://raw.githubusercontent.com/sonzaiekkusu/SonzaiEkkusu/refs/heads/master/QRIS.jpeg" target="_blank" class="donate">☕ Donate (QRIS)</a>' +
    '<a href="https://github.com/sonzaiekkusu" target="_blank" class="gh">🐙 GitHub</a>' +
  '</div>' +
'</div>';

document.getElementById('app').innerHTML = html;

// Register per-endpoint refresh functions on window
PROVIDERS.forEach(p => {
  p.endpoints.forEach(ep => {
    const key = uid(p, ep);
    window['refreshUrl_' + key] = () => refreshUrl(p, ep);
    refreshUrl(p, ep); // init URL
  });
});

// Load stats on init
loadStats();

// Global toggle functions
window.toggleGroup = function(id) {
  const body = document.getElementById('gb_' + id);
  const chev = document.getElementById('chev_' + id);
  body.classList.toggle('open');
  chev.classList.toggle('open');
};

window.toggleEp = function(key) {
  document.getElementById('epb_' + key).classList.toggle('open');
};

window.copyUrl = function(key) {
  const el = document.getElementById('url_' + key);
  navigator.clipboard.writeText(el.value);
  const btn = el.nextElementSibling;
  btn.textContent = 'Copied!';
  setTimeout(() => btn.textContent = 'Copy', 1200);
};

window.copyResp = function(key) {
  const codeBlock = document.getElementById('out_' + key);
  const btn = document.getElementById('btncopy_' + key);
  if (codeBlock && btn) {
    navigator.clipboard.writeText(codeBlock.innerText);
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = 'Copy', 1200);
  }
};

window.sendReq = async function(key) {
  const btn = document.getElementById('btn_' + key);
  const out = document.getElementById('out_' + key);
  const st = document.getElementById('st_' + key);
  const tm = document.getElementById('tm_' + key);
  const url = document.getElementById('url_' + key).value;

  btn.disabled = true;
  btn.textContent = '⏳ Loading...';
  out.textContent = '// Sending request...';
  out.className = '';
  st.textContent = 'LOADING';
  st.style.color = '#f59e0b';
  tm.textContent = '';

  const t0 = performance.now();
  try {
    const res = await fetch(url);
    const ms = Math.round(performance.now() - t0);
    tm.textContent = ms + 'ms';
    st.textContent = res.status + ' ' + res.statusText;

    const ct = res.headers.get('content-type') || '';
    let data;
    if (ct.includes('json')) {
      try { data = await res.json(); } catch { data = { error: 'Failed to parse JSON' }; }
    } else {
      const txt = await res.text();
      data = { message: 'Non-JSON', preview: txt.substring(0, 500) };
    }

    out.textContent = JSON.stringify(data, null, 2);
    if (res.ok) {
      st.style.color = '#34d399';
      out.className = 'ok';
    } else {
      st.style.color = '#f87171';
      out.className = 'error';
    }
  } catch (err) {
    st.textContent = 'NET ERROR';
    st.style.color = '#f87171';
    out.textContent = '// Error: ' + err.message;
    out.className = 'error';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Request';
  }
};
