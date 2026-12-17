/* Spots left from the portal (coaches set class capacity there). Merged over data.js "seats".
   Only used once the portal runs on its real database (or with ?preview=1 on a computer),
   so demo content never shows on the public site. */
import { CONFIG } from '../portal/js/config.js';
import * as SC from '../portal/js/site-content.js';
const D = window.C2C || {};
const live = CONFIG.MODE === 'supabase' || (new URLSearchParams(location.search).has('preview')&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname));
let fromPortal = {};
if (live && SC.loadClassSeats) { try { fromPortal = await SC.loadClassSeats() || {}; } catch (e) { fromPortal = {}; } }
window.C2C_SEATS = { ...(D.seats || {}), ...fromPortal };
document.dispatchEvent(new Event('c2c-seats'));
