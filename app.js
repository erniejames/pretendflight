(function () {
  const { createApp, ref, reactive, computed, onMounted, onBeforeUnmount } = Vue;
  const S = window.Sched;
  const { AIR, CTRY, HUB } = S;
  const CFG = window.DAYDREAM || {};

  const CABINS = [
    { id: 'economy', name: 'Economy', perks: ['7kg carry-on', 'Standard seat', 'Snack & drink'] },
    { id: 'premium', name: 'Premium Economy', perks: ['2 × 23kg bags', 'Extra legroom', 'Hot meal', 'Priority boarding'] },
    { id: 'business', name: 'Business', perks: ['Lie-flat* seat', 'Lounge access', '3-course meals', 'Fast-track security'] },
    { id: 'first', name: 'First Class', perks: ['Private suite', 'Chauffeur & lounge', 'Chef-prepared dining', 'Priority everything'] },
  ];
  const ADDONS = [
    { id: 'bag', ic: 'M7 7h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 7V4h6v3M9 11v6M15 11v6', name: 'Extra bag (23kg)', desc: 'Pack your whole wardrobe. Or a cello.', retail: 60 },
    { id: 'seat', ic: 'M7 3a2 2 0 0 1 2 2v7h7a2 2 0 0 1 2 2v1H9a2 2 0 0 1-2-2zM10 15l-1.5 5M16 15l1.5 5', name: 'Choose your seat', desc: 'Window, aisle, or "emotionally close to the exit".', retail: 25 },
    { id: 'legroom', ic: 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4', name: 'Extra legroom', desc: 'Stretch like nobody is watching.', retail: 45 },
    { id: 'meal', ic: 'M5 17a7 7 0 0 1 14 0M12 10V8M10.5 8h3M3 17h18M5 20h14', name: 'Chef meal upgrade', desc: 'Pre-order something hot and suspiciously nice.', retail: 28 },
    { id: 'lounge', ic: 'M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2M19 17v2', name: 'Lounge access', desc: 'Free sparkling water and a very comfy chair.', retail: 55 },
    { id: 'priority', ic: 'M13 3L5 14h6l-1 7 8-11h-6z', name: 'Priority boarding', desc: 'Be first. Feel superior. Get a head start on nothing.', retail: 20 },
    { id: 'wifi', ic: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01', name: 'Inflight Wi-Fi', desc: 'Scroll above the clouds.', retail: 15 },
    { id: 'insure', ic: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', name: 'Travel insurance', desc: 'Covers everything, since nothing is happening.', retail: 89 },
    { id: 'carbon', ic: 'M5 19C5 10 11 5 20 5c0 9-5 15-14 15zM5 19l8-8', name: 'Carbon offset', desc: 'Plant an imaginary tree.', retail: 12 },
    { id: 'view', ic: 'M9 3h6a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM5 9h14', name: 'Window with a view of nothing', desc: 'Premium views of absolutely zero scenery.', retail: 9 },
    { id: 'pilot', ic: 'M3 10c3-4 15-4 18 0l-2 2H5zM6 12v1a6 6 0 0 0 12 0v-1M12 7v1M9.5 16a3 3 0 0 0 5 0', name: 'Emotional support pilot', desc: 'Says "we are cruising at altitude" just for you.', retail: 35 },
  ];
  const NAMES = ['Sofia', 'Liam', 'Aiko', 'Mateo', 'Priya', 'Noah', 'Amara', 'Chen', 'Olga', 'Kofi', 'Fatima', 'Lucas', 'Hana', 'Diego', 'Zara', 'Ethan', 'Mei', 'Omar', 'Isla', 'Tane', 'Yuki', 'Ravi', 'Lea', 'Jack', 'Nia'];
  const PROC = ['Charging your card exactly $0.00…', 'Convincing the pilot…', 'Printing an imaginary ticket…', 'Releasing dopamine…', 'Polishing the nonexistent plane…'];

  const allAirports = Object.values(AIR);
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  const money = (n) => '$' + Math.round(n).toLocaleString('en-AU');
  const todayStr = (add) => { const d = new Date(); d.setDate(d.getDate() + (add || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ---------- components ---------- */
  const ItCard = {
    props: ['it', 'pax'],
    emits: ['pick'],
    data: () => ({ CABINS, AIR }),
    methods: {
      S: () => S,
      tm(utc, code) { return S.time(utc, AIR[code].tz); },
      plus(l) { const n = S.dayIdx(l.arrUtc, AIR[l.to].tz) - S.dayIdx(l.depUtc, AIR[l.from].tz); return n > 0 ? '+' + n : ''; },
      lay(i) { const a = this.it.legs[i], b = this.it.legs[i + 1]; return S.dur(b.depUtc - a.arrUtc); },
      fare(c) { return S.fare(this.it, c); },
      money,
    },
    template: `
    <div class="card it">
      <div class="it-head">
        <div>
          <template v-for="(l,i) in it.legs" :key="i">
            <div class="leg">
              <span class="t">{{tm(l.depUtc,l.from)}}</span><span class="ap">{{AIR[l.from].city}} <small class="hint">{{l.from}}</small></span>
              <span class="arrow">{{S().dur(l.dur)}} · {{l.flight}}</span>
              <span class="t">{{tm(l.arrUtc,l.to)}}<sup v-if="plus(l)" class="hint">{{plus(l)}}</sup></span><span class="ap">{{AIR[l.to].city}} <small class="hint">{{l.to}}</small></span>
              <span class="tag" :class="l.type">{{l.type==='intl'?'International':'Domestic'}}</span>
            </div>
            <div v-if="i<it.legs.length-1" class="lay">⏱ {{lay(i)}} layover in {{AIR[l.to].city}} ({{l.to}})</div>
          </template>
        </div>
        <div style="text-align:right">
          <div class="hint">{{S().date(it.depUtc,AIR[it.from].tz)}}</div>
          <b>{{S().dur(it.total)}}</b>
          <div class="hint">{{it.stops?it.stops+' stop'+(it.stops>1?'s':''):'Direct'}}</div>
        </div>
      </div>
      <div class="cabins">
        <button class="cabin" :class="'cb-'+c.id" v-for="c in CABINS" :key="c.id" @click="$emit('pick',c.id)">
          <h4>{{c.name}}</h4>
          <ul><li v-for="p in c.perks" :key="p">{{p}}</li></ul>
          <div><span class="old">{{money(fare(c.id))}}</span> <span class="free">$0</span></div>
          <span class="go">Pick this →</span>
        </button>
      </div>
    </div>`,
  };

  /* cookie consent: ads only load after "Accept ads" */
  const consent = ref('');
  try { consent.value = localStorage.getItem('daydream_consent') || ''; } catch (e) { /* ignore */ }
  const consentOpen = ref(!consent.value);
  function setConsent(v) {
    consent.value = v; consentOpen.value = false;
    try { localStorage.setItem('daydream_consent', v); } catch (e) { /* ignore */ }
  }

  let adScriptLoaded = false;
  const AdSlot = {
    props: ['kind'],
    setup(props) {
      const client = CFG.ADSENSE_CLIENT, slot = (CFG.ADSENSE_SLOTS || {})[props.kind];
      const configured = !!(client && slot);
      const live = computed(() => configured && consent.value === 'yes');
      const hidden = computed(() => configured && consent.value === 'no');
      function fire() {
        try {
          if (!adScriptLoaded) {
            adScriptLoaded = true;
            const s = document.createElement('script');
            s.async = true; s.crossOrigin = 'anonymous';
            s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
            document.head.appendChild(s);
          }
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (e) { /* ignore */ }
      }
      onMounted(() => { if (live.value) fire(); });
      Vue.watch(live, async (v) => { if (v) { await Vue.nextTick(); fire(); } });
      return { live, hidden, client, slot };
    },
    template: `
      <div class="ad" :class="kind" v-if="!hidden">
        <ins v-if="live" class="adsbygoogle" style="display:block;width:100%" :data-ad-client="client" :data-ad-slot="slot" data-ad-format="auto" data-full-width-responsive="true"></ins>
        <span v-else>Advertisement<br>Your Google ad shows here.<br>Add your AdSense ids in config.js</span>
      </div>`,
  };
  /* ---------- route map (Leaflet + OpenStreetMap) ---------- */
  const PLANE_SVG = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 1.5 L14 8.5 L23 14 L23 16.5 L14 13.8 L14 19.5 L17.2 21.8 L17.2 23 L12 21.6 L6.8 23 L6.8 21.8 L10 19.5 L10 13.8 L1 16.5 L1 14 L10 8.5 Z" fill="#ffc933" stroke="#0b2545" stroke-width="1.2" stroke-linejoin="round"/></svg>';

  // great-circle points a->b as [lat, lon]
  function greatCircle(a, b, n) {
    const rad = Math.PI / 180, deg = 180 / Math.PI;
    const p = (c) => { const la = c.lat * rad, lo = c.lon * rad; return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]; };
    const A = p(a), B = p(b);
    const d = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])));
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const f = i / n;
      const s1 = d ? Math.sin((1 - f) * d) / Math.sin(d) : 1 - f, s2 = d ? Math.sin(f * d) / Math.sin(d) : f;
      const x = s1 * A[0] + s2 * B[0], y = s1 * A[1] + s2 * B[1], z = s1 * A[2] + s2 * B[2];
      pts.push([Math.atan2(z, Math.sqrt(x * x + y * y)) * deg, Math.atan2(y, x) * deg]);
    }
    return pts;
  }

  const animOn = ref(true);
  try { if (localStorage.getItem('daydream_anim') === 'off' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) animOn.value = false; } catch (e) { /* ignore */ }
  function toggleAnim() { animOn.value = !animOn.value; try { localStorage.setItem('daydream_anim', animOn.value ? 'on' : 'off'); } catch (e) { /* ignore */ } }

  const MapBox = {
    props: { nodes: Array, dots: Array, animate: Boolean, height: { type: String, default: '300px' } },
    setup(props) {
      const el = ref(null);
      let map = null, group = null, raf = 0, plane = null;

      function draw() {
        clearTimeout(raf);
        if (!map) return;
        if (group) group.remove();
        group = L.layerGroup().addTo(map);
        if (props.dots && props.dots.length) {
          const pts = [];
          props.dots.forEach((code) => {
            const a = AIR[code]; if (!a) return; pts.push([a.lat, a.lon]);
            L.circleMarker([a.lat, a.lon], { radius: 6, color: '#0b2545', weight: 2, fillColor: '#ffc933', fillOpacity: 1 })
              .bindTooltip(code, { permanent: true, direction: 'top', offset: [0, -6], className: 'apt-tip' }).addTo(group);
          });
          if (pts.length) map.fitBounds(pts, { padding: [30, 30], maxZoom: 4 });
          return;
        }
        const nodes = (props.nodes || []).filter((c) => AIR[c]);
        if (nodes.length < 2) return;
        const path = [];           // continuous, longitude-unwrapped
        const bounds = [];
        let prevLon = null;
        for (let i = 0; i < nodes.length - 1; i++) {
          const a = AIR[nodes[i]], b = AIR[nodes[i + 1]];
          const n = Math.max(16, Math.round(S_dist(a, b) / 120));
          const pts = greatCircle(a, b, n);
          // unwrap longitudes so lines never jump across the map
          pts.forEach((pt) => {
            if (prevLon !== null) { while (pt[1] - prevLon > 180) pt[1] -= 360; while (pt[1] - prevLon < -180) pt[1] += 360; }
            prevLon = pt[1];
          });
          const intl = a.iso !== b.iso;
          L.polyline(pts, { color: intl ? '#1e88e5' : '#f59e0b', weight: 3.5, opacity: .95, dashArray: intl ? null : '7 7' }).addTo(group);
          pts.forEach((pt) => { path.push(pt); bounds.push(pt); });
        }
        // airport dots (placed on the unwrapped path so they sit on the line)
        let idx = 0;
        nodes.forEach((code, i) => {
          const a = AIR[code];
          const pt = i === 0 ? path[0] : path[Math.min(path.length - 1, idx)];
          if (i < nodes.length - 1) idx += Math.max(16, Math.round(S_dist(a, AIR[nodes[i + 1]]) / 120)) + 1;
          const hub = code === HUB, end = i === 0 || i === nodes.length - 1;
          L.circleMarker(pt, { radius: hub ? 9 : end ? 7 : 6, color: '#0b2545', weight: 2, fillColor: hub ? '#ffc933' : end ? '#ffffff' : '#9ed0ff', fillOpacity: 1 })
            .bindTooltip(code + (hub && !end ? ' · hub' : '') + (!end && !hub ? ' · transit' : ''), { permanent: true, direction: 'top', offset: [0, -6], className: 'apt-tip' })
            .addTo(group);
        });
        map.fitBounds(bounds, { padding: [34, 34], maxZoom: 6 });

        if (props.animate && path.length > 1) {
          plane = L.marker(path[0], { icon: L.divIcon({ className: 'plane-icon', html: '<div class="pl">' + PLANE_SVG + '</div>', iconSize: [30, 30], iconAnchor: [15, 15] }), interactive: false, zIndexOffset: 1000 }).addTo(group);
          const total = Math.max(5000, Math.min(14000, path.length * 55));
          let elapsed = 0, last = performance.now(), curAng = null;
          const tick = () => {
            const now = performance.now();
            if (animOn.value) elapsed += now - last;
            last = now;
            let f = (elapsed % (total + 1200)) / total;
            if (f > 1) f = 1;
            const pos = f * (path.length - 1), i = Math.min(path.length - 2, Math.floor(pos)), r = pos - i;
            const a = path[i], b = path[i + 1];
            plane.setLatLng([a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]);
            const ia = Math.max(0, i - 3), ib = Math.min(path.length - 1, i + 6), z = map.getZoom();
            const pa = map.project(L.latLng(path[ia][0], path[ia][1]), z), pb = map.project(L.latLng(path[ib][0], path[ib][1]), z);
            const target = Math.atan2(pb.x - pa.x, -(pb.y - pa.y)) * 180 / Math.PI;
            if (curAng === null || f < 0.02) curAng = target;
            curAng += (((target - curAng + 540) % 360) - 180) * 0.12;   // smooth, shortest-way turn
            const ang = curAng;
            const e = plane.getElement(); if (e && e.firstChild) e.firstChild.style.transform = 'rotate(' + ang + 'deg)';
            raf = setTimeout(tick, 33);
          };
          raf = setTimeout(tick, 33);
        }
      }
      function S_dist(a, b) {
        const R = 6371, rad = Math.PI / 180, dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
        const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
        return 2 * R * Math.asin(Math.sqrt(x));
      }

      onMounted(() => {
        if (typeof L === 'undefined') return;
        map = L.map(el.value, { zoomControl: true, scrollWheelZoom: false, worldCopyJump: false, attributionControl: true }).setView([-10, 140], 3);
        map.options.minZoom = 0; map.options.maxZoom = 7;
        map.getContainer().style.background = 'linear-gradient(#9fd2f7,#cfe9ff)';
        if (CFG.MAP_TILE_URL) {
          L.tileLayer(CFG.MAP_TILE_URL, { maxZoom: 8, minZoom: 0, attribution: '&copy; OpenStreetMap contributors' }).addTo(map);
        } else if (window.WORLD_LAND) {
          // built-in offline world map (Natural Earth land), repeated left/right so long routes never fall off the edge
          const keep = window.WORLD_LAND.features.filter((f) => {
            const g = f.geometry, polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
            return !polys.some((p) => p[0].some((c) => c[1] < -60));   // drop Antarctica (distorts the projection)
          });
          [-360, 0, 360].forEach((off) => L.geoJSON({ type: 'FeatureCollection', features: keep }, {
            coordsToLatLng: (c) => L.latLng(c[1], c[0] + off),
            style: { color: '#7fb8e8', weight: 1, fillColor: '#fffaf0', fillOpacity: 1 },
            interactive: false,
          }).addTo(map));
          map.attributionControl.addAttribution('Map: Natural Earth');
        }
        draw();
        setTimeout(() => { if (map) { map.invalidateSize(); draw(); } }, 250);
      });
      Vue.watch(() => (props.nodes || []).join('>') + '|' + (props.dots || []).join(','), () => draw());
      onBeforeUnmount(() => { clearTimeout(raf); if (map) { map.remove(); map = null; } });
      return { el, animOn, toggleAnim };
    },
    template: `
      <div class="mapbox">
        <div ref="el" class="mapview" :style="{height: height}"></div>
        <div class="maplegend"><button v-if="animate" class="mapbtn" @click="toggleAnim()">{{animOn ? '⏸ Pause plane' : '▶ Play plane'}}</button><span><i class="ln"></i> International</span><span><i class="ln dash"></i> Domestic</span><span><i class="dot hubdot"></i> Hub</span><span><i class="dot"></i> Transit</span></div>
      </div>`,
  };

  /* ---------- loyalty: miles, status, badges ---------- */
  const TIERS = [
    { id: 'bronze', name: 'Bronze', min: 0, ic: '🥉' },
    { id: 'silver', name: 'Silver', min: 10000, ic: '🥈' },
    { id: 'gold', name: 'Gold', min: 30000, ic: '🥇' },
    { id: 'platinum', name: 'Platinum', min: 75000, ic: '💎' },
  ];
  const REGIONS = ['Asia', 'Europe', 'North America', 'South America', 'Oceania', 'Africa'];
  const legsOf = (b) => [b.out, b.inn].filter(Boolean).reduce((a, f) => a.concat(f.it.legs), []);
  const tripMiles = (b) => b.miles || Math.round(legsOf(b).reduce((s, l) => s + (l.dist || 0), 0) * 0.621);
  const BADGES = [
    { id: 'first', ic: 'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v2M14 11v2M14 15v2', name: 'First flight', desc: 'Book any trip', test: (s) => s.trips >= 1 },
    { id: 'five', ic: 'M7 7h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 7V4h6v3M9 11v6M15 11v6', name: 'Frequent flyer', desc: 'Book 5 trips', test: (s) => s.trips >= 5 },
    { id: 'hub', ic: 'M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z', name: 'Hub hopper', desc: 'Transit through Melbourne', test: (s) => s.viaHub },
    { id: 'return', ic: 'M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4', name: 'Round tripper', desc: 'Book a return trip', test: (s) => s.returns >= 1 },
    { id: 'dom', ic: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', name: 'Domestic dabbler', desc: 'Fly within one country', test: (s) => s.domestic },
    { id: 'biz', ic: 'M8 3h8l-1 7a3 3 0 0 1-6 0zM12 13v7M8 21h8', name: 'Business class', desc: 'Fly Business', test: (s) => s.business },
    { id: 'firstclass', ic: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5zM5 16h14', name: 'First class', desc: 'Fly First Class', test: (s) => s.first },
    { id: 'c3', ic: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18', name: 'Three regions', desc: 'Land in 3 world regions', test: (s) => s.regions >= 3 },
    { id: 'c6', ic: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z', name: 'Globetrotter', desc: 'Land in all 6 world regions', test: (s) => s.regions >= 6 },
    { id: 'ten', ic: 'M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM12 13a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM9 17h6', name: 'Passport full', desc: 'Collect 10 country stamps', test: (s) => s.countries >= 10 },
    { id: 'long', ic: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z', name: 'Long haul', desc: 'A trip over 20 hours', test: (s) => s.longest >= 1200 },
    { id: 'saver', ic: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6', name: 'Big saver', desc: 'Save $10,000 in retail value', test: (s) => s.saved >= 10000 },
    { id: 'fotd', ic: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z', name: 'Daily dreamer', desc: 'Book the Flight of the day', test: (s) => s.fotd },
  ];

  /* ---------- shareable picture ---------- */
  function rrect(x, px, py, w, h, r) {
    x.beginPath(); x.moveTo(px + r, py); x.lineTo(px + w - r, py); x.quadraticCurveTo(px + w, py, px + w, py + r);
    x.lineTo(px + w, py + h - r); x.quadraticCurveTo(px + w, py + h, px + w - r, py + h); x.lineTo(px + r, py + h);
    x.quadraticCurveTo(px, py + h, px, py + h - r); x.lineTo(px, py + r); x.quadraticCurveTo(px, py, px + r, py); x.closePath();
  }
  function fitText(x, text, weight, size, maxW) {
    let s = size;
    do { x.font = weight + ' ' + s + 'px "Segoe UI", Arial, sans-serif'; s -= 2; } while (x.measureText(text).width > maxW && s > 14);
  }
  function drawShareCard(b, tier, miles) {
    const W = 1200, H = 630, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0d47a1'); g.addColorStop(.6, '#1e88e5'); g.addColorStop(1, '#64b5f6');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(255,255,255,.12)';
    [[160, 560, 170, 42], [430, 70, 150, 30], [1010, 585, 210, 46], [700, 40, 120, 24]].forEach((e) => { x.beginPath(); x.ellipse(e[0], e[1], e[2], e[3], 0, 0, 7); x.fill(); });
    x.fillStyle = '#fff'; x.font = '900 36px "Segoe UI", Arial, sans-serif'; x.fillText('✈ DaydreamAir', 50, 72);
    x.fillStyle = 'rgba(255,255,255,.85)'; x.font = '700 17px "Segoe UI", Arial, sans-serif'; x.fillText('MELBOURNE HUB · PAY $0', 52, 100);

    const o = b.out.it, from = o.from, to = o.to;
    x.fillStyle = '#fff'; fitText(x, from + '  →  ' + to, '900', 92, 520); x.fillText(from + '  →  ' + to, 50, 215);
    x.fillStyle = 'rgba(255,255,255,.92)'; fitText(x, AIR[from].city + ' to ' + AIR[to].city, '600', 30, 520); x.fillText(AIR[from].city + ' to ' + AIR[to].city, 52, 262);

    x.fillStyle = '#ffc933'; rrect(x, 50, 300, 360, 96, 48); x.fill();
    x.fillStyle = '#3a2700'; x.font = '900 52px "Segoe UI", Arial, sans-serif'; x.fillText('PAID $0.00', 82, 366);
    x.fillStyle = '#fff'; x.font = '700 28px "Segoe UI", Arial, sans-serif'; x.fillText('Saved ' + money(b.retail) + ' in retail value', 52, 442);
    x.fillStyle = 'rgba(255,255,255,.9)'; x.font = '700 24px "Segoe UI", Arial, sans-serif';
    x.fillText(tier.name + ' · ' + miles.toLocaleString() + ' Daydream Miles', 52, 484);
    x.fillStyle = '#fff'; x.font = '900 36px "Segoe UI", Arial, sans-serif'; x.fillText('Fly anywhere. Pay nothing.', 50, 556);
    x.fillStyle = 'rgba(255,255,255,.75)'; x.font = '600 15px "Segoe UI", Arial, sans-serif'; x.fillText('Nothing was actually bought. DaydreamAir is a parody.', 52, 592);

    // mini world map
    const mx = 610, my = 80, mw = 540, s = mw / 360, mh = 145 * s;
    const P = (lat, lon) => [mx + (lon + 180) * s, my + (82 - lat) * s];
    x.save(); rrect(x, mx, my, mw, mh, 22); x.clip();
    x.fillStyle = '#cfe9ff'; x.fillRect(mx, my, mw, mh);
    if (window.WORLD_LAND) {
      x.fillStyle = '#fffaf0'; x.strokeStyle = '#8fc3ef'; x.lineWidth = 1;
      window.WORLD_LAND.features.forEach((f) => {
        const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
        polys.forEach((poly) => poly.forEach((ring) => {
          x.beginPath(); ring.forEach((pt, i) => { const q = P(pt[1], pt[0]); if (i) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); });
          x.closePath(); x.fill(); x.stroke();
        }));
      });
    }
    const nodes = [from].concat(legsOf(b).map((l) => l.to));
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = AIR[nodes[i]], d = AIR[nodes[i + 1]], pts = greatCircle(a, d, 48), intl = a.iso !== d.iso;
      x.strokeStyle = intl ? '#1e88e5' : '#f59e0b'; x.lineWidth = 3; x.setLineDash(intl ? [] : [7, 6]);
      x.beginPath();
      pts.forEach((pt, k) => { const q = P(pt[0], pt[1]); if (k && Math.abs(pt[1] - pts[k - 1][1]) < 180) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); });
      x.stroke(); x.setLineDash([]);
    }
    const seen = {};
    nodes.forEach((code) => {
      if (seen[code]) return; seen[code] = 1;
      const q = P(AIR[code].lat, AIR[code].lon);
      x.fillStyle = code === HUB ? '#ffc933' : '#fff'; x.strokeStyle = '#0b2545'; x.lineWidth = 2.5;
      x.beginPath(); x.arc(q[0], q[1], code === HUB ? 7 : 5.5, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#0b2545'; x.font = '800 13px "Segoe UI", Arial, sans-serif'; x.fillText(code, q[0] + 8, q[1] - 7);
    });
    x.restore();

    // ticket stub
    x.fillStyle = 'rgba(255,255,255,.96)'; rrect(x, mx, my + mh + 26, mw, 166, 20); x.fill();
    x.fillStyle = '#0b2545'; x.font = '900 22px "Segoe UI", Arial, sans-serif'; x.fillText('BOOKING ' + b.pnr, mx + 24, my + mh + 64);
    x.fillStyle = '#56708d'; x.font = '600 17px "Segoe UI", Arial, sans-serif';
    x.font = '600 16px "Segoe UI", Arial, sans-serif';
    const parts = legsOf(b).map((l) => l.flight + ' ' + l.from + '→' + l.to), rows = [];
    let cur = '';
    parts.forEach((p) => { const t = cur ? cur + '   ·   ' + p : p; if (x.measureText(t).width > mw - 48 && cur) { rows.push(cur); cur = p; } else cur = t; });
    if (cur) rows.push(cur);
    rows.slice(0, 3).forEach((r, i) => x.fillText(r, mx + 24, my + mh + 94 + i * 22));
    x.fillStyle = '#d4145a'; x.font = '900 18px "Segoe UI", Arial, sans-serif'; x.fillText('NOT VALID FOR TRAVEL', mx + 24, my + mh + 26 + 166 - 18);
    return c;
  }

  /* ---------- flight simulator ("Board now") ---------- */
  const SIM_MEALS = ['Pasta', 'Chicken', 'Vegan', 'Just cookies'];
  /* in-flight movies: made-up films, nothing real is streamed */
  const SIM_FILMS = [
    { id: 'layover', title: 'The Long Layover', genre: 'Drama', len: '1h 52m', bg: 'linear-gradient(160deg,#0f2a5c,#3a5a95)',
      lines: ['Gate 12. Again.', 'She had been waiting for boarding since 2019.', '"Is this seat taken?" "Only by my feelings."', 'The departure board flickered. So did her hope.', 'Final call. For dessert.'] },
    { id: 'cloud', title: 'Kevin the Cloud', genre: 'Animation', len: '1h 28m', bg: 'linear-gradient(160deg,#1f6fd1,#9cc4f2)',
      lines: ['Kevin was a small cloud with big plans.', '"I want to rain on Paris," said Kevin.', 'The wind had other ideas.', 'Kevin met a plane. They became friends.', 'Kevin rained on Paris. Paris did not mind.'] },
    { id: 'gate', title: 'Gate 404', genre: 'Thriller', len: '2h 04m', bg: 'linear-gradient(160deg,#1a2333,#4b5873)',
      lines: ['The gate was not found.', 'Nobody had ever boarded from Gate 404.', 'A boarding pass printed itself.', '"Group zero may now board."', 'The gate was, in fact, found.'] },
    { id: 'tray', title: 'Tray Table Up', genre: 'Documentary', len: '58m', bg: 'linear-gradient(160deg,#5a6478,#c3cbd8)',
      lines: ['Every year, millions of tray tables go up.', 'Few people ask why.', 'We followed one tray table for a whole flight.', 'It went down. Then it went up.', 'A story of resilience.'] },
    { id: 'romance', title: 'Window or Aisle', genre: 'Romance', len: '1h 46m', bg: 'linear-gradient(160deg,#0f2a5c,#7d8fc4)',
      lines: ['He liked the window.', 'She liked the aisle.', 'Seat B was the only thing between them.', 'Then they both upgraded.', 'Free, obviously.'] },
  ];  const FlightSim = {
    props: ['b'],
    components: { 'ad-slot': AdSlot },
    data: () => ({ AIR, meals: SIM_MEALS, films: SIM_FILMS, f: 0, started: false, finished: false, meal: '', timer: null, film: null, adLeft: 0, mf: 0, mPaused: false, mTimer: null }),
    computed: {
      legs() { return legsOf(this.b); },
      totalDur() { return this.legs.reduce((s, l) => s + l.dur, 0); },
      cur() {
        let acc = 0; const t = this.f * this.totalDur;
        for (let i = 0; i < this.legs.length; i++) {
          const d = this.legs[i].dur;
          if (t <= acc + d || i === this.legs.length - 1) return { i, lf: Math.min(1, Math.max(0, (t - acc) / d)) };
          acc += d;
        }
        return { i: 0, lf: 0 };
      },
      leg() { return this.legs[this.cur.i]; },
      alt() { const f = this.cur.lf, m = 35000, a = f < .15 ? m * f / .15 : f > .85 ? m * (1 - f) / .15 : m; return Math.round(a / 100) * 100; },
      speed() { return Math.round((this.alt ? 250 + (this.alt / 35000) * 600 : 0) / 10) * 10; },
      phase() {
        const f = this.cur.lf;
        if (!this.started) return 'Boarding';
        if (this.finished) return 'Arrived';
        return f < .05 ? 'Taxi & take-off' : f < .15 ? 'Climbing' : f < .85 ? 'Cruising' : f < .96 ? 'Descending' : 'Landing';
      },
      remaining() { return S.dur(Math.round(this.totalDur * (1 - this.f))); },
      line() {
        const city = AIR[this.leg.to].city, ph = this.phase;
        const cruise = ['This is your captain. Smooth air ahead. The cloud on your left is called Kevin.', 'Fun fact: you paid exactly $0.00 for this flight.', 'Our crew will now serve absolutely nothing, with a smile.', 'If you look out the window you will see more window.', 'Please remain seated. Or float. Both are free.'];
        if (ph === 'Boarding') return 'Welcome aboard DaydreamAir. Please stow your imagination in the overhead locker.';
        if (ph === 'Taxi & take-off') return 'Cabin crew, prepare for take-off. Fasten your seatbelts. There is nothing to be afraid of.';
        if (ph === 'Climbing') return 'We are climbing to 35,000 feet. Your wallet remains at zero feet.';
        if (ph === 'Cruising') return cruise[Math.floor(this.f * 40) % cruise.length];
        if (ph === 'Descending') return 'We are starting our descent. Please return your tray table and your dreams to the upright position.';
        if (ph === 'Landing') return 'Welcome to ' + city + '! Thank you for flying DaydreamAir.';
        return 'You have arrived. Your passport has been stamped.';
      },
      lastCity() { return AIR[this.legs[this.legs.length - 1].to].city; },
      adKind() { return (CFG.ADSENSE_SLOTS || {}).movie ? 'movie' : 'side'; },
      adsOff() { return !!(CFG.ADSENSE_CLIENT && (CFG.ADSENSE_SLOTS || {})[this.adKind]) && consent.value === 'no'; },
      subtitle() { const l = this.film ? this.film.lines : []; return l.length ? l[Math.min(l.length - 1, Math.floor(this.mf * l.length))] : ''; },
    },

    methods: {
      start() {
        this.started = true; this.finished = false; this.f = 0; this.meal = '';
        clearInterval(this.timer);
        const secs = Math.min(70, 16 + this.legs.length * 12);
        this.timer = setInterval(() => {
          this.f = Math.min(1, this.f + 0.1 / secs);
          if (this.f >= 1) { this.finished = true; clearInterval(this.timer); }
        }, 100);
      },
      dur: (m) => S.dur(m),
      watch(fl) {
        clearInterval(this.mTimer); this.film = fl; this.mf = 0; this.mPaused = false;
        this.adLeft = this.adsOff ? 0 : (CFG.AD_BREAK_SECONDS || 5);
        this.mTimer = setInterval(() => {
          if (this.adLeft > 0) { this.adLeft = Math.max(0, +(this.adLeft - 0.1).toFixed(1)); return; }
          if (this.mPaused) return;
          this.mf = Math.min(1, this.mf + 0.1 / 30);
          if (this.mf >= 1) clearInterval(this.mTimer);
        }, 100);
      },
      skipAd() { this.adLeft = 0; },
      closeFilm() { clearInterval(this.mTimer); this.film = null; },
    },
    beforeUnmount() { clearInterval(this.timer); clearInterval(this.mTimer); },
    template: `
      <div class="card sim">
        <div class="row">
          <b class="card-t">In-flight experience</b><span class="sp"></span>
          <button class="btn sm" v-if="!started" @click="start()">Board now →</button>
          <button class="btn alt sm" v-else-if="finished" @click="start()">Fly again</button>
        </div>
        <div class="simline">{{line}}</div>
        <template v-if="started">
          <div class="simleg">{{leg.flight}} · {{AIR[leg.from].city}} → {{AIR[leg.to].city}} <span class="tag">{{phase}}</span>
            <span class="hint" v-if="legs.length>1"> · flight {{cur.i+1}} of {{legs.length}}</span></div>
          <div class="simbar"><i :style="{width: (cur.lf*100)+'%'}"></i><span class="simplane" :style="{left: (cur.lf*100)+'%'}">✈</span></div>
          <div class="simstats">
            <div><small>Altitude</small><b>{{alt.toLocaleString()}} ft</b></div>
            <div><small>Ground speed</small><b>{{speed}} km/h</b></div>
            <div><small>Time to go (whole trip)</small><b>{{remaining}}</b></div>
          </div>
          <div v-if="phase==='Cruising' && !meal" class="meals"><small>Choose your meal (free, obviously):</small>
            <button class="chip" v-for="m in meals" :key="m" @click="meal=m">{{m}}</button></div>
          <div v-if="meal" class="hint">Enjoying: {{meal}}. Bon appétit.</div>
          <div class="ife" v-if="!finished || film">
            <div class="row"><b class="card-t">Seatback screen</b><span class="sp"></span><span class="hint">Free films, no headphones needed</span></div>
            <div class="ife-shelf" v-if="!film">
              <button class="ife-film" v-for="m in films" :key="m.id" @click="watch(m)">
                <span class="ife-poster" :style="{background: m.bg}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
                <b>{{m.title}}</b><small>{{m.genre}} · {{m.len}}</small>
              </button>
            </div>
            <div class="ife-screen" v-else>
              <div v-if="adLeft > 0" class="ife-ad">
                <div class="ife-adbar"><span>Ad break · your film starts in {{Math.ceil(adLeft)}}</span><button class="linklike" v-if="adLeft <= 2" @click="skipAd()">Skip ad</button></div>
                <ad-slot :kind="adKind"></ad-slot>
              </div>
              <template v-else>
                <div class="ife-view" :style="{background: film.bg}" :class="{paused: mPaused}">
                  <i class="ife-c c1"></i><i class="ife-c c2"></i><i class="ife-c c3"></i>
                  <span class="ife-title" v-if="mf < 0.08">{{film.title}}</span>
                  <span class="ife-sub" v-else-if="mf < 1">{{subtitle}}</span>
                  <span class="ife-title" v-else>The end</span>
                </div>
                <div class="ife-ctl">
                  <button class="btn alt sm" @click="mPaused=!mPaused" :disabled="mf>=1">{{mPaused ? 'Play' : 'Pause'}}</button>
                  <div class="simbar ife-bar"><i :style="{width: (mf*100)+'%'}"></i></div>
                  <button class="btn alt sm" @click="closeFilm()">Back to films</button>
                </div>
              </template>
            </div>
          </div>          <div v-if="finished" class="simdone">Welcome to {{lastCity}}! Check your <b>Passport</b> for the new stamps.</div>
        </template>
      </div>`,
  };

  /* ---------- ticket (map + boarding passes + share + sim) ---------- */
  const CAB_NAMES = { economy: 'Economy', premium: 'Premium Economy', business: 'Business', first: 'First Class' };
  const SEATS = { first: [1, 3, 'AK'], business: [4, 9, 'ACDF'], premium: [10, 16, 'ACDF'], economy: [20, 48, 'ABCDEF'] };
  const TAGLINE = { first: 'THE GOLD STANDARD OF NOTHING', business: 'BUSINESS CLASS', premium: 'PREMIUM ECONOMY', economy: 'FLY ANYWHERE. PAY NOTHING.' };
  const TicketView = {
    components: { 'map-box': MapBox, 'flight-sim': FlightSim },
    props: ['b', 'tier', 'miles'],
    data: () => ({ AIR, img: '', msg: '', showSim: false }),
    computed: {
      nodes() {
        const of = (f) => [f.it.legs[0].from].concat(f.it.legs.map((l) => l.to));
        const o = of(this.b.out);
        return this.b.inn ? o.concat(of(this.b.inn).slice(1)) : o;
      },
      names() { return this.b.passengers.map((p) => p.first + ' ' + p.last).join(', '); },
      shareText() { return 'I just flew ' + AIR[this.b.out.it.from].city + ' → ' + AIR[this.b.out.it.to].city + ' for $0.00 on DaydreamAir ✈️ (nothing was actually bought!)'; },
    },
    methods: {
      tm(utc, code) { return S.time(utc, AIR[code].tz); },
      dt(utc, code) { return S.date(utc, AIR[code].tz); },
      cab(id) { return CAB_NAMES[id] || id; },
      tagline(id) { return TAGLINE[id] || ''; },
      dur: (m) => S.dur(m),
      seats(f, l) {
        const r = SEATS[f.cabin] || SEATS.economy;
        return this.b.passengers.map((p, i) => {
          const h = S.hash(this.b.pnr + l.flight + i);
          return (r[0] + h % (r[1] - r[0] + 1)) + r[2][Math.floor(h / 8) % r[2].length];
        }).join(', ');
      },
      gate(l) { const h = S.hash(this.b.pnr + l.from + l.flight); return 'ABCD'[h % 4] + (1 + Math.floor(h / 4) % 28); },
      boarding(l) { return S.time(l.depUtc - 40, AIR[l.from].tz); },
      group(f) { return { first: '1', business: '1', premium: '2', economy: '3' }[f.cabin] || '3'; },
      bars(seed) {
        let h = S.hash(seed), x = 0; const out = [];
        for (let i = 0; i < 46; i++) {
          h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
          const w = 1 + (h >>> 28) % 4;
          if (i % 2 === 0) out.push({ x, w });
          x += w;
        }
        return { bars: out, width: x };
      },
      tilt(e) {
        const el = e.currentTarget, r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        el.style.setProperty('--rx', (-py * 7).toFixed(2) + 'deg');
        el.style.setProperty('--ry', (px * 9).toFixed(2) + 'deg');
        el.style.setProperty('--mx', ((px + .5) * 100).toFixed(1) + '%');
      },
      untilt(e) { const el = e.currentTarget; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); el.style.setProperty('--mx', '50%'); },
      async share() {
        this.msg = '';
        try {
          const c = drawShareCard(this.b, this.tier, this.miles);
          this.img = c.toDataURL('image/png');
          const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
          const file = new File([blob], 'daydreamair-' + this.b.pnr + '.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try { await navigator.share({ files: [file], title: 'DaydreamAir', text: this.shareText }); this.msg = 'Shared'; return; } catch (e) { /* cancelled: fall through to download */ }
          }
          const url = URL.createObjectURL(blob), a = document.createElement('a');
          a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
          this.msg = 'Picture saved to your downloads. You can also long-press or right-click it below.';
        } catch (e) { this.msg = 'Could not make the picture on this browser.'; }
      },
      async copy() {
        try { await navigator.clipboard.writeText(this.shareText); this.msg = 'Caption copied'; } catch (e) { this.msg = 'Copy blocked by this browser. Select the text and copy it yourself.'; }
      },
    },
    template: `
      <div>
        <div class="tkt-stack">
          <template v-for="(f,k) in [b.out, b.inn].filter(Boolean)" :key="k">
            <div class="tkt" :class="'tk-'+f.cabin" v-for="(l,li) in f.it.legs" :key="l.flight + l.depUtc"
                 :style="{animationDelay: ((k*f.it.legs.length+li)*0.35+0.1)+'s'}" @mousemove="tilt" @mouseleave="untilt">
              <div class="tk-main">
                <div class="tk-top">
                  <span class="tk-brand">✈ DaydreamAir</span>
                  <span class="tk-class">{{cab(f.cabin)}}</span>
                </div>
                <div class="tk-route">
                  <div class="tk-city"><small>FROM</small><b>{{l.from}}</b><span>{{AIR[l.from].city}}</span></div>
                  <div class="tk-mid"><i></i><span class="tk-plane">✈</span><i></i><em>{{dur(l.dur)}}</em></div>
                  <div class="tk-city r"><small>TO</small><b>{{l.to}}</b><span>{{AIR[l.to].city}}</span></div>
                </div>
                <div class="tk-info">
                  <div class="wide"><small>Passenger</small><b>{{names}}</b></div>
                  <div><small>Flight</small><b>{{l.flight}}</b></div>
                  <div><small>Date</small><b>{{dt(l.depUtc,l.from)}}</b></div>
                  <div><small>Boarding</small><b>{{boarding(l)}}</b></div>
                  <div><small>Departs</small><b>{{tm(l.depUtc,l.from)}}</b></div>
                  <div><small>Gate</small><b>{{gate(l)}}</b></div>
                  <div><small>Seat</small><b>{{seats(f,l)}}</b></div>
                </div>
                <div class="tk-foot"><span>{{k===0?'OUTBOUND':'RETURN'}} · BOOKING {{b.pnr}}</span><span>{{tagline(f.cabin)}}</span></div>
              </div>
              <div class="tk-stub">
                <div class="tk-sc">{{l.from}} <span>✈</span> {{l.to}}</div>
                <div class="tk-sg"><div><small>Seat</small><b>{{seats(f,l)}}</b></div><div><small>Gate</small><b>{{gate(l)}}</b></div><div><small>Group</small><b>{{group(f)}}</b></div></div>
                <svg class="tk-bar" :viewBox="'0 0 '+bars(b.pnr+l.flight).width+' 40'" preserveAspectRatio="none" aria-hidden="true"><rect v-for="(r,i) in bars(b.pnr+l.flight).bars" :key="i" :x="r.x" y="0" :width="r.w" height="40"/></svg>
                <div class="tk-pn">{{b.pnr}} · {{l.flight}}</div>
                <span class="tk-void">NOT VALID FOR TRAVEL</span>
              </div>
              <i class="tk-shine"></i>
            </div>
          </template>
        </div>
        <p class="hint" v-if="b.addons && b.addons.length">Extras: {{b.addons.join(', ')}}</p>
        <div class="row" style="margin:12px 0">
          <button class="btn sm" @click="showSim=!showSim"><template v-if="!showSim"><svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19h20M3.5 15.5l4.2 1.2 13-6.4c1.1-.6 1.4-1.9.6-2.6-.6-.5-1.5-.6-2.3-.2l-3.6 1.8L8 5.6 6.3 6.4l4.6 4.1-3.7 1.8-2.6-1.4-1.4.7z"/></svg></template>{{showSim ? 'Hide cockpit' : 'Board now'}}</button>
          <button class="btn alt sm" @click="share()"><svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7.5 7.5L12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>Share my trip</button>
          <button class="btn alt sm" @click="copy()"><svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>Copy caption</button>
          <span class="hint">{{msg}}</span>
        </div>
        <flight-sim v-if="showSim" :b="b" style="margin-bottom:14px"></flight-sim>
        <div v-if="img" class="card" style="padding:10px;margin-bottom:14px"><img :src="img" alt="Share picture" style="width:100%;border-radius:12px;display:block"></div>
        <div class="card" style="padding:12px;margin-bottom:14px">
          <b>Your imaginary flight path</b>
          <map-box :nodes="nodes" :animate="true" height="340px"></map-box>
        </div>
      </div>`,
  };

  /* ---------- app ---------- */
  const App = {
    components: { 'it-card': ItCard, 'ad-slot': AdSlot, 'map-box': MapBox, 'ticket-view': TicketView, 'flight-sim': FlightSim },
    setup() {
      const view = ref('book');           // book | timetable | trips
      const step = ref('search');         // search | outbound | inbound | addons | passengers | checkout | processing | done
      const mode = ref('intl');           // dom | intl
      const trip = ref('oneway');
      const domIso = ref('AU');
      const fromIso = ref('AU');
      const fromCode = ref('MEL');
      const toIso = ref('JP');
      const toCode = ref('HND');
      const departDate = ref(todayStr(7));
      const returnDate = ref(todayStr(14));
      const pax = ref(1);
      const error = ref('');
      const outList = ref([]);
      const inList = ref([]);
      const sel = reactive({ out: null, inn: null });
      const addons = reactive({});
      const passengers = ref([{ first: '', last: '' }]);
      const email = ref('');
      const booking = ref(null);
      const procMsg = ref(PROC[0]);
      const trips = ref([]);
      const openTrip = ref('');
      const toasts = ref([]);
      const ttQuery = ref('');
      const ttRegion = ref('All');
      const ttDir = ref('out');
      const ttOpen = reactive({});

      try { trips.value = JSON.parse(localStorage.getItem('daydream_trips') || '[]'); } catch (e) { trips.value = []; }

      /* destinations */
      const regions = ['Asia', 'Europe', 'North America', 'South America', 'Oceania', 'Africa'];
      const countryGroups = computed(() => regions.map((r) => ({
        region: r,
        items: Object.values(CTRY).filter((c) => c.region === r).sort((a, b) => a.name.localeCompare(b.name)),
      })));
      // countries with 2+ airports can have domestic trips
      const domCountries = computed(() => Object.values(CTRY)
        .filter((c) => allAirports.filter((a) => a.iso === c.iso).length > 1)
        .sort((a, b) => (b.iso === 'AU') - (a.iso === 'AU') || a.name.localeCompare(b.name)));
      const airportsOf = (iso) => allAirports.filter((a) => a.iso === iso)
        .sort((a, b) => (a.code === HUB ? -1 : b.code === HUB ? 1 : 0) || (b.major - a.major) || S.chainTo(a.code).length - S.chainTo(b.code).length || a.city.localeCompare(b.city));
      const fromAirports = computed(() => airportsOf(fromIso.value));
      const toAirports = computed(() => airportsOf(toIso.value));
      const fromA = computed(() => AIR[fromCode.value]);
      const toA = computed(() => AIR[toCode.value]);
      const airportLabel = (a) => a.city + ' (' + a.code + ')';
      const routeNodes = computed(() => (fromCode.value && toCode.value && fromCode.value !== toCode.value) ? S.route(fromCode.value, toCode.value) : []);
      const routeText = computed(() => routeNodes.value.map((c) => AIR[c].city + ' (' + c + ')').join(' → '));
      const isIntl = computed(() => routeNodes.value.some((c, i) => i > 0 && AIR[c].iso !== AIR[routeNodes.value[i - 1]].iso));
      const doneNodes = computed(() => {
        const b = booking.value; if (!b) return [];
        const nodesOf = (f) => [f.it.legs[0].from].concat(f.it.legs.map((l) => l.to));
        const out = nodesOf(b.out);
        return b.inn ? out.concat(nodesOf(b.inn).slice(1)) : out;
      });
      const viaHub = computed(() => routeNodes.value.length > 2 && routeNodes.value.slice(1, -1).includes(HUB));

      function setMode(m) {
        mode.value = m;
        if (m === 'dom') { domIso.value = 'AU'; onDomCountry(); fromCode.value = HUB; toCode.value = 'SYD'; }
        else { fromIso.value = 'AU'; fromCode.value = HUB; toIso.value = 'JP'; toCode.value = 'HND'; }
      }
      function onDomCountry() {
        fromIso.value = toIso.value = domIso.value;
        const l = airportsOf(domIso.value);
        fromCode.value = l[0].code; toCode.value = l[1].code;
      }
      function onFromCountry() { fromCode.value = airportsOf(fromIso.value)[0].code; if (toIso.value === fromIso.value) { toIso.value = fromIso.value === 'AU' ? 'JP' : 'AU'; onToCountry(); } }
      function onToCountry() { toCode.value = airportsOf(toIso.value)[0].code; }
      function swap() {
        const a = [fromIso.value, fromCode.value];
        fromIso.value = toIso.value; fromCode.value = toCode.value; toIso.value = a[0]; toCode.value = a[1];
      }
      function setDest(code) {
        const a = AIR[code];
        mode.value = a.iso === 'AU' ? 'dom' : 'intl';
        domIso.value = 'AU';
        fromIso.value = 'AU'; fromCode.value = HUB;
        toIso.value = a.iso; toCode.value = code;
        if (code === HUB) { fromCode.value = 'SYD'; }
      }
      function surprise() {
        const pool = allAirports.filter((a) => a.code !== HUB);
        const a = rnd(pool), b = rnd(pool.filter((x) => x.iso !== a.iso));
        mode.value = 'intl'; fromIso.value = a.iso; fromCode.value = a.code; toIso.value = b.iso; toCode.value = b.code;
      }

      /* flow */
      const stepNames = [['search', 'Search'], ['flights', 'Flights'], ['passengers', 'Travellers'], ['addons', 'Extras'], ['checkout', 'Checkout']];
      const stepIndex = computed(() => ({ search: 0, outbound: 1, inbound: 1, passengers: 2, addons: 3, checkout: 4, processing: 4, done: 5 }[step.value]));

      function doSearch() {
        error.value = '';
        if (!fromCode.value || !toCode.value) { error.value = 'Pick where from and where to.'; return; }
        if (fromCode.value === toCode.value) { error.value = 'Departure and destination are the same airport.'; return; }
        if (mode.value === 'intl' && fromIso.value === toIso.value) { error.value = 'International trips need two different countries. Use Domestic for flights within one country.'; return; }
        if (departDate.value < todayStr(0)) { error.value = 'Departure date is in the past.'; return; }
        if (trip.value === 'return' && returnDate.value < departDate.value) { error.value = 'Return date is before departure.'; return; }
        outList.value = S.search(fromCode.value, toCode.value, departDate.value);
        sel.out = null; sel.inn = null;
        step.value = 'outbound';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      function pickOut(it, cabin) {
        sel.out = { it, cabin };
        if (trip.value === 'return') {
          inList.value = S.search(toCode.value, fromCode.value, returnDate.value).filter((x) => x.depUtc >= it.arrUtc + 180);
          step.value = 'inbound';
        } else { toPassengers(); return; }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      function pickIn(it, cabin) { sel.inn = { it, cabin }; toPassengers(); }
      function toPassengers() {
        const n = pax.value;
        while (passengers.value.length < n) passengers.value.push({ first: '', last: '' });
        passengers.value.length = n;
        step.value = 'passengers';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      const passOk = computed(() => passengers.value.every((p) => p.first.trim() && p.last.trim()) && /.+@.+\..+/.test(email.value));
      function toggleAddon(id) { addons[id] = !addons[id]; }

      /* money (all fake) */
      const flightsRetail = computed(() => {
        let t = 0;
        if (sel.out) t += S.fare(sel.out.it, sel.out.cabin);
        if (sel.inn) t += S.fare(sel.inn.it, sel.inn.cabin);
        return t * pax.value;
      });
      const addonsRetail = computed(() => ADDONS.filter((a) => addons[a.id]).reduce((s, a) => s + a.retail, 0) * pax.value);
      const retailTotal = computed(() => flightsRetail.value + addonsRetail.value);
      const cabinName = (id) => CABINS.find((c) => c.id === id).name;

      function pay() {
        step.value = 'processing';
        let i = 0;
        const iv = setInterval(() => { i = (i + 1) % PROC.length; procMsg.value = PROC[i]; }, 800);
        setTimeout(() => {
          clearInterval(iv);
          const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
          let pnr = ''; for (let k = 0; k < 6; k++) pnr += chars[Math.floor(Math.random() * chars.length)];
          booking.value = {
            pnr, at: new Date().toISOString(), trip: trip.value, pax: pax.value,
            out: JSON.parse(JSON.stringify(sel.out)),
            inn: sel.inn ? JSON.parse(JSON.stringify(sel.inn)) : null,
            passengers: JSON.parse(JSON.stringify(passengers.value)),
            addons: ADDONS.filter((a) => addons[a.id]).map((a) => a.name),
            retail: retailTotal.value, miles: calcMiles(), fotd: toCode.value === fotd.value.code,
          };
          trips.value.unshift(booking.value); tripsToday.value++;
          try { localStorage.setItem('daydream_trips', JSON.stringify(trips.value.slice(0, 30))); } catch (e) { /* ignore */ }
          totalSaved.value += retailTotal.value;
          try { localStorage.setItem('daydream_saved', String(totalSaved.value)); } catch (e) { /* ignore */ }
          step.value = 'done';
          window.scrollTo({ top: 0, behavior: 'smooth' });
          confetti();
        }, 3600);
      }
      const totalSaved = ref(0);
      try { totalSaved.value = +localStorage.getItem('daydream_saved') || 0; } catch (e) { /* ignore */ }

      function reset() {
        step.value = 'search'; view.value = 'book'; sel.out = null; sel.inn = null;
        Object.keys(addons).forEach((k) => delete addons[k]);
        passengers.value = [{ first: '', last: '' }]; email.value = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      function goto(v) { view.value = v; window.scrollTo({ top: 0 }); }

      /* timetable */
      const ttCountries = computed(() => {
        const q = ttQuery.value.trim().toLowerCase();
        return Object.values(CTRY).filter((c) => {
          if (ttRegion.value !== 'All' && c.region !== ttRegion.value) return false;
          if (!q) return true;
          if (c.name.toLowerCase().includes(q)) return true;
          return allAirports.some((a) => a.iso === c.iso && (a.city.toLowerCase().includes(q) || a.code.toLowerCase() === q));
        }).sort((a, b) => (b.iso === 'AU') - (a.iso === 'AU') || a.name.localeCompare(b.name));
      });
      const ttRows = (iso) => S.countryRows(iso, ttDir.value === 'in');
      const ttFirst = (iso) => ttRows(iso)[0];
      function ttToggle(iso) { ttOpen[iso] = !ttOpen[iso]; }

      /* "someone just booked" */
      let timer = null;
      function pushToast() {
        const dst = rnd(allAirports.filter((a) => a.code !== HUB));
        const from = rnd(allAirports);
        const cabin = rnd(['Economy', 'Economy', 'Premium Economy', 'Business']);
        const t = { id: Date.now() + Math.random(), name: rnd(NAMES), from: from.city, org: rnd(allAirports.filter((a) => a.iso !== dst.iso)).city, dst: dst.city, code: dst.code, country: dst.country, cabin };
        toasts.value.push(t); tripsToday.value += 1 + Math.floor(Math.random() * 3);
        if (toasts.value.length > 1) toasts.value.shift();
        setTimeout(() => { toasts.value = toasts.value.filter((x) => x.id !== t.id); }, 5000);
      }
      function schedule() {
        const min = (CFG.TOAST_MIN_SECONDS || 45) * 1000, max = (CFG.TOAST_MAX_SECONDS || 90) * 1000;
        timer = setTimeout(() => { pushToast(); schedule(); }, min + Math.random() * (max - min));
      }
      function toastClick(t) { setDest(t.code); view.value = 'book'; step.value = 'search'; toasts.value = toasts.value.filter((x) => x.id !== t.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      onMounted(() => { setTimeout(pushToast, (CFG.TOAST_FIRST_SECONDS || 20) * 1000); schedule(); });
      onBeforeUnmount(() => clearTimeout(timer));

      /* confetti */
      function confetti() {
        const c = document.getElementById('confetti'); if (!c) return;
        const ctx = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
        const cols = ['#1e88e5', '#ffc933', '#64b5f6', '#ffffff', '#ffe066', '#0d47a1'];
        const ps = Array.from({ length: 180 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, vx: (Math.random() - .5) * 5, vy: 2 + Math.random() * 5, s: 5 + Math.random() * 7, c: rnd(cols), r: Math.random() * 6 }));
        let f = 0;
        (function tick() {
          ctx.clearRect(0, 0, c.width, c.height);
          ps.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += .06; p.r += .15; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); ctx.restore(); });
          if (++f < 220) requestAnimationFrame(tick); else ctx.clearRect(0, 0, c.width, c.height);
        })();
      }

      /* helpers for template */
      const tm = (utc, code) => S.time(utc, AIR[code].tz);
      const dt = (utc, code) => S.date(utc, AIR[code].tz);
      const routeOf = (b) => AIR[b.out.it.from].city + ' → ' + AIR[b.out.it.to].city;
      const fmtDur = S.dur;

      /* ---- passport, miles, status ---- */
      const chrono = computed(() => trips.value.slice().reverse());
      const stamps = computed(() => {
        const seen = {}, out = [];
        chrono.value.forEach((b) => legsOf(b).forEach((l) => {
          const a = AIR[l.to], c = CTRY[a.iso];
          if (seen[a.iso]) return; seen[a.iso] = 1;
          out.push({ iso: a.iso, name: c.name, region: c.region, code: a.code, city: a.city, when: S.date(l.arrUtc, a.tz), rot: (S.hash(a.iso) % 17) - 8, hue: REGIONS.indexOf(c.region) });
        }));
        return out;
      });
      const miles = computed(() => trips.value.reduce((s, b) => s + tripMiles(b), 0));
      const tier = computed(() => TIERS.filter((t) => miles.value >= t.min).pop());
      const nextTier = computed(() => TIERS.find((t) => t.min > miles.value) || null);
      const tierPct = computed(() => { const n = nextTier.value, t = tier.value; return n ? Math.round((miles.value - t.min) / (n.min - t.min) * 100) : 100; });
      const stat = computed(() => {
        const bs = trips.value, regs = {};
        stamps.value.forEach((s) => { regs[s.region] = 1; });
        return {
          trips: bs.length,
          returns: bs.filter((b) => b.trip === 'return').length,
          viaHub: bs.some((b) => [b.out, b.inn].filter(Boolean).some((f) => f.it.legs.some((l, i) => l.to === HUB && i < f.it.legs.length - 1))),
          domestic: bs.some((b) => b.out.it.legs.every((l) => l.type === 'dom')),
          business: bs.some((b) => [b.out, b.inn].filter(Boolean).some((f) => f.cabin === 'business')),
          first: bs.some((b) => [b.out, b.inn].filter(Boolean).some((f) => f.cabin === 'first')),
          regions: Object.keys(regs).length,
          countries: stamps.value.length,
          longest: bs.reduce((m, b) => Math.max(m, b.out.it.total, b.inn ? b.inn.it.total : 0), 0),
          saved: bs.reduce((s, b) => s + (b.retail || 0), 0),
          fotd: bs.some((b) => b.fotd),
        };
      });
      const badges = computed(() => BADGES.map((b) => Object.assign({}, b, { got: b.test(stat.value) })));
      const stampCodes = computed(() => stamps.value.map((s) => s.code));
      const regionHit = computed(() => REGIONS.map((r) => ({ r, got: stamps.value.some((s) => s.region === r) })));

      /* ---- flight of the day + live counter ---- */
      const now = ref(Date.now());
      const fotd = computed(() => {
        const d = new Date(now.value), key = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
        const pool = allAirports.filter((a) => a.code !== HUB).sort((a, b) => (a.code < b.code ? -1 : 1));
        return pool[S.hash('fotd' + key) % pool.length];
      });
      const fotdLeft = computed(() => {
        const d = new Date(now.value), end = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
        const s = Math.max(0, Math.floor((end - d) / 1000)), p = (n) => String(n).padStart(2, '0');
        return p(Math.floor(s / 3600)) + ':' + p(Math.floor(s % 3600 / 60)) + ':' + p(s % 60);
      });
      function grabFotd() { setDest(fotd.value.code); doSearch(); }
      const tripsToday = ref((() => { const d = new Date(); return 1200 + Math.round((d.getHours() * 60 + d.getMinutes()) * 7.3) + (S.hash('t' + d.toDateString()) % 300); })());
      let clock = null;
      onMounted(() => { clock = setInterval(() => { now.value = Date.now(); }, 1000); });
      onBeforeUnmount(() => clearInterval(clock));
      function calcMiles() {
        const km = [sel.out, sel.inn].filter(Boolean).reduce((s, f) => s + f.it.legs.reduce((x, l) => x + l.dist, 0), 0);
        return Math.round(km * 0.621 * (toCode.value === fotd.value.code ? 2 : 1));
      }

      /* ---- destination card ---- */
      const destInfo = computed(() => {
        const a = toA.value; if (!a) return null;
        const c = CTRY[a.iso], p = (window.PLACES || {})[a.iso];
        const diff = a.tz - AIR[HUB].tz, lat = Math.abs(a.lat);
        const d = new Date(departDate.value + 'T00:00:00'), doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
        const season = Math.cos(2 * Math.PI * (doy - 200) / 365) * (a.lat >= 0 ? 1 : -1);
        const temp = Math.round(32 - 0.5 * lat + season * 0.22 * lat);
        const conds = ['Sunny ☀️', 'Partly cloudy ⛅', 'Clear skies 🌤️', 'Light showers 🌦️', 'Breezy 🍃'];
        const n = allAirports.filter((x) => x.iso === a.iso).length;
        return {
          city: a.city, country: c.name, region: c.region,
          lang: p ? p[0] : null, hello: p ? p[1] : 'Hello',
          fact: p ? p[2] : (a.city + ' is one of ' + n + ' DaydreamAir airport' + (n > 1 ? 's' : '') + ' in ' + c.name + '.'),
          km: Math.round(S.dist(HUB, a.code)).toLocaleString(),
          timeDiff: diff === 0 ? 'Same time as Melbourne' : Math.abs(diff) + 'h ' + (diff > 0 ? 'ahead of' : 'behind') + ' Melbourne',
          temp, cond: temp < 2 ? 'Snow flurries ❄️' : conds[S.hash(a.code + departDate.value) % conds.length],
          localTime: S.time(Date.now() / 60000, a.tz),
        };
      });

      const more = { stamps, miles, tier, nextTier, tierPct, stat, badges, stampCodes, regionHit, fotd, fotdLeft, grabFotd, tripsToday, destInfo, now, REGIONS };
      return {
        consent, consentOpen, setConsent, tipUrl: CFG.TIP_URL || '',
        ...more,
        view, step, mode, trip, domIso, fromIso, fromCode, toIso, toCode, departDate, returnDate, pax, error, outList, inList, sel, addons,
        passengers, email, booking, procMsg, trips, openTrip, toasts, ttQuery, ttRegion, ttDir, ttOpen,
        regions, countryGroups, domCountries, fromAirports, toAirports, fromA, toA, airportLabel, routeText, routeNodes, doneNodes, viaHub, isIntl,
        setMode, onDomCountry, onFromCountry, onToCountry, swap, surprise,
        stepNames, stepIndex, doSearch, pickOut, pickIn, toPassengers, passOk, toggleAddon,
        flightsRetail, addonsRetail, retailTotal, cabinName, pay, reset, goto, totalSaved,
        ttCountries, ttRows, ttFirst, ttToggle, toastClick,
        CABINS, ADDONS, AIR, CTRY, HUB, S, money, tm, dt, routeOf, fmtDur, today: todayStr(0),
      };
    },
  };

  createApp(App).mount('#app');
})();
