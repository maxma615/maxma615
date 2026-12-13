import { execFileSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const USERNAME = process.env.GITHUB_USERNAME || 'maxma615';
const WEEKS_COUNT = 26;

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            firstDay
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

async function fetchCalendar(login) {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'maxma615-activity-graph'
      },
      body: JSON.stringify({ query: QUERY, variables: { login } })
    });
    if (!res.ok) {
      throw new Error(`GitHub GraphQL error: ${res.status} ${await res.text()}`);
    }
    const payload = await res.json();
    if (payload.errors?.length) {
      throw new Error(payload.errors.map((e) => e.message).join('; '));
    }
    return payload.data.user.contributionsCollection.contributionCalendar;
  }

  const out = execFileSync(
    'gh',
    ['api', 'graphql', '-f', `query=${QUERY}`, '-f', `login=${login}`],
    { encoding: 'utf8' }
  );
  const payload = JSON.parse(out);
  return payload.data.user.contributionsCollection.contributionCalendar;
}

function niceStep(maxVal) {
  if (maxVal <= 10) return 5;
  if (maxVal <= 40) return 10;
  if (maxVal <= 100) return 25;
  if (maxVal <= 200) return 50;
  if (maxVal <= 400) return 100;
  return Math.ceil(maxVal / 4 / 50) * 50;
}

// Monotone cubic Hermite spline (Fritsch-Carlson) so curve never overshoots below baseline
function buildMonotonePath(points) {
  const n = points.length;
  if (n === 0) return '';
  if (n === 1) return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;

  const dx = [];
  const dy = [];
  const m = [];
  for (let i = 0; i < n - 1; i++) {
    dx.push(points[i + 1].x - points[i].x);
    dy.push(points[i + 1].y - points[i].y);
    m.push(dy[i] / dx[i]);
  }

  const tangents = new Array(n);
  tangents[0] = m[0];
  tangents[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (m[i - 1] * m[i] <= 0) {
      tangents[i] = 0;
    } else {
      tangents[i] = (m[i - 1] + m[i]) / 2;
    }
  }

  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) {
      tangents[i] = 0;
      tangents[i + 1] = 0;
    } else {
      const a = tangents[i] / m[i];
      const b = tangents[i + 1] / m[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const scale = 3 / h;
        tangents[i] = scale * a * m[i];
        tangents[i + 1] = scale * b * m[i];
      }
    }
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const seg = dx[i] / 3;
    const cp1x = points[i].x + seg;
    const cp1y = points[i].y + tangents[i] * seg;
    const cp2x = points[i + 1].x - seg;
    const cp2y = points[i + 1].y - tangents[i + 1] * seg;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${points[i + 1].x.toFixed(1)} ${points[i + 1].y.toFixed(1)}`;
  }
  return d;
}

function formatDateLabel(isoDate) {
  const [, month, day] = isoDate.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[Number(month) - 1]} ${Number(day)}`;
}

