type DataRecord = Record<string, unknown>;

const COUNTRY_CENTROIDS: Record<string, [number, number]> = {
  IN: [20.59, 78.96],
  US: [37.09, -95.71],
  GB: [55.37, -3.43],
  CA: [56.13, -106.34],
  DE: [51.16, 10.45],
  FR: [46.22, 2.21],
  AU: [-25.27, 133.77],
  BR: [-14.23, -51.92],
  JP: [36.2, 138.25],
  SG: [1.35, 103.81],
  NL: [52.13, 5.29],
  ES: [40.46, -3.74],
  IT: [41.87, 12.56],
  TR: [38.96, 35.24],
  ID: [-0.78, 113.92],
  PK: [30.37, 69.34],
  BD: [23.68, 90.35],
  AE: [23.42, 53.84],
  SA: [23.88, 45.07],
  NG: [9.08, 8.67],
  PH: [12.87, 121.77],
  MX: [23.63, -102.55],
  PL: [51.91, 19.14],
  KR: [35.9, 127.76],
  VN: [14.05, 108.27],
  ZA: [-30.55, 22.93],
  SE: [60.12, 18.64],
  CH: [46.81, 8.22],
  NO: [60.47, 8.46],
  DK: [56.26, 9.5],
  FI: [61.92, 25.74],
  IE: [53.41, -8.24],
  NZ: [-40.9, 174.88],
  AR: [-38.41, -63.61],
  CL: [-35.67, -71.54],
  CO: [4.57, -74.29],
  EG: [26.82, 30.8],
  KE: [-0.02, 37.9],
  TH: [15.87, 100.99],
  MY: [4.21, 101.97],
  TW: [23.69, 120.96],
  HK: [22.31, 114.16],
  UA: [48.37, 31.16],
  RO: [45.94, 24.96],
  CZ: [49.81, 15.47],
  PT: [39.39, -8.22],
  AT: [47.51, 14.55],
  BE: [50.5, 4.46],
  IL: [31.04, 34.85],
};

const regionNames =
  typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : null;

const asRecord = (value: unknown): DataRecord =>
  value !== null && typeof value === 'object' ? (value as DataRecord) : {};

const first = (record: DataRecord, keys: string[]): unknown => {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) return record[key];
  }
  return undefined;
};

const numberValue = (value: unknown): number => {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const listValue = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

const labelValue = (record: DataRecord): string =>
  String(first(record, ['name', 'label', 'country', 'device', 'browser', 'source', 'app', 'path', 'tool']) ?? '');

const formatNumber = (value: number): string =>
  new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(value);

const percentText = (value: number): string =>
  `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(value)}%`;

const countryFlag = (code: string): string => {
  const upper = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(upper)) return '🌐';
  return String.fromCodePoint(
    0x1f1e6 + upper.charCodeAt(0) - 65,
    0x1f1e6 + upper.charCodeAt(1) - 65,
  );
};

const countryName = (code: string): string => {
  const upper = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(upper)) return code;
  try {
    return regionNames?.of(upper) || upper;
  } catch {
    return upper;
  }
};

