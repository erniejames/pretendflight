/* DaydreamAir timetable engine.
   - Every airport has a parent; gateways (a country's major airport) hang off MEL.
   - International leg (different country): ONE flight per day.
   - Domestic leg (same country): FOUR flights per day.
   - Smaller airports are only reachable through their parent major airport. */
(function () {
  const HUB = 'MEL';
  const AIR = {};
  const CTRY = {};

  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h; };

  window.COUNTRY_DATA.trim().split('\n').forEach((l) => {
    const [iso, name, region, tz, code, city, lat, lon] = l.split('|');
    CTRY[iso] = { iso, name, region, tz: +tz, gateway: code };
    AIR[code] = { code, city, iso, lat: +lat, lon: +lon, tz: +tz, parent: iso === 'AU' ? null : HUB };
  });
  window.EXTRA_DATA.trim().split('\n').forEach((l) => {
    const [iso, code, city, lat, lon, parent, tz] = l.split('|');
    AIR[code] = { code, city, iso, lat: +lat, lon: +lon, tz: tz !== undefined ? +tz : CTRY[iso].tz, parent };
  });
  Object.values(AIR).forEach((a) => { a.major = a.parent === HUB; a.country = CTRY[a.iso].name; });

  const legType = (a, b) => (AIR[a].iso === AIR[b].iso ? 'dom' : 'intl');

  function dist(a, b) {
    const R = 6371, rad = Math.PI / 180;
    const A = AIR[a], B = AIR[b];
    const dLat = (B.lat - A.lat) * rad, dLon = (B.lon - A.lon) * rad;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(A.lat * rad) * Math.cos(B.lat * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  const legDur = (a, b) => {
    const d = dist(a, b);
    return Math.round(legType(a, b) === 'intl' ? d / 830 * 60 + 45 : d / 700 * 60 + 35);
  };
  // local departure minutes-of-day at `a`
  function slots(a, b) {
    const h = hash(a + '>' + b);
    if (legType(a, b) === 'intl') return [360 + (h % 204) * 5];      // one a day, 06:00-23:00
    const off = (h % 7) * 5;
    return [390, 615, 870, 1125].map((x) => x + off);                  // four a day
  }
  function flightNo(a, b, i) {
    const h = hash(b + a);
    return 'DD' + (legType(a, b) === 'intl' ? 100 + (h % 800) : 1000 + (h % 8000) + i * 2);
  }

  // chain of airports from hub down to code: [MEL, ..., code]
  function chainTo(code) {
    const list = [code];
    let c = code;
    while (c !== HUB) { c = AIR[c].parent; list.push(c); }
    return list.reverse();
  }

  /* Hub-and-spoke routing (Qantas style). Any airport -> any airport:
     - same country: via the lowest shared airport in that country (tree), never via MEL,
       and Australian major airports link to each other directly;
     - different countries: up to the country's major airport, to MEL, then back down. */
  function route(a, b) {
    if (a === b) return [a];
    if (a === HUB) return chainTo(b);
    if (b === HUB) return chainTo(a).reverse();
    const ua = chainTo(a).reverse();                                                     // [a..MEL]
    const ub = chainTo(b).reverse();                                                     // [b..MEL]
    if (AIR[a].iso !== AIR[b].iso) return ua.concat(ub.slice(0, -1).reverse());
    const ta = ua.slice(0, -1), tb = ub.slice(0, -1);                                    // drop MEL
    const j = tb.findIndex((x) => ta.includes(x));
    if (j < 0) return ta.concat(tb.reverse());                                           // different majors (AU): direct
    const i = ta.indexOf(tb[j]);
    return ta.slice(0, i + 1).concat(tb.slice(0, j).reverse());
  }

  const minConnect = (t1, t2) => (t1 === 'intl' || t2 === 'intl' ? 120 : 75);

  function mkLeg(a, b, depUtc, i) {
    const dur = legDur(a, b);
    return { from: a, to: b, type: legType(a, b), flight: flightNo(a, b, i), depUtc, arrUtc: depUtc + dur, dur, dist: Math.round(dist(a, b)) };
  }
  function nextDep(a, b, readyUtc) {
    const tz = AIR[a].tz, sl = slots(a, b);
    const dayStart = Math.floor((readyUtc + tz * 60) / 1440) * 1440;
    for (let k = 0; k < 4; k++) for (let i = 0; i < sl.length; i++) {
      const depUtc = dayStart + k * 1440 + sl[i] - tz * 60;
      if (depUtc >= readyUtc) return { depUtc, i };
    }
  }

  // all itineraries leaving `from` on local date `dateStr` (one of from/to is the hub)
  function search(from, to, dateStr) {
    if (from === to) return [];
    const nodes = route(from, to);
    const [y, m, d] = dateStr.split('-').map(Number);
    const dayBase = Date.UTC(y, m - 1, d) / 60000 - AIR[from].tz * 60;
    const first = slots(nodes[0], nodes[1]);
    return first.map((s, i) => {
      const legs = [mkLeg(nodes[0], nodes[1], dayBase + s, i)];
      for (let k = 1; k < nodes.length - 1; k++) {
        const prev = legs[legs.length - 1];
        const need = minConnect(prev.type, legType(nodes[k], nodes[k + 1]));
        const nd = nextDep(nodes[k], nodes[k + 1], prev.arrUtc + need);
        legs.push(mkLeg(nodes[k], nodes[k + 1], nd.depUtc, nd.i));
      }
      const dep = legs[0].depUtc, arr = legs[legs.length - 1].arrUtc;
      return { id: legs.map((l) => l.flight).join('-') + '@' + dep, from, to, legs, depUtc: dep, arrUtc: arr, total: arr - dep, stops: legs.length - 1 };
    });
  }

  // ---- fares: everything is retail "value" only, you pay $0 ----
  const MULT = { intl: { economy: 1, premium: 1.8, business: 3.6, first: 6.5 }, dom: { economy: 1, premium: 1.5, business: 2.6, first: 4.2 } };
  function legFare(l, cabin) {
    const base = l.type === 'intl' ? 70 + l.dist * 0.12 : 45 + l.dist * 0.15;
    return Math.round(base * MULT[l.type][cabin] / 10) * 10 - 1;
  }
  const fare = (it, cabin) => it.legs.reduce((s, l) => s + legFare(l, cabin), 0);

  // ---- formatting ----
  const p2 = (n) => String(n).padStart(2, '0');
  const local = (utc, tz) => new Date((utc + tz * 60) * 60000);
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const time = (utc, tz) => { const d = local(utc, tz); return p2(d.getUTCHours()) + ':' + p2(d.getUTCMinutes()); };
  const date = (utc, tz) => { const d = local(utc, tz); return DOW[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MON[d.getUTCMonth()]; };
  const dayIdx = (utc, tz) => Math.floor((utc + tz * 60) / 1440);
  const dur = (m) => Math.floor(m / 60) + 'h ' + p2(m % 60) + 'm';
  const tzName = (tz) => 'UTC' + (tz >= 0 ? '+' : '-') + Math.floor(Math.abs(tz)) + (Math.abs(tz) % 1 ? ':' + p2(Math.round((Math.abs(tz) % 1) * 60)) : '');

  // ---- timetable rows for one leg direction ----
  function timetableRow(a, b) {
    const sl = slots(a, b), d = legDur(a, b), ta = AIR[a].tz, tb = AIR[b].tz;
    return {
      from: a, to: b, type: legType(a, b), dur: d, dist: Math.round(dist(a, b)),
      flights: sl.map((s, i) => {
        const depUtc = s - ta * 60, arrUtc = depUtc + d;
        return { no: flightNo(a, b, i), dep: time(depUtc, ta), arr: time(arrUtc, tb), plus: dayIdx(arrUtc, tb) - dayIdx(depUtc, ta) };
      }),
    };
  }
  // all rows for a country: [{airport, row}] gateway/majors first
  function countryRows(iso, inbound) {
    const list = Object.values(AIR).filter((a) => a.iso === iso && a.code !== HUB);
    const depth = (c) => chainTo(c).length;
    list.sort((x, y) => depth(x.code) - depth(y.code) || x.city.localeCompare(y.city));
    return list.map((a) => ({ airport: a, row: inbound ? timetableRow(a.code, a.parent) : timetableRow(a.parent, a.code) }));
  }

  window.Sched = { HUB, AIR, CTRY, search, fare, legFare, time, date, dayIdx, dur, tzName, countryRows, chainTo, route, hash, dist };
})();