function renderSvg({ weeks, totalContributions, theme }) {
  const isDark = theme === 'dark';
  const palette = isDark
    ? {
        bg: '#0d1117',
        border: '#30363d',
        grid: '#21262d',
        title: '#e6edf3',
        muted: '#8b949e',
        line: '#2dd4bf',
        dotFill: '#0d1117',
        gradColor: '#2dd4bf',
        gradOpacity: '0.28'
      }
    : {
        bg: '#ffffff',
        border: '#d0d7de',
        grid: '#eaeef2',
        title: '#1f2328',
        muted: '#656d76',
        line: '#0d7c66',
        dotFill: '#ffffff',
        gradColor: '#0d7c66',
        gradOpacity: '0.22'
      };

  const width = 880;
  const height = 250;
  const pad = { top: 62, right: 28, bottom: 42, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const counts = weeks.map((w) => w.count);
  const peak = Math.max(...counts, 1);
  const step = niceStep(peak);
  const yMax = Math.max(Math.ceil(peak / step) * step, step * 2);
  const tickCount = Math.round(yMax / step);

  const points = weeks.map((w, i) => {
    const x = pad.left + (weeks.length === 1 ? plotW / 2 : (i / (weeks.length - 1)) * plotW);
    const y = pad.top + plotH - (w.count / yMax) * plotH;
    return { x, y, ...w };
  });

  const linePath = buildMonotonePath(points);
  const baselineY = pad.top + plotH;
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${baselineY.toFixed(1)} L ${points[0].x.toFixed(1)} ${baselineY.toFixed(1)} Z`;

  const gridLines = [];
  for (let i = 0; i <= tickCount; i++) {
    const val = i * step;
    const y = (pad.top + plotH - (val / yMax) * plotH).toFixed(1);
    gridLines.push(
      `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="${palette.grid}" stroke-width="1"${i > 0 ? ' stroke-dasharray="3 3"' : ''} />`,
      `<text x="${pad.left - 10}" y="${(Number(y) + 4).toFixed(1)}" text-anchor="end" fill="${palette.muted}" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">${val}</text>`
    );
  }

  const labelStep = 5;
  const xLabels = points
    .filter((_, idx) => idx % labelStep === 0 || idx === points.length - 1)
    .map(
      (pt) =>
        `<text x="${pt.x.toFixed(1)}" y="${height - 16}" text-anchor="middle" fill="${palette.muted}" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">${formatDateLabel(pt.firstDay)}</text>`
    );

  const dots = points.map((pt) => {
    const isPeak = pt.count === peak && peak > 0;
    const r = isPeak ? 4.5 : 3;
    return `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${r}" fill="${isPeak ? palette.line : palette.dotFill}" stroke="${palette.line}" stroke-width="2"><title>${pt.firstDay}: ${pt.count} contributions</title></circle>`;
  });

  const peakPoint = points.find((pt) => pt.count === peak);
  const peakLabel =
    peakPoint && peak > 0
      ? `<text x="${Math.min(Math.max(peakPoint.x, pad.left + 26), width - pad.right - 26).toFixed(1)}" y="${Math.max(peakPoint.y - 11, pad.top - 4).toFixed(1)}" text-anchor="middle" fill="${palette.line}" font-size="11" font-weight="600" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">${peak}</text>`
      : '';

  const totalText = `${totalContributions.toLocaleString('en-US')} contributions (1y) · Peak ${peak}/wk`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Max Ma GitHub contribution activity">
  <defs>
    <linearGradient id="area-${theme}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${palette.gradColor}" stop-opacity="${palette.gradOpacity}" />
      <stop offset="100%" stop-color="${palette.gradColor}" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="10" fill="${palette.bg}" stroke="${palette.border}" />
  <text x="${pad.left}" y="30" fill="${palette.title}" font-size="14" font-weight="600" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif">Contribution Activity</text>
  <text x="${pad.left + 154}" y="30" fill="${palette.muted}" font-size="12" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif">Weekly · Last ${weeks.length} Weeks</text>
  <text x="${width - pad.right}" y="30" text-anchor="end" fill="${palette.muted}" font-size="12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">${totalText}</text>
  ${gridLines.join('\n  ')}
  <path d="${areaPath}" fill="url(#area-${theme})" />
  <path d="${linePath}" fill="none" stroke="${palette.line}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
  ${dots.join('\n  ')}
  ${peakLabel}
  ${xLabels.join('\n  ')}
</svg>
`;
}

async function main() {
  const calendar = await fetchCalendar(USERNAME);
  const recentWeeks = calendar.weeks.slice(-WEEKS_COUNT).map((week) => ({
    firstDay: week.firstDay,
    count: week.contributionDays.reduce((sum, day) => sum + day.contributionCount, 0)
  }));

  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const outDir = resolve(root, 'assets');
  await mkdir(outDir, { recursive: true });

  const lightSvg = renderSvg({
    weeks: recentWeeks,
    totalContributions: calendar.totalContributions,
    theme: 'light'
  });
  const darkSvg = renderSvg({
    weeks: recentWeeks,
    totalContributions: calendar.totalContributions,
    theme: 'dark'
  });

  await writeFile(resolve(outDir, 'activity-graph-light.svg'), lightSvg, 'utf8');
  await writeFile(resolve(outDir, 'activity-graph-dark.svg'), darkSvg, 'utf8');
  console.log(`Generated activity SVGs for ${USERNAME}: ${calendar.totalContributions} total (1y), ${recentWeeks.length} weeks.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