const iconForItem = (kind: string, rawLabel: string): { icon: string; bg: string } => {
  const lower = rawLabel.toLowerCase();
  if (kind === 'countries') {
    return { icon: countryFlag(rawLabel), bg: 'transparent' };
  }
  if (kind === 'devices') {
    if (lower.includes('mobile') || lower.includes('phone')) return { icon: '📱', bg: 'rgba(141, 205, 255, 0.14)' };
    if (lower.includes('tablet') || lower.includes('ipad')) return { icon: '📲', bg: 'rgba(251, 191, 36, 0.14)' };
    return { icon: '🖥️', bg: 'rgba(141, 205, 255, 0.14)' };
  }
  if (kind === 'browsers') {
    if (lower.includes('chrome')) return { icon: '🟡', bg: 'rgba(251, 191, 36, 0.14)' };
    if (lower.includes('safari')) return { icon: '🧭', bg: 'rgba(141, 205, 255, 0.14)' };
    if (lower.includes('firefox')) return { icon: '🦊', bg: 'rgba(231, 132, 104, 0.16)' };
    if (lower.includes('edge')) return { icon: '🌊', bg: 'rgba(56, 189, 248, 0.14)' };
    return { icon: '🌐', bg: 'rgba(141, 205, 255, 0.14)' };
  }
  if (lower.includes('google')) return { icon: '🔍', bg: 'rgba(141, 205, 255, 0.14)' };
  if (lower === 'x' || lower.includes('twitter')) return { icon: '𝕏', bg: 'rgba(255, 255, 255, 0.1)' };
  if (lower.includes('youtube')) return { icon: '▶️', bg: 'rgba(255, 107, 122, 0.16)' };
  if (lower.includes('reddit')) return { icon: '🟠', bg: 'rgba(231, 132, 104, 0.16)' };
  if (lower.includes('github')) return { icon: '🐙', bg: 'rgba(167, 139, 250, 0.16)' };
  if (lower.includes('chatgpt') || lower.includes('openai')) return { icon: '🤖', bg: 'rgba(34, 197, 94, 0.16)' };
  return { icon: '🔗', bg: 'rgba(141, 205, 255, 0.14)' };
};

const shortDayLabel = (raw: string): string => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) return raw.slice(0, 10);
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(date);
};

