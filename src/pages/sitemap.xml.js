import { LAUNCH_STATES } from '../data/site.js';
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
// Each URL gets the last git commit date of its own page file (not the latest deploy).
const fileFor = (p) => {
  if (p === '/') return 'src/pages/index.astro';
  if (/^\/rebates\/[a-z]{2}\/$/.test(p)) return 'src/pages/rebates/[state].astro';
  const base = 'src/pages' + p.replace(/\/$/, '');
  return existsSync(base + '.astro') ? base + '.astro' : base + '/index.astro';
};
const lastmodOf = (p) => { try { const d = execSync(`git log -1 --format=%cs -- "${fileFor(p)}"`, { encoding:'utf8' }).trim(); return d || '2026-10-25'; } catch { return '2026-10-25'; } };
const paths = ['/','/calculator/','/portable-power-stations/','/whole-home-battery-cost/','/what-size-battery-generator/','/rebates/',...LAUNCH_STATES.map(s=>`/rebates/${s.toLowerCase()}/`),'/solar-backup/','/standby-generator-installation-cost/','/powerwall-installation-cost/','/questions-to-ask-backup-power-installer/','/backup-power-installer-red-flags/','/how-to-compare-backup-power-quotes/','/transfer-switch-vs-interlock-kit/','/winter-storm-power-outage-heat/','/power-station-vs-generator-cost/','/generator-safety/','/cpap-medical-device-power-outage/','/wildfire-psps-power-shutoff/','/hurricane-power-outage-week/','/72-hour-power-outage-plan/','/build-your-own-home-power-plant/','/how-long-will-a-power-station-run-a-refrigerator/','/how-long-will-a-power-station-run-a-sump-pump/','/how-long-will-a-power-station-run-a-space-heater/','/how-long-will-a-power-station-run-a-chest-freezer/','/how-long-will-a-power-station-run-a-well-pump/','/how-long-will-a-power-station-run-a-window-ac/','/how-long-will-a-power-station-run-a-gas-furnace/','/how-long-will-a-power-station-run-a-tv-and-wifi/','/how-many-solar-panels-to-recharge-a-2-kwh-power-station/','/how-long-will-a-power-station-run-a-microwave/','/how-long-will-a-power-station-run-a-washing-machine/','/how-long-will-a-power-station-run-lights-and-phone-chargers/','/ecoflow-vs-jackery/','/ecoflow-vs-anker-solix/','/jackery-vs-bluetti/','/ohio-home-battery-cost/','/michigan-home-battery-cost/','/pennsylvania-home-battery-cost/','/indiana-home-battery-cost/','/generac-vs-home-battery/','/texas-home-battery-cost/','/how-long-will-a-power-station-run-a-mini-fridge/','/can-a-power-station-run-a-whole-house/','/florida-home-battery-cost/','/how-long-will-a-power-station-run-a-pellet-stove/','/how-long-will-a-power-station-run-an-electric-blanket/','/quotes/','/news/','/news/why-emergency-prep-is-surging/','/news/pentagon-fortress-grid-plan-homeowners/','/federal-tax-credits-ended/','/about/','/affiliate-disclosure/','/privacy/','/methodology/','/contact/'];
export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p=>`  <url><loc>https://homebackupcost.com${p}</loc><lastmod>${lastmodOf(p)}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
