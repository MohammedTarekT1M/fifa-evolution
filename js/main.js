const DATA = [
      // ——— 16‑bit era ———
      {
        year:1993,
        name:"FIFA International Soccer",
        img:"https://m.media-amazon.com/images/M/MV5BYWU5ZTU2MTgtODQ5YS00ZDQ0LTk4MGQtZjUwZDgzY2IxYjcwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        trailer:"https://youtu.be/7Jw8S8b0CMY?si=U8bY3vBW85-gNmD2",
        era:"16‑bit (1993–1997)",
        platforms:["Mega Drive/Genesis","SNES","DOS","Game Boy"],
        engine:"EA Proprietary (2D isometric)",
        features:["First FIFA title","Isometric pitch","Realistic crowd SFX"],
        note:"Kicked off EA's licensed football line."
    },
      {
        year:1994,
        name:"FIFA 95",
        img:"https://upload.wikimedia.org/wikipedia/en/d/d4/FIFA95_coverart.jpg",
        trailer:"https://youtu.be/CVq3WQ8f_qw?si=n0dNVhIiIEv7pLET",
        era:"16‑bit (1993–1997)",
        platforms:["Mega Drive/Genesis","SNES","DOS"],
        engine:"EA Proprietary",
        features:["Club teams added"],
        note:"Expanded teams and pace."
    },
      {
        year:1995,
        name:"FIFA 96",
        img:"https://upload.wikimedia.org/wikipedia/en/8/8d/FIFA_96_cover.jpg",
        trailer:"https://youtu.be/vo-gVRRcABU?si=W8GFyFfTUEPDctQR",
        era:"16‑bit (1993–1997)",
        platforms:["PS1","Saturn","PC","SNES","Mega Drive"],
        engine:"EA Proprietary (early 3D on 32‑bit)",
        features:["Virtual Stadium 3D on 32‑bit","Commentary"],
        note:"First 3D player models on newer consoles."
    },
      {
        year:1996,
        name:"FIFA 97",
        img:"https://upload.wikimedia.org/wikipedia/en/e/e9/FIFA97PCCDEurope.jpg",
        trailer:"https://youtu.be/0zDskB4PzS4?si=DvHvOGxHTvjd8h2u",
        era:"16‑bit (1993–1997)",
        platforms:["PS1","Saturn","PC","SNES","Mega Drive"],
        engine:"EA Proprietary",
        features:["Indoor 6‑a‑side mode","Motion‑captured moves"],
        note:"Cult‑favorite indoor mode."
    },
      {
        year:1997,
        name:"FIFA: Road to World Cup 98",
        img:"https://upload.wikimedia.org/wikipedia/en/9/9a/FIFA_98_cover.jpg",
        trailer:"https://youtu.be/TqXjfoousW4?si=7z3okx2uX_Hkj63A",
        era:"Golden 32/64‑bit (1998–2002)",
        platforms:["PS1","N64","Saturn","PC"],
        engine:"EA Proprietary (3D)",
        features:["World Cup qualifiers","Licensed soundtrack"],
        note:"Iconic intro and faster play."
    },
      {
        year:1998,
        name:"World Cup 98",
        img:"https://upload.wikimedia.org/wikipedia/en/thumb/1/12/World_Cup_98_Coverart.png/250px-World_Cup_98_Coverart.png",
        trailer:"https://youtu.be/8H4EzEAeMQ0?si=hRVETgHmzXWN9sAX",
        era:"Golden 32/64‑bit (1998–2002)",
        platforms:["PS1","N64","PC"],
        engine:"EA Proprietary",
        features:["Official France 98","All 32 finalists"],
        note:"Tournament spin‑off."
    },
      {
        year:1998,
        name:"FIFA 99",
        img:"https://upload.wikimedia.org/wikipedia/en/9/95/FIFA_99_Box.png",
        trailer:"https://youtu.be/n3WnnxWJEJw?si=S0oK87k9jXjUq6P2",
        era:"Golden 32/64‑bit (1998–2002)",
        platforms:["PS1","N64","PC"],
        engine:"EA Proprietary",
        features:["Faster arcade style"],
        note:"Refined controls."
    },
      {
        year:1999,
        name:"FIFA 2000",
        era:"Golden 32/64‑bit (1998–2002)",
        img:"https://upload.wikimedia.org/wikipedia/en/6/6b/FIFA2000BoxArtUK.jpg",
        trailer:"https://youtu.be/b1rSfYHI-S0?si=002-1HQhhoxBPJgK",
        platforms:["PS1","PC","GBC"],
        engine:"EA Proprietary",
        features:["Off‑the‑ball runs"],
        note:"More licenses."
    },
      {
        year:2000,
        name:"FIFA 2001",
        era:"Golden 32/64‑bit (1998–2002)", 
        img:"https://upload.wikimedia.org/wikipedia/en/2/22/FIFA_2001.jpg",
        trailer:"https://youtu.be/GVzIPBQXud4?si=2SQjhI15_kM4q1hm",
        platforms:["PS1","PS2","PC"], 
        engine:"EA Proprietary", 
        features:["New physics on PS2"], 
        note:"Series' PS2 debut."
    },
      {
        year:2001, 
        name:"FIFA Football 2002", 
        era:"Golden 32/64‑bit (1998–2002)",
        img:"https://upload.wikimedia.org/wikipedia/en/8/85/Fifa_2002_soccer.jpg",
        trailer:"https://youtu.be/SRDh4ti7YAE?si=AYhtTw5fWAIlBcDc",
        platforms:["PS2","GC","Xbox","PC"], 
        engine:"EA Proprietary", 
        features:["Timed passing","Power bars"], 
        note:"Rebalanced gameplay."
    },
      {
        year:2002, 
        name:"2002 FIFA World Cup",
        img:"https://cdn.mobygames.com/covers/6622602-2002-fifa-world-cup-playstation-front-cover.jpg",
        trailer:"https://youtu.be/cCSIr2vhNh4?si=MOtapaYFV3UiJ6jS",
        era:"Golden 32/64‑bit (1998–2002)", 
        platforms:["PS2","GC","Xbox","PC"], 
        engine:"EA Proprietary", 
        features:["Korea/Japan official"], 
        note:"Focused tournament."
    },

      // ——— PS2/Xbox Era ———
      {
        year:2002, 
        name:"FIFA Football 2003", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://www.nedgame.nl/playstation-1/fifa-2003.5314991000.cover.jpg?1644479527",
        trailer:"https://youtu.be/0OH18JWqrVw?si=lgTcOmRw2jMGLd_B",
        platforms:["PS2","GC","Xbox","PC"], 
        engine:"EA Proprietary", 
        features:["Club championship focus"], 
        note:"Big license push."
    },
      {
        year:2003, 
        name:"FIFA 2004", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://gameshop-twente.nl/media/catalog/product/cache/014af5d62c33ba0ac7ce9504535ef98a/5/0/5030946034956_a.jpg",
        trailer:"https://youtu.be/X_mjkVTLN4s?si=vwJskcOXGWDQVVwJ",
        platforms:["PS2","GC","Xbox","PC"], 
        engine:"EA Proprietary", 
        features:["Off the Ball control"], 
        note:"Manual off‑ball switching."
    },
      {
        year:2004, 
        name:"FIFA 2005", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://images2.minutemediacdn.com/image/upload/f_auto,q_auto,g_auto/images/voltaxMediaLibrary/mmsport/si/01k62wryyyqkkc632b8q.jpg",
        trailer:"https://youtu.be/rQ0nrByWWD8?si=msfbBZii7KndOv2Q",
        platforms:["PS2","GC","Xbox","PC"], 
        engine:"EA Proprietary", 
        features:["First‑Touch Control","Career mode revamp"], 
        note:"Precision trapping introduced."
    },
      {
        year:2005, 
        name:"FIFA 06", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://media.s-bol.com/qGwD15qY3q0/550x779.jpg",
        trailer:"https://youtu.be/DLSKpd0jzCg?si=ZVs3qeeb8gOB6LFx",
        platforms:["PS2","Xbox","PC","GC"], 
        engine:"EA Proprietary", 
        features:["Rewritten core code"], 
        note:"Heavier feel."
    },
      {
        year:2006, 
        name:"2006 FIFA World Cup", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://upload.wikimedia.org/wikipedia/en/3/35/2006_FIFA_World_Cup.jpg",
        trailer:"https://youtu.be/eHGr_1uOo2I?si=mVz9O__yi6yqaVt6",
        platforms:["PS2","Xbox","GC","PC","Xbox 360"], 
        engine:"EA Proprietary", 
        features:["Road to Germany"], 
        note:"Bridged generations."
    },
      {
        year:2006, 
        name:"FIFA 07", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://cdn.mobygames.com/covers/5240749-fifa-soccer-07-playstation-2-front-cover.jpg",
        trailer:"https://youtu.be/jzTIw8hPVRU?si=r-HOjznXLWWIHCGW",
        platforms:["PS2","Xbox","PC","Xbox 360","PSP","DS"], 
        engine:"Next‑gen engine (360)", 
        features:["Physics upgrade on 360"], 
        note:"Split engines by gen."
    },
      {
        year:2007, 
        name:"FIFA 08", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://media.s-bol.com/7v0jgnJ3NMQ/550x779.jpg",
        trailer:"https://youtu.be/ZKmGajpWJn8?si=s41omx3lospzBxd_",
        platforms:["PS2","PS3","Xbox 360","PC","Wii"], 
        engine:"Next‑gen engine", 
        features:["Be A Pro"], 
        note:"Camera & role focus."
    },
      {
        year:2008, 
        name:"FIFA 09", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://cdn.thegamesdb.net/images/original/boxart/front/92649-1.jpg",
        trailer:"https://youtu.be/Sn2dPOqPXOs?si=jX5TnUjvThxGSB9C",
        platforms:["PS3","360","PC","Wii"], 
        engine:"Next‑gen engine", 
        features:["10v10 online"], 
        note:"Online scale increases."
    },
      {
        year:2009, 
        name:"FIFA 10", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://upload.wikimedia.org/wikipedia/en/2/24/FIFA_10_Cover.jpg",
        trailer:"https://youtu.be/xkNggYc7WfQ?si=6WAmN6dtwtUyT_IX",
        platforms:["PS3","360","PC","Wii"], 
        engine:"Next‑gen engine", 
        features:["360° dribbling"], 
        note:"Major control leap."
    },
      {
        year:2010, 
        name:"2010 FIFA World Cup South Africa", 
        era:"PS2/Xbox Era (2003–2010)",
        img:"https://cdn.mobygames.com/covers/6950237-2010-fifa-world-cup-south-africa-playstation-3-front-cover.jpg",
        trailer:"https://youtu.be/wTsNO1dT5pQ?si=zmvJ0L0x_31XiSbE",
        platforms:["PS3","360","Wii","PSP"], 
        engine:"Next‑gen engine", 
        features:["Altitude effects"], 
        note:"Tournament flair."
    },

      // ——— Impact Engine ———
      {
        year:2010, 
        name:"FIFA 11", 
        era:"Impact Engine (2011–2016)",
        img:"https://media.s-bol.com/WNoxjGxKXnnW/j28oDNv/1043x1200.jpg",
        trailer:"https://youtu.be/T7RRP--5KyY?si=Tpyw9qs2lCUwPsq1",
        platforms:["PS3","360","PC","Wii"], 
        engine:"Impact Engine (console)", 
        features:["Personality+","Pro Clubs"], 
        note:"Traits & identity."
    },
      {
        year:2011, 
        name:"FIFA 12",
        img:"https://m.media-amazon.com/images/M/MV5BYjA5NTcyNmYtNTYyOC00YzViLTg0NWEtODA5ZmY3Y2JjMTk4XkEyXkFqcGc@._V1_.jpg",
        trailer:"https://youtu.be/pQKc_5-BZF4?si=uM0dej3zXIBcTFVY",
        era:"Impact Engine (2011–2016)", 
        platforms:["PS3","360","PC"], 
        engine:"Impact Engine", 
        features:["Tactical Defending","Precision Dribbling"], 
        note:"Defense overhaul."
    },
      {
        year:2012, 
        name:"FIFA 13", 
        era:"Impact Engine (2011–2016)",
        img:"https://m.media-amazon.com/images/I/81--jB7aCIL._UF1000,1000_QL80_.jpg",
        trailer:"https://youtu.be/Ia43OgdBHaE?si=VKQLmsJd0JrRumdm",
        platforms:["PS3","360","PC","Wii U"], 
        engine:"Impact Engine", 
        features:["First‑Touch control system"], 
        note:"Heavier ball, mis‑traps."
    },
      {
        year:2013, 
        name:"FIFA 14", 
        era:"Impact Engine (2011–2016)",
        img:"https://images2.minutemediacdn.com/image/upload/f_auto,q_auto,g_auto/images%2FvoltaxMediaLibrary%2Fmmsport%2Fsi%2F01k62y38p9bkrrj3n5nh.jpg",
        trailer:"https://youtu.be/ZVx7vqtzACE?si=OlWmUrRvjzqxBEO8",
        platforms:["PS3","360","PS4","Xbox One","PC"], 
        engine:"Ignite (PS4/One)", 
        features:["Pure Shot","Real Ball Physics"], 
        note:"Next‑gen debuts, Ignite on PS4/X1."
    },
      {
        year:2014, 
        name:"2014 FIFA World Cup Brazil", 
        era:"Impact Engine (2011–2016)",
        img:"https://media.s-bol.com/32JEpqnz2JEp/550x634.jpg",
        trailer:"https://youtu.be/uO1HNUoDzxQ?si=NbRRjIGzqczW48H3",
        platforms:["PS3","360"], 
        engine:"Impact Engine", 
        features:["Road to Rio modes"], 
        note:"Stylized tourney entry."
    },
      {
        year:2014, 
        name:"FIFA 15", 
        era:"Impact Engine (2011–2016)",
        img:"https://images2.minutemediacdn.com/image/upload/f_auto,q_auto,g_auto/images/voltaxMediaLibrary/mmsport/si/01k62yc56655dgpcemk0.jpg",
        trailer:"https://youtu.be/TnTYVT6lwBc?si=CTnKSr3gqnqGb1eL",
        platforms:["PS3","360","PS4","Xbox One","PC"], 
        engine:"Ignite/Impact mix", 
        features:["Emotional Intelligence","Living Pitches"], 
        note:"Presentation leaps."
    },
      {
        year:2015, 
        name:"FIFA 16", 
        era:"Impact Engine (2011–2016)",
        img:"https://m.media-amazon.com/images/I/817hRspJkEL._AC_UF894,1000_QL80_.jpg",
        trailer:"https://youtu.be/g24TE5-P1Is?si=5HUchLz-z_VuyywQ",
        platforms:["PS3","360","PS4","Xbox One","PC"], 
        engine:"Ignite/Frostbite prep", 
        features:["Women’s National Teams (first)","No Touch Dribbling"], 
        note:"Historic addition of women."
    },

      // ——— Frostbite & Journey ———
      {
        year:2016, 
        name:"FIFA 17", 
        era:"Frostbite & Journey (2016–2020)",
        img:"https://media.s-bol.com/NQ6kKkARkR2/550x685.jpg",
        trailer:"https://youtu.be/yYjD78X1d9Q?si=uOVgV8mexxecw-AT",
        platforms:["PS4","Xbox One","PC"], 
        engine:"Frostbite", 
        features:["The Journey (Alex Hunter)","Set Piece Rewrite"], 
        note:"Engine swap to Frostbite."
    },
      {
        year:2017, 
        name:"FIFA 18", 
        era:"Frostbite & Journey (2016–2020)",
        img:"https://images2.minutemediacdn.com/image/upload/f_auto,q_auto,g_auto/images%2FvoltaxMediaLibrary%2Fmmsport%2Fsi%2F01k62yt1cag7jgfexza9.jpg",
        trailer:"https://youtu.be/z_7Gz_RFLnE?si=D6KK8HyO_6cd4lhM",
        platforms:["PS4","Xbox One","PC","Switch*"], 
        engine:"Frostbite (Legacy on Switch)", 
        features:["Journey: Hunter Returns","Real Player Motion"], 
        note:"Switch ran a legacy build."
    },
      {
        year:2018, 
        name:"FIFA 19", 
        era:"Frostbite & Journey (2016–2020)",
        img:"https://m.media-amazon.com/images/I/81TDxv+XxtL.jpg",
        trailer:"https://youtu.be/zX0AV6yxyrQ?si=SW52gtcTEYNfDlf2",
        platforms:["PS4","Xbox One","PC","Switch*"], 
        engine:"Frostbite (Legacy on Switch)", 
        features:["UEFA Champions League","Final Journey arc"], 
        note:"UEFA license secured."
    },
      {
        year:2019, 
        name:"FIFA 20", 
        era:"Frostbite & Journey (2016–2020)",
        img:"https://d3j2s6hdd6a7rg.cloudfront.net/v2/uploads/media/default/0001/91/9ce8bbfb2d2057ffe1d88148ed1274de50e0c15d.jpeg",
        trailer:"https://youtu.be/vgQNOIhRsV4?si=fsFapI0T5FpzuMHu",
        platforms:["PS4","Xbox One","PC","Switch*"], 
        engine:"Frostbite (Legacy on Switch)", 
        features:["VOLTA Football","Skill gap emphasis"], 
        note:"Street football returns."
    },
      {
        year:2020, 
        name:"FIFA 21", 
        era:"Frostbite & Journey (2016–2020)",
        img:"https://library.sportingnews.com/2021-08/embed-only-fifa-21-ultimate-cover-kylian-mbappe_s3lkqy4iukz717b06jrqktvn8.jpg",
        trailer:"https://youtu.be/Jmliox1trPQ?si=B5NGNwOdyKYeDZji",
        platforms:["PS4","PS5","Xbox One","Series X|S","PC","Switch Legacy"], 
        engine:"Frostbite", 
        features:["Next‑gen upgrades","Agile Dribbling"], 
        note:"Dual‑gen release."
    },

      // ——— Hypermotion & Cross‑play ———
      {
        year:2021, 
        name:"FIFA 22", 
        era:"Hypermotion & Cross‑play (2021–2023)",
        img:"https://m.media-amazon.com/images/I/61q3TQaZXUL._AC_UF1000,1000_QL80_.jpg",
        trailer:"https://youtu.be/vLj-27T-SEQ?si=7_COfKe4O7TBqq1Q",
        platforms:["PS4","PS5","Xbox One","Series X|S","PC","Switch Legacy"], 
        engine:"Frostbite + Hypermotion (next‑gen)", 
        features:["Machine‑learned animations","Tactical AI"], 
        note:"Hypermotion debut on PS5/XSX|S."
    },
      {
        year:2022, 
        name:"FIFA 23", 
        era:"Hypermotion & Cross‑play (2021–2023)",
        img:"https://fifauteam.com/images/covers/fifa23/standard-cg.webp",
        trailer:"https://youtu.be/o3V-GvvzjE4?si=64TaX5s1YnYSDErR",
        platforms:["PS4","PS5","Xbox One","Series X|S","PC","Switch Legacy"], 
        engine:"Frostbite + Hypermotion", 
        features:["Cross‑play pools","Women’s club teams"], 
        note:"Last ‘FIFA’ branding."
    },

      // ——— EA Sports FC Rebrand ———
      {
        year:2023, 
        name:"EA Sports FC 24", 
        era:"EA Sports FC Rebrand (2023–present)",
        img:"https://media.s-bol.com/VqBQ8ok9nrm5/ADEGY5l/550x670.jpg",
        trailer:"https://youtu.be/XhP3Xh4LMA8?si=XWSBVpbpQEbA2E3i",
        platforms:["PS4","PS5","Xbox One","Series X|S","PC","Switch* (proper engine)"],
        engine:"Frostbite + Hypermotion V", 
        features:["Full ultimate team evolution","Women in UT squads"], 
        note:"First entry post‑FIFA license."
    },
      {
        year:2024, 
        name:"EA Sports FC 25", 
        era:"EA Sports FC Rebrand (2023–present)",
        img:"https://images2.minutemediacdn.com/image/upload/f_auto,q_auto,g_auto/images%2FvoltaxMediaLibrary%2Fmmsport%2Fsi%2F01k630w73fd58r6srmnf.jpg",
        trailer:"https://youtu.be/pBM2xyco_Kg?si=6Wri7fkHAPYEsVTW", 
        platforms:["PS4","PS5","Xbox One","Series X|S","PC","Switch"], 
        engine:"Frostbite + Hypermotion (iterative)", 
        features:["Career revamps","Gameplay tuning"], 
        note:"Yearly refinement focus."
    },
      {
        year:2025, 
        name:"EA Sports FC 26", 
        era:"EA Sports FC Rebrand (2023–present)",
        img:"https://media.s-bol.com/38JrrnxoGqAA/xGLyDME/550x670.jpg",
        trailer:"https://youtu.be/TSi0iJYSQ24?si=lHvOqcxXmdvDGga8",
        platforms:["PS5","Series X|S","PC","PS4?","Xbox One?","Switch"], 
        engine:"Frostbite + Hypermotion (Gen‑2025)", 
        features:["Latest squads","Meta tweaks","Live seasons"], 
        note:"Up‑to‑now entry (placeholder details)."
    },
    ];

    function coverSrc(d) {
      if (d.img) return d.img;
      const svg = `
        <svg xmlns='http://www.w3.org/2000/svg' width='800' height='450'>
          <defs>
            <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
              <stop offset='0' stop-color='#7cf6a1' />
              <stop offset='1' stop-color='#30d5c8' />
            </linearGradient>
          </defs>
          <rect width='100%' height='100%' fill='url(#g)' />
          <rect x='0' y='0' width='100%' height='100%' fill='rgba(11,13,16,0.12)' />
          <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#081018' font-family='Inter, system-ui, Arial' font-weight='800' font-size='64'>${d.year}</text>
        </svg>`;
      return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    }

    // Convert common YouTube URLs to an embeddable URL; pass-through otherwise
    function toEmbed(url) {
      if (!url) return '';
      try {
        if (url.includes('youtube.com/watch')) {
          const u = new URL(url);
          const v = u.searchParams.get('v');
          return v ? `https://www.youtube.com/embed/${v}` : url;
        }
        if (url.includes('youtu.be/')) {
          const id = url.split('youtu.be/')[1].split(/[?&]/)[0];
          return id ? `https://www.youtube.com/embed/${id}` : url;
        }
      } catch (e) {
        return url;
      }
      return url;
    }

    const grid = document.getElementById('grid');
    const q = document.getElementById('q');
    const era = document.getElementById('era');
    const sort = document.getElementById('sort');
    const reset = document.getElementById('reset');

    const state = { q: '', era: '', sort: 'year-asc' };

    const by = {
      'year-asc': (a,b)=> a.year - b.year || a.name.localeCompare(b.name),
      'year-desc': (a,b)=> b.year - a.year || a.name.localeCompare(b.name),
      'name-asc': (a,b)=> a.name.localeCompare(b.name),
      'name-desc': (a,b)=> b.name.localeCompare(a.name),
    };

    function matches(entry, s) {
      if (!s) return true;
      const hay = [entry.year, entry.name, entry.era, entry.engine, ...entry.platforms, ...(entry.features||[]), entry.note].join(' ').toLowerCase();
      return hay.includes(s.toLowerCase());
    }

    function render(data) {
      grid.innerHTML = '';
      if (!data.length) {
        grid.innerHTML = `<div class="empty">No entries match your filters. Try clearing search or changing the era.</div>`;
        return;
      }
      const frag = document.createDocumentFragment();
      data.forEach(d => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
          <div class="cover" role="img" aria-label="${d.name} cover">
            <img src="${coverSrc(d)}" alt="${d.name} cover" loading="lazy" />
          </div>
          <span class="chip">${d.era}</span>
          <div class="body">
            <div class="year">${d.year}</div>
            <div class="name">${d.name}</div>
            <div class="meta">${d.features?.slice(0,2).join(' • ') || ''}</div>
          </div>`;
        card.addEventListener('click', ()=> openModal(d));
        frag.appendChild(card);
      });
      grid.appendChild(frag);
    }

    function apply() {
      const filtered = DATA.filter(d => (!state.era || d.era === state.era) && matches(d, state.q)).sort(by[state.sort]);
      render(filtered);
    }

    function openModal(d) {
      const modal = document.getElementById('modal');
      const body = document.getElementById('modalBody');
      body.innerHTML = `
        <div class="modal-grid">
          <div class="modal-image">
            <img src="${coverSrc(d)}" alt="${d.name} cover" />
          </div>
          <div class="modal-content">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px;">
              <div>
                <div style="font-size:22px; font-weight:800">${d.name}</div>
                <div style="color:var(--muted); margin-top:6px">${d.era} • ${d.engine}</div>
              </div>
              <div style="font-weight:800; color:var(--brand); font-size:20px">${d.year}</div>
            </div>

            <div style="margin-top:12px">
              <div style="font-weight:700; margin-bottom:6px">Description</div>
              <div style="color:var(--muted)">${d.note || 'No description available.'}</div>
            </div>

            <div style="margin-top:12px">
              <div style="font-weight:700; margin-bottom:6px">Key features</div>
              <ul style="margin:0; padding-left:18px">${(d.features||[]).map(f=>`<li>${f}</li>`).join('')}</ul>
            </div>

            <div style="margin-top:12px">
              <div style="font-weight:700; margin-bottom:6px">Platforms</div>
              <div style="color:var(--muted)">${d.platforms.join(' • ')}</div>
            </div>

            <div style="margin-top:12px">
              <div style="font-weight:700; margin-bottom:6px">Trailer</div>
              ${d.trailer ? `<div class="video-wrap"><iframe src="${toEmbed(d.trailer)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>` : `<div style="color:var(--muted)">Trailer not available</div>`}
            </div>
          </div>
        </div>`;
      modal.showModal();
    }

    document.getElementById('closeModal').addEventListener('click', ()=> document.getElementById('modal').close());

    q.addEventListener('input', e => { state.q = e.target.value; apply(); });
    era.addEventListener('change', e => { state.era = e.target.value; apply(); });
    sort.addEventListener('change', e => { state.sort = e.target.value; apply(); });
    reset.addEventListener('click', () => { state.q=''; state.era=''; state.sort='year-asc'; q.value=''; era.value=''; sort.value='year-asc'; apply(); });

    // Keyboard focus shortcut for the search box
    window.addEventListener('keydown', (e)=>{
      if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); }
      if (e.key === 'Escape') { const dialog = document.getElementById('modal'); if (dialog.open) dialog.close(); }
    });

    // Initial render
    apply();

    // Splash screen hide after 2 seconds
    window.onload = function() {
      setTimeout(function() {
        document.getElementById('splash').style.display = 'none';
      }, 2000);
    }
    
      // Splash control: fade and remove after ready
      (function setupSplash(){
        const splash = document.getElementById('splash');
        if (!splash) return;
        const hide = ()=>{
          if (splash.classList.contains('splash-fade')) return;
          splash.classList.add('splash-fade');
          setTimeout(()=>{ if (splash && splash.parentNode) splash.parentNode.removeChild(splash); }, 700);
        };
        // Auto-hide: either after 1600ms or once content is painted (whichever later)
        window.requestAnimationFrame(()=>{
          setTimeout(hide, 1600);
        });
        // Expose for debug
        window.hideSplash = hide;
      })();