export function initAnalyticsDashboard() {
  const root = document.querySelector<HTMLElement>('.df-analytics');
  if (!root) return;

  const globeCanvas = root.querySelector<HTMLCanvasElement>('[data-globe]');
  const errorBox = root.querySelector<HTMLElement>('[data-error]');
  const refreshBtn = root.querySelector<HTMLButtonElement>('[data-refresh]');
  const ignoreSelfBtn = root.querySelector<HTMLButtonElement>('[data-ignore-self]');
  const globeCountEl = root.querySelector<HTMLElement>('[data-globe-count]');

  const syncIgnoreSelfBtn = () => {
    if (!ignoreSelfBtn) return;
    let ignored = false;
    try {
      ignored = window.localStorage.getItem('tbi_analytics_ignore') === '1';
    } catch {
      ignored = false;
    }
    ignoreSelfBtn.textContent = ignored ? 'My visits ignored' : 'Ignore my visits';
    ignoreSelfBtn.setAttribute('aria-pressed', ignored ? 'true' : 'false');
    ignoreSelfBtn.style.borderColor = ignored ? 'var(--df-emerald)' : '';
    ignoreSelfBtn.style.color = ignored ? 'var(--df-emerald)' : '';
  };

  ignoreSelfBtn?.addEventListener('click', () => {
    try {
      const next = window.localStorage.getItem('tbi_analytics_ignore') !== '1';
      if (next) {
        window.localStorage.setItem('tbi_analytics_ignore', '1');
      } else {
        window.localStorage.removeItem('tbi_analytics_ignore');
      }
    } catch {
      // ignore storage errors
    }
    syncIgnoreSelfBtn();
  });
  syncIgnoreSelfBtn();

  let globeCleanup: (() => void) | null = null;

  const renderBreakdown = (kind: string, entries: unknown[]) => {
    const container = root.querySelector<HTMLElement>(`[data-breakdown="${kind}"]`);
    if (!container) return;

    const rows = entries
      .map((entry) => {
        const record = asRecord(entry);
        const raw = labelValue(record);
        return {
          raw,
          label: kind === 'countries' ? countryName(raw) : raw,
          value: numberValue(first(record, ['visits', 'visited', 'humans', 'count', 'value'])),
          percent: numberValue(first(record, ['percent', 'percentage', 'share', 'rate'])),
        };
      })
      .filter((item) => item.raw);

    if (rows.length === 0) {
      container.innerHTML = '<div class="df-empty">No traffic recorded yet.</div>';
      return;
    }

    const total = rows.reduce((sum, item) => sum + item.value, 0);
    const list = document.createElement('div');
    list.className = 'df-breakdown-list';

    rows.forEach((item, index) => {
      const percent = item.percent || (total > 0 ? (item.value / total) * 100 : 0);
      const row = document.createElement('div');
      row.className = 'df-bar-row';

      const bg = document.createElement('div');
      bg.className = index % 2 === 1 && kind === 'sources' ? 'df-bar-bg df-bar-bg--coral' : 'df-bar-bg';
      bg.style.width = `${Math.max(4, Math.min(100, percent))}%`;

      const left = document.createElement('div');
      left.className = 'df-bar-left';

      const { icon, bg: iconBg } = iconForItem(kind, item.raw);
      const iconEl = document.createElement('span');
      iconEl.className = 'df-bar-icon';
      iconEl.style.background = iconBg;
      iconEl.textContent = icon;

      const labelEl = document.createElement('span');
      labelEl.className = 'df-bar-label';
      labelEl.textContent = item.label;

      left.append(iconEl, labelEl);

      const right = document.createElement('div');
      right.className = 'df-bar-right';

      const countEl = document.createElement('span');
      countEl.className = 'df-bar-count';
      countEl.textContent = formatNumber(item.value);

      const pctEl = document.createElement('span');
      pctEl.className = 'df-bar-pct';
      pctEl.textContent = percentText(percent);

      right.append(countEl, pctEl);
      row.append(bg, left, right);
      list.append(row);
    });

    container.replaceChildren(list);
  };

  const renderTools = (entries: unknown[]) => {
    const body = root.querySelector<HTMLTableSectionElement>('[data-tools]');
    if (!body) return;

    const rows = entries.map((entry) => asRecord(entry)).filter((record) => labelValue(record));
    if (rows.length === 0) {
      body.innerHTML = '<tr><td colspan="5" class="df-empty">No tool activity recorded yet.</td></tr>';
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const record of rows) {
      const visited = numberValue(first(record, ['visited', 'visits', 'humans', 'count']));
      const converted = numberValue(first(record, ['converted', 'uploaded', 'uploads', 'conversions']));
      const downloaded = numberValue(first(record, ['downloaded', 'downloads']));
      const suppliedRate = first(record, ['rate', 'conversionRate', 'conversion_rate']);
      const rate =
        suppliedRate === undefined
          ? visited > 0
            ? (downloaded / visited) * 100
            : 0
          : numberValue(suppliedRate);

      const tr = document.createElement('tr');
      const cells = [
        labelValue(record),
        formatNumber(visited),
        formatNumber(converted),
        formatNumber(downloaded),
      ];
      for (const text of cells) {
        const td = document.createElement('td');
        td.textContent = text;
        tr.append(td);
      }
      const rateTd = document.createElement('td');
      const badge = document.createElement('span');
      badge.className = 'df-rate-badge';
      badge.textContent = percentText(rate);
      rateTd.append(badge);
      tr.append(rateTd);

      fragment.append(tr);
    }

    body.replaceChildren(fragment);
  };

  const renderChart = (entries: unknown[]) => {
    const chart = root.querySelector<HTMLElement>('[data-chart]');
    if (!chart) return;

    const days = entries
      .slice()
      .reverse()
      .slice(-14)
      .map((entry) => {
        const record = asRecord(entry);
        const rawDate = String(first(record, ['date', 'day', 'label']) ?? '');
        const humans = numberValue(first(record, ['humans', 'visits', 'visited']));
        const bots = numberValue(first(record, ['bots', 'blocked', 'botVisits']));
        const uploads = numberValue(first(record, ['uploads', 'uploaded', 'converted']));
        const downloads = numberValue(first(record, ['downloads', 'downloaded']));
        return {
          rawDate,
          label: shortDayLabel(rawDate),
          humans,
          bots,
          actions: uploads + downloads,
        };
      });

    if (days.length === 0) {
      chart.innerHTML = '<div class="df-empty">No daily traffic data yet.</div>';
      return;
    }

    const width = 820;
    const height = 250;
    const padL = 36;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const maxVal = Math.max(4, ...days.map((d) => Math.max(d.humans, d.bots, d.actions)));
    const stepX = days.length > 1 ? plotW / (days.length - 1) : plotW / 2;

    const getX = (i: number) => (days.length === 1 ? padL + plotW / 2 : padL + i * stepX);
    const getY = (val: number) => padT + plotH - (val / maxVal) * plotH;

    const points = days.map((d, i) => ({ x: getX(i), y: getY(d.humans), ...d }));

    const linePath =
      points.length === 1
        ? `M ${points[0].x - 18} ${points[0].y} L ${points[0].x + 18} ${points[0].y}`
        : points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

    const areaPath =
      points.length === 1
        ? `M ${points[0].x - 18} ${padT + plotH} L ${points[0].x - 18} ${points[0].y} L ${points[0].x + 18} ${points[0].y} L ${points[0].x + 18} ${padT + plotH} Z`
        : `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${padT + plotH} L ${points[0].x.toFixed(1)} ${padT + plotH} Z`;

    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
      val: Math.round(maxVal * ratio),
      y: padT + plotH - ratio * plotH,
    }));

    const barWidth = Math.min(20, Math.max(8, plotW / Math.max(days.length, 6) * 0.35));

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('class', 'df-chart-svg');

    svg.innerHTML = `
      <defs>
        <linearGradient id="dfVisitorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--df-blue-area-top)" />
          <stop offset="100%" stop-color="var(--df-blue-area-bottom)" />
        </linearGradient>
      </defs>
      ${yTicks
        .map(
          (t) => `
        <line x1="${padL}" y1="${t.y}" x2="${width - padR}" y2="${t.y}" stroke="var(--df-grid)" stroke-dasharray="3 3" />
        <text x="${padL - 8}" y="${t.y + 4}" text-anchor="end" fill="var(--df-tick)" font-size="11">${formatNumber(t.val)}</text>
      `,
        )
        .join('')}
      ${points
        .map((p) => {
          const actH = Math.max(0, (p.actions / maxVal) * plotH);
          const botH = Math.max(0, (p.bots / maxVal) * plotH);
          const actBar =
            p.actions > 0
              ? `<rect x="${(p.x - barWidth / 2).toFixed(1)}" y="${(padT + plotH - actH).toFixed(1)}" width="${barWidth.toFixed(1)}" height="${actH.toFixed(1)}" rx="4" fill="var(--df-coral)" opacity="0.88" />`
              : '';
          const botBar =
            p.bots > 0
              ? `<rect x="${(p.x + barWidth / 2 + 2).toFixed(1)}" y="${(padT + plotH - botH).toFixed(1)}" width="${(barWidth * 0.7).toFixed(1)}" height="${botH.toFixed(1)}" rx="3" fill="var(--df-rose)" opacity="0.7" />`
              : '';
          return `${actBar}${botBar}`;
        })
        .join('')}
      <path d="${areaPath}" fill="url(#dfVisitorGrad)" />
      <path d="${linePath}" fill="none" stroke="var(--df-blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      ${points
        .map(
          (p, i) => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="var(--df-card)" stroke="var(--df-blue)" stroke-width="2.5" />
        <text x="${p.x.toFixed(1)}" y="${height - 8}" text-anchor="middle" fill="var(--df-tick)" font-size="11">${p.label}</text>
        <rect data-day-idx="${i}" x="${(p.x - Math.max(18, stepX / 2)).toFixed(1)}" y="${padT}" width="${Math.max(36, stepX).toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:pointer" />
      `,
        )
        .join('')}
    `;

    const tooltip = document.createElement('div');
    tooltip.className = 'df-chart-tooltip';
    tooltip.hidden = true;

    chart.replaceChildren(svg, tooltip);

    svg.querySelectorAll<SVGRectElement>('[data-day-idx]').forEach((hit) => {
      hit.addEventListener('mouseenter', () => {
        const idx = Number(hit.dataset.dayIdx);
        const d = points[idx];
        if (!d) return;
        tooltip.innerHTML = `
          <div class="df-chart-tooltip__date">${d.label}</div>
          <div class="df-chart-tooltip__row"><span>Humans</span><strong>${formatNumber(d.humans)}</strong></div>
          <div class="df-chart-tooltip__row"><span>Actions</span><strong>${formatNumber(d.actions)}</strong></div>
          <div class="df-chart-tooltip__row"><span>Bots</span><strong>${formatNumber(d.bots)}</strong></div>
        `;
        tooltip.hidden = false;
        const leftPct = (d.x / width) * 100;
        tooltip.style.left = leftPct > 65 ? 'auto' : `${Math.max(4, leftPct)}%`;
        tooltip.style.right = leftPct > 65 ? `${Math.max(4, 100 - leftPct)}%` : 'auto';
        tooltip.style.top = '12px';
      });
      hit.addEventListener('mouseleave', () => {
        tooltip.hidden = true;
      });
    });
  };

  const drawGlobe = (countries: unknown[]) => {
    if (!globeCanvas) return;
    if (globeCleanup) {
      globeCleanup();
      globeCleanup = null;
    }

    const ctx = globeCanvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = globeCanvas.getBoundingClientRect();
    const cssW = rect.width || 460;
    const cssH = rect.height || 310;
    globeCanvas.width = Math.round(cssW * dpr);
    globeCanvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = cssW / 2;
    const cy = cssH / 2;
    const radius = Math.min(cssW, cssH) * 0.4;

    const pins = countries
      .map((entry) => {
        const record = asRecord(entry);
        const code = String(first(record, ['country', 'code', 'name']) ?? '').toUpperCase();
        const centroid = COUNTRY_CENTROIDS[code];
        const lat = numberValue(first(record, ['latitude', 'lat'])) || centroid?.[0];
        const lon = numberValue(first(record, ['longitude', 'lon', 'lng'])) || centroid?.[1];
        const humans = numberValue(first(record, ['humans', 'visits', 'visited', 'count']));
        return { code, lat, lon, humans };
      })
      .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lon));

    if (globeCountEl) {
      globeCountEl.textContent = `${pins.length} active ${pins.length === 1 ? 'country' : 'countries'}`;
    }

    // Center initial rotation on top country if present
    let rotation = pins.length > 0 ? -(pins[0].lon! * Math.PI) / 180 : -1.3;
    let dragging = false;
    let lastX = 0;
    let rafId = 0;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const project = (latDeg: number, lonDeg: number) => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180 + rotation;
      const x = Math.cos(lat) * Math.sin(lon);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.cos(lon);
      return { x: cx + x * radius, y: cy - y * radius, z };
    };

    const drawGraticule = (pts: Array<{ x: number; y: number; z: number }>) => {
      ctx.beginPath();
      let started = false;
      for (const p of pts) {
        if (p.z < 0) {
          started = false;
          continue;
        }
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      ctx.stroke();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, cssW, cssH);

      // Atmospheric limb glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.85, cx, cy, radius * 1.22);
      glow.addColorStop(0, 'rgba(141, 205, 255, 0.16)');
      glow.addColorStop(1, 'rgba(141, 205, 255, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.22, 0, Math.PI * 2);
      ctx.fill();

      // Sphere body
      const sphereGrad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.3, radius * 0.1, cx, cy, radius);
      sphereGrad.addColorStop(0, '#1e293b');
      sphereGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(141, 205, 255, 0.24)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Grid lines
      ctx.strokeStyle = 'rgba(141, 205, 255, 0.14)';
      ctx.lineWidth = 0.8;
      for (let lat = -60; lat <= 60; lat += 30) {
        const pts = [];
        for (let lon = -180; lon <= 180; lon += 6) pts.push(project(lat, lon));
        drawGraticule(pts);
      }
      for (let lon = -180; lon < 180; lon += 30) {
        const pts = [];
        for (let lat = -90; lat <= 90; lat += 6) pts.push(project(lat, lon));
        drawGraticule(pts);
      }

      // Country pins
      for (const pin of pins) {
        const p = project(pin.lat!, pin.lon!);
        if (p.z < 0) continue;

        ctx.save();
        ctx.beginPath();
        ctx.fillStyle = 'rgba(141, 205, 255, 0.25)';
        ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = '#8dcdff';
        ctx.shadowColor = '#8dcdff';
        ctx.shadowBlur = 10;
        ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#f8fafc';
        ctx.font = '600 11px system-ui, sans-serif';
        ctx.fillText(pin.code, p.x + 8, p.y + 4);
        ctx.restore();
      }
    };

    const loop = () => {
      if (!dragging && !reduceMotion) {
        rotation += 0.0025;
      }
      renderFrame();
      rafId = requestAnimationFrame(loop);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      globeCanvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      rotation += dx * 0.008;
    };
    const onUp = () => {
      dragging = false;
    };

    globeCanvas.addEventListener('pointerdown', onDown);
    globeCanvas.addEventListener('pointermove', onMove);
    globeCanvas.addEventListener('pointerup', onUp);
    globeCanvas.addEventListener('pointercancel', onUp);

    rafId = requestAnimationFrame(loop);

    globeCleanup = () => {
      cancelAnimationFrame(rafId);
      globeCanvas.removeEventListener('pointerdown', onDown);
      globeCanvas.removeEventListener('pointermove', onMove);
      globeCanvas.removeEventListener('pointerup', onUp);
      globeCanvas.removeEventListener('pointercancel', onUp);
    };
  };

  const populate = (payload: unknown) => {
    const data = asRecord(payload);
    const summary = asRecord(first(data, ['summary', 'totals', 'overview']));
    const metrics = { ...data, ...summary };

    const visited = numberValue(first(metrics, ['visited', 'humanVisits', 'human_visits', 'humans', 'visits']));
    const converted = numberValue(first(metrics, ['converted', 'uploaded', 'conversions', 'uploads']));
    const downloaded = numberValue(first(metrics, ['downloaded', 'downloads']));
    const suppliedRate = first(metrics, ['conversionRate', 'conversion_rate', 'rate']);
    const rate =
      suppliedRate === undefined
        ? visited > 0
          ? (downloaded / visited) * 100
          : 0
        : numberValue(suppliedRate);
    const bots = numberValue(first(metrics, ['botsBlocked', 'bots_blocked', 'blockedBots', 'bots']));
    const totalRequests = visited + bots;
    const humanShare = totalRequests > 0 ? (visited / totalRequests) * 100 : 100;

    const kpiMap: Record<string, string> = {
      visited: formatNumber(visited),
      converted: formatNumber(converted),
      downloaded: formatNumber(downloaded),
      rate: percentText(rate),
      bots: formatNumber(bots),
      humanShare: percentText(humanShare),
    };

    for (const [key, text] of Object.entries(kpiMap)) {
      const target = root.querySelector<HTMLElement>(`[data-kpi="${key}"]`);
      if (target) target.textContent = text;
    }

    const countries = listValue(first(data, ['countries', 'countryBreakdown']));
    renderBreakdown('countries', countries);
    renderBreakdown('devices', listValue(first(data, ['devices', 'deviceBreakdown'])));
    renderBreakdown('browsers', listValue(first(data, ['browsers', 'browserBreakdown'])));
    renderBreakdown('sources', listValue(first(data, ['sources', 'sourceApp', 'sourceBreakdown'])));
    renderTools(listValue(first(data, ['tools', 'topTools'])));
    renderChart(listValue(first(data, ['daily', 'days', 'traffic', 'dailyTraffic'])));
    drawGlobe(countries);
  };

  const loadStats = () => {
    if (refreshBtn) refreshBtn.classList.add('is-loading');
    if (errorBox) errorBox.hidden = true;

    fetch('/api/stats')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<unknown>;
      })
      .then(populate)
      .catch((err) => {
        if (errorBox) {
          errorBox.textContent = `Could not load live stats (${err instanceof Error ? err.message : 'network error'}).`;
          errorBox.hidden = false;
        }
      })
      .finally(() => {
        if (refreshBtn) refreshBtn.classList.remove('is-loading');
      });
  };

  refreshBtn?.addEventListener('click', loadStats);
  loadStats();
}
