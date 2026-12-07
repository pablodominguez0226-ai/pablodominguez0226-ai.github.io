const PROJECTS_URL = "data/projects.json";
const EMAIL_ADDRESS = "pablodominguez0226@gmail.com";

const state = {
  data: null,
  activeFilter: "Todos",
  activeDemoInterval: null,
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatSyncDate(isoStr) {
  if (!isoStr) return "N/D";
  const parsed = new Date(isoStr);
  if (Number.isNaN(parsed.getTime())) return String(isoStr).slice(0, 10);
  return parsed.toISOString().slice(0, 10);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function clearDemoTimers() {
  if (state.activeDemoInterval !== null) {
    clearInterval(state.activeDemoInterval);
    state.activeDemoInterval = null;
  }
}

/* ============================================================================
   CRISP INLINE TECHNICAL ARCHITECTURE SVG DIAGRAMS
   ============================================================================ */
function renderArchitectureDiagram(diagramId) {
  const diagrams = {
    "trading-hub": `
      <svg viewBox="0 0 720 340" role="img" aria-label="Diagrama de arquitectura Multi-Agent Trading Telemetry Hub" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrow-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8"/>
          </marker>
          <marker id="arrow-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981"/>
          </marker>
        </defs>
        <rect width="720" height="340" rx="12" fill="#070B12"/>
        <text x="24" y="30" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">ARCH // MULTI-AGENT TRADING CONTROL PLANE (24/7 LINUX)</text>

        <!-- Agents -->
        <rect x="24" y="54" width="170" height="68" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="38" y="80" fill="#F3F4F6" font-family="Inter, sans-serif" font-size="13" font-weight="700">BTC Futures Agent</text>
        <text x="38" y="100" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">btc-trading.service</text>

        <rect x="24" y="140" width="170" height="68" rx="8" fill="#111827" stroke="#10B981" stroke-width="1.4"/>
        <text x="38" y="166" fill="#F3F4F6" font-family="Inter, sans-serif" font-size="13" font-weight="700">Oro XAUUSD Agent</text>
        <text x="38" y="186" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">gold-bot.service</text>

        <rect x="24" y="226" width="170" height="68" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="38" y="252" fill="#F3F4F6" font-family="Inter, sans-serif" font-size="13" font-weight="700">Deriv Boom 500/900</text>
        <text x="38" y="272" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">synth-hunter.service</text>

        <!-- Bridge / DB -->
        <rect x="255" y="70" width="185" height="90" rx="8" fill="#0E1525" stroke="#1F2937" stroke-width="1.5"/>
        <text x="272" y="96" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SQLITE READ-ONLY WAL</text>
        <text x="272" y="116" fill="#D1D5DB" font-family="JetBrains Mono, monospace" font-size="10">?mode=ro + query_only=ON</text>
        <text x="272" y="136" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">Cero bloqueo en ejecución</text>

        <rect x="255" y="188" width="185" height="90" rx="8" fill="#0E1525" stroke="#F59E0B" stroke-width="1.4"/>
        <text x="272" y="214" fill="#F59E0B" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">METATRADER 5 BRIDGE</text>
        <text x="272" y="234" fill="#D1D5DB" font-family="JetBrains Mono, monospace" font-size="10">Lotaje Dinámico + SL/TP</text>
        <text x="272" y="254" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">Structural Profit-Lock</text>

        <!-- FastAPI & UI -->
        <rect x="500" y="64" width="196" height="106" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.5"/>
        <text x="516" y="90" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">FASTAPI HUB :8090</text>
        <text x="516" y="112" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">asyncio.gather() snapshot</text>
        <text x="516" y="130" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">WS /ws/telemetry (1.5s)</text>
        <text x="516" y="148" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="10">HMAC Kill-Switch Control</text>

        <rect x="500" y="196" width="196" height="90" rx="8" fill="#111827" stroke="#10B981" stroke-width="1.5"/>
        <text x="516" y="222" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">OFFICE 2D/3D CANVAS</text>
        <text x="516" y="242" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">React 18 + HiDPI 60 FPS</text>
        <text x="516" y="260" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">4 Salas + Bot Inspector</text>

        <!-- Arrows -->
        <line x1="194" y1="88" x2="251" y2="105" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#arrow-c)"/>
        <line x1="194" y1="174" x2="251" y2="128" stroke="#10B981" stroke-width="1.5" marker-end="url(#arrow-e)"/>
        <line x1="194" y1="258" x2="251" y2="235" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#arrow-c)"/>
        <line x1="440" y1="115" x2="496" y2="115" stroke="#38BDF8" stroke-width="1.6" marker-end="url(#arrow-c)"/>
        <line x1="598" y1="170" x2="598" y2="192" stroke="#10B981" stroke-width="1.6" marker-end="url(#arrow-e)"/>
      </svg>
    `,
    "career-hunter": `
      <svg viewBox="0 0 720 340" role="img" aria-label="Diagrama de arquitectura Career Hunter Orchestrator" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrow-ch" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981"/>
          </marker>
        </defs>
        <rect width="720" height="340" rx="12" fill="#070B12"/>
        <text x="24" y="30" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">ARCH // ASYNC PRIORITY ORCHESTRATOR (PYTHON + SQLITE WAL)</text>

        <rect x="24" y="64" width="150" height="86" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="38" y="90" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">P1 · GITHUB_SYNC</text>
        <text x="38" y="110" fill="#D1D5DB" font-family="JetBrains Mono, monospace" font-size="10">GitHub REST API</text>
        <text x="38" y="128" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">Portfolio JSON Sync</text>

        <rect x="24" y="176" width="150" height="86" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="38" y="202" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">P2 · JOB_SCOUT</text>
        <text x="38" y="222" fill="#D1D5DB" font-family="JetBrains Mono, monospace" font-size="10">Scrapers + Alerts</text>
        <text x="38" y="240" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">Chromium Semaphore(1)</text>

        <rect x="220" y="96" width="205" height="148" rx="10" fill="#0E1525" stroke="#10B981" stroke-width="1.6"/>
        <text x="236" y="124" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SQLITE WAL QUEUE</text>
        <text x="236" y="146" fill="#F3F4F6" font-family="Inter, sans-serif" font-size="12" font-weight="600">orchestrator_tasks</text>
        <text x="236" y="168" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Crash Recovery (RUNNING→PENDING)</text>
        <text x="236" y="186" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• P3 ATS_MATCH Scoring</text>
        <text x="236" y="204" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• CV_TAILOR PDF Builder</text>
        <text x="236" y="222" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• action_logs + agent_messages</text>

        <rect x="476" y="64" width="218" height="86" rx="8" fill="#111827" stroke="#10B981" stroke-width="1.4"/>
        <text x="492" y="90" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">P5 · GMAIL_REPLY</text>
        <text x="492" y="110" fill="#D1D5DB" font-family="JetBrains Mono, monospace" font-size="10">Guardrails Anti-NoReply</text>
        <text x="492" y="128" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">PDF + github.io Link</text>

        <rect x="476" y="176" width="218" height="86" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="492" y="202" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">WEB OFFICE 2D / 3D</text>
        <text x="492" y="222" fill="#D1D5DB" font-family="JetBrains Mono, monospace" font-size="10">aiohttp API + Telemetry</text>
        <text x="492" y="240" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">LinkedIn Drafts HITL</text>

        <line x1="174" y1="108" x2="216" y2="140" stroke="#10B981" stroke-width="1.5" marker-end="url(#arrow-ch)"/>
        <line x1="174" y1="218" x2="216" y2="188" stroke="#10B981" stroke-width="1.5" marker-end="url(#arrow-ch)"/>
        <line x1="425" y1="142" x2="472" y2="108" stroke="#10B981" stroke-width="1.5" marker-end="url(#arrow-ch)"/>
        <line x1="425" y1="192" x2="472" y2="218" stroke="#10B981" stroke-width="1.5" marker-end="url(#arrow-ch)"/>
      </svg>
    `,
    lifeflow: `
      <svg viewBox="0 0 720 340" role="img" aria-label="Diagrama de arquitectura LifeFlow Core v2" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrow-lf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8"/>
          </marker>
        </defs>
        <rect width="720" height="340" rx="12" fill="#070B12"/>
        <text x="24" y="30" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">ARCH // LIFEFLOW CORE v2 (SMART SLOT POMODORO + PRISMA + TS MONOREPO)</text>

        <rect x="28" y="80" width="180" height="176" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="44" y="108" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">CLIENT WORKSPACE</text>
        <text x="44" y="132" fill="#F3F4F6" font-family="Inter, sans-serif" font-size="13" font-weight="700">React 19 + Vite UI</text>
        <text x="44" y="156" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Smart Slot Pomodoro</text>
        <text x="44" y="176" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Carga Diaria (% 16h)</text>
        <text x="44" y="196" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Hábitos &amp; Académico</text>
        <text x="44" y="216" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Asistente Ideas IA</text>

        <rect x="268" y="80" width="196" height="176" rx="10" fill="#0E1525" stroke="#10B981" stroke-width="1.5"/>
        <text x="284" y="108" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SERVER WORKSPACE</text>
        <text x="284" y="132" fill="#F3F4F6" font-family="Inter, sans-serif" font-size="13" font-weight="700">Express + Engine</text>
        <text x="284" y="156" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Dynamic Slot Engine</text>
        <text x="284" y="176" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Exam Priority Matrix</text>
        <text x="284" y="196" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Recurring Habit Rules</text>
        <text x="284" y="216" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="10">• Vitest Test Suite</text>

        <rect x="524" y="96" width="168" height="144" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="540" y="124" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">PERSISTENCE</text>
        <text x="540" y="148" fill="#F3F4F6" font-family="Inter, sans-serif" font-size="13" font-weight="700">Prisma + SQLite</text>
        <text x="540" y="172" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">schema.prisma</text>
        <text x="540" y="192" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">Sync Bloques &amp; Hábitos</text>
        <text x="540" y="212" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="10">ACID Transactions</text>

        <line x1="208" y1="168" x2="264" y2="168" stroke="#38BDF8" stroke-width="1.6" marker-end="url(#arrow-lf)"/>
        <line x1="464" y1="168" x2="520" y2="168" stroke="#38BDF8" stroke-width="1.6" marker-end="url(#arrow-lf)"/>
      </svg>
    `,
    fittracker: `
      <svg viewBox="0 0 720 340" role="img" aria-label="Diagrama de arquitectura FiTracker PRO" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrow-ft" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981"/>
          </marker>
        </defs>
        <rect width="720" height="340" rx="12" fill="#070B12"/>
        <text x="24" y="30" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">ARCH // FITRACKER PRO (STRENGTH, TONNAGE, NUTRITION &amp; CLOUD SYNC)</text>

        <rect x="24" y="76" width="166" height="184" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="40" y="104" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SPA CLIENT</text>
        <text x="40" y="128" fill="#F3F4F6" font-family="Inter, sans-serif" font-size="13" font-weight="700">React 19 + TS</text>
        <text x="40" y="152" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Rutinas &amp; Series</text>
        <text x="40" y="172" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Tonelaje &amp; e1RM</text>
        <text x="40" y="192" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Métricas &amp; Nutrición</text>

        <rect x="228" y="112" width="118" height="112" rx="8" fill="#0E1525" stroke="#10B981" stroke-width="1.4"/>
        <text x="242" y="142" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">NGINX</text>
        <text x="242" y="164" fill="#D1D5DB" font-family="JetBrains Mono, monospace" font-size="10">Reverse Proxy</text>
        <text x="242" y="184" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">/api/* → :8000</text>

        <rect x="384" y="76" width="166" height="184" rx="10" fill="#111827" stroke="#10B981" stroke-width="1.5"/>
        <text x="400" y="104" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">FASTAPI BACKEND</text>
        <text x="400" y="128" fill="#F3F4F6" font-family="Inter, sans-serif" font-size="13" font-weight="700">Python 3.12</text>
        <text x="400" y="152" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• SQLAlchemy 2.0</text>
        <text x="400" y="172" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Strength Analytics</text>
        <text x="400" y="192" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="10">• Cloud Sync API</text>

        <rect x="582" y="88" width="114" height="76" rx="8" fill="#0E1525" stroke="#38BDF8" stroke-width="1.3"/>
        <text x="596" y="116" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">SQLITE DB</text>
        <text x="596" y="138" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="9">Hot Backup API</text>

        <rect x="582" y="182" width="114" height="76" rx="8" fill="#0E1525" stroke="#10B981" stroke-width="1.3"/>
        <text x="596" y="210" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">INTEGRATIONS</text>
        <text x="596" y="232" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="9">Telegram + LifeFlow</text>

        <line x1="190" y1="168" x2="224" y2="168" stroke="#10B981" stroke-width="1.6" marker-end="url(#arrow-ft)"/>
        <line x1="346" y1="168" x2="380" y2="168" stroke="#10B981" stroke-width="1.6" marker-end="url(#arrow-ft)"/>
        <line x1="550" y1="132" x2="578" y2="126" stroke="#10B981" stroke-width="1.5" marker-end="url(#arrow-ft)"/>
        <line x1="550" y1="204" x2="578" y2="216" stroke="#10B981" stroke-width="1.5" marker-end="url(#arrow-ft)"/>
      </svg>
    `,
    "data-lab": `
      <svg viewBox="0 0 720 340" role="img" aria-label="Diagrama de arquitectura Data Engineering Lab" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrow-dl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8"/>
          </marker>
        </defs>
        <rect width="720" height="340" rx="12" fill="#070B12"/>
        <text x="24" y="30" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">ARCH // DATA ENGINEERING LAB (SELF-HOSTED LINUX ETL PIPELINE)</text>

        <!-- Stage 1 -->
        <rect x="24" y="74" width="146" height="192" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="38" y="100" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">1. INGESTA</text>
        <text x="38" y="126" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• GitHub REST API</text>
        <text x="38" y="148" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• Market Streams</text>
        <text x="38" y="170" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• Logs Operativos</text>
        <text x="38" y="198" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="9">Checksums SHA-256</text>

        <!-- Stage 2 -->
        <rect x="200" y="74" width="154" height="192" rx="8" fill="#0E1525" stroke="#10B981" stroke-width="1.5"/>
        <text x="214" y="100" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">2. TRANSFORM</text>
        <text x="214" y="126" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• Normalización 3FN</text>
        <text x="214" y="148" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• Deduplicación</text>
        <text x="214" y="170" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• Quality Rules</text>
        <text x="214" y="198" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="9">Idempotent Batches</text>

        <!-- Stage 3 -->
        <rect x="384" y="74" width="150" height="192" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="398" y="100" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">3. WAREHOUSE</text>
        <text x="398" y="126" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• SQLite WAL</text>
        <text x="398" y="148" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• PostgreSQL</text>
        <text x="398" y="170" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• Star Schema KPIs</text>
        <text x="398" y="198" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="9">ACID Checkpoints</text>

        <!-- Stage 4 -->
        <rect x="564" y="74" width="132" height="192" rx="8" fill="#111827" stroke="#10B981" stroke-width="1.4"/>
        <text x="578" y="100" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">4. OPS / SYNC</text>
        <text x="578" y="126" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• Systemd 24/7</text>
        <text x="578" y="148" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• GitOps Push</text>
        <text x="578" y="170" fill="#E5E7EB" font-family="JetBrains Mono, monospace" font-size="10">• CV &amp; Docs Sync</text>
        <text x="578" y="198" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="9">Zero Manual Drift</text>

        <line x1="170" y1="170" x2="196" y2="170" stroke="#38BDF8" stroke-width="1.6" marker-end="url(#arrow-dl)"/>
        <line x1="354" y1="170" x2="380" y2="170" stroke="#38BDF8" stroke-width="1.6" marker-end="url(#arrow-dl)"/>
        <line x1="534" y1="170" x2="560" y2="170" stroke="#38BDF8" stroke-width="1.6" marker-end="url(#arrow-dl)"/>
      </svg>
    `,
  };

  return diagrams[diagramId] || diagrams["data-lab"];
}

/* ============================================================================
   CATALOG RENDERING & FILTERING
   ============================================================================ */
function updateFilterCounts(projects) {
  const counts = {
    Todos: projects.length,
    "Trading & Quant": projects.filter((p) => p.category === "Trading & Quant").length,
    "Data & Backend": projects.filter((p) => p.category === "Data & Backend").length,
    "Apps & Gestión": projects.filter((p) => p.category === "Apps & Gestión").length,
  };
  Object.entries(counts).forEach(([cat, count]) => {
    const badge = document.querySelector(`[data-count-for="${cat}"]`);
    if (badge) badge.textContent = String(count);
  });
}

function renderProjectsGrid() {
  const grid = document.getElementById("projects-grid");
  if (!grid || !state.data) return;

  const projects = state.data.projects || [];
  const filtered =
    state.activeFilter === "Todos"
      ? projects
      : projects.filter((p) => p.category === state.activeFilter);

  if (!filtered.length) {
    grid.innerHTML = `<div class="loading-state mono">No hay proyectos en la categoría "${escapeHtml(
      state.activeFilter,
    )}".</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((project) => {
      const hasPng = Array.isArray(project.screenshots) && project.screenshots.length > 0;
      const previewMarkup = hasPng
        ? `<img src="${escapeHtml(project.screenshots[0].src)}" alt="${escapeHtml(
            project.screenshots[0].caption || project.name,
          )}" loading="lazy" />`
        : `<div class="svg-diagram-wrap">${renderArchitectureDiagram(project.diagramId)}</div>`;

      const syncDate = formatSyncDate(project.githubSync?.lastUpdated);
      const syncSha = project.githubSync?.latestCommitSha || "main";

      return `
        <article class="project-card" data-accent="${escapeHtml(project.accent || "cyan")}">
          <div class="project-media">
            ${previewMarkup}
            <span class="media-badge">${hasPng ? "CAPTURA REAL" : "DIAGRAMA SVG"}</span>
            <span class="status-badge">${escapeHtml(project.status)}</span>
          </div>
          <div class="project-body">
            <div class="project-head">
              <div>
                <p class="project-category">${escapeHtml(project.category)}</p>
                <h3>${escapeHtml(project.name)}</h3>
              </div>
              <span class="project-code">${escapeHtml(project.code)}</span>
            </div>

            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>

            <div class="project-kpis">
              ${(project.metrics || [])
                .slice(0, 3)
                .map(
                  (m) => `
                  <div class="kpi-chip">
                    <span>${escapeHtml(m.label)}</span>
                    <strong>${escapeHtml(m.value)}</strong>
                  </div>
                `,
                )
                .join("")}
            </div>

            <ul class="stack-pills" aria-label="Stack tecnológico">
              ${(project.stack || []).map((tech) => `<li>${escapeHtml(tech)}</li>`).join("")}
            </ul>

            <div class="project-sync-meta">
              <span>commit: ${escapeHtml(syncSha)}</span>
              <span>sync: ${escapeHtml(syncDate)}</span>
            </div>

            <div class="project-actions">
              <button
                class="btn btn-ghost"
                type="button"
                data-open-arch="${escapeHtml(project.id)}"
              >
                📸 Ver Pantallazo &amp; Arquitectura
              </button>
              <button
                class="btn btn-emerald"
                type="button"
                data-open-demo="${escapeHtml(project.id)}"
              >
                ⚡ Probar Mini-Demo
              </button>
              <a
                class="btn btn-primary"
                href="${escapeHtml(project.repositoryUrl)}"
                target="_blank"
                rel="noreferrer"
              >
                💻 Código Fuente
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ============================================================================
   MODAL 1: SCREENSHOT & ARCHITECTURE INSPECTOR
   ============================================================================ */
function openArchitectureModal(projectId) {
  const project = state.data?.projects?.find((p) => p.id === projectId);
  const dialog = document.getElementById("arch-modal");
  const title = document.getElementById("arch-modal-title");
  const kicker = document.getElementById("arch-modal-kicker");
  const body = document.getElementById("arch-modal-body");
  if (!project || !dialog || !body) return;

  kicker.textContent = `${project.category.toUpperCase()} // ${project.code}`;
  title.textContent = project.name;

  const screenshots = Array.isArray(project.screenshots) ? project.screenshots : [];
  const hasPng = screenshots.length > 0;

  const renderStageContent = (mode, idx = 0) => {
    if (mode === "diagram" || !hasPng) {
      return `
        <div class="arch-stage">
          ${renderArchitectureDiagram(project.diagramId)}
          <p class="arch-caption mono">Diagrama técnico vectorial (SVG) · Flujo de datos y componentes de ${escapeHtml(
            project.name,
          )}</p>
        </div>
      `;
    }
    const shot = screenshots[idx] || screenshots[0];
    return `
      <div class="arch-stage">
        <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.caption || project.name)}" data-zoomable-img />
        <p class="arch-caption mono">${escapeHtml(shot.caption || "")} (clic en la imagen para ampliar/reducir)</p>
      </div>
    `;
  };

  const tabButtons = [
    ...screenshots.map(
      (_, i) =>
        `<button class="arch-tab ${i === 0 ? "is-active" : ""}" type="button" data-arch-tab="shot-${i}">📸 Captura Real ${
          screenshots.length > 1 ? i + 1 : ""
        }</button>`,
    ),
    `<button class="arch-tab ${!hasPng ? "is-active" : ""}" type="button" data-arch-tab="diagram">📐 Diagrama de Arquitectura</button>`,
  ].join("");

  body.innerHTML = `
    <div class="arch-tabs" role="tablist">${tabButtons}</div>
    <div id="arch-stage-container">${renderStageContent(hasPng ? "shot" : "diagram", 0)}</div>

    <div class="arch-details-grid">
      <section class="arch-box">
        <h3>RESUMEN &amp; PROBLEMA</h3>
        <p>${escapeHtml(project.summary)}</p>
        <p style="margin-top:0.65rem;color:#CBD5E1;"><strong>Problema:</strong> ${escapeHtml(project.problem)}</p>
      </section>

      <section class="arch-box">
        <h3>SOLUCIÓN &amp; DECISIONES DE DISEÑO</h3>
        <p style="margin-bottom:0.6rem;">${escapeHtml(project.solution)}</p>
        <ul>
          ${(project.architectureNotes || []).map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
        </ul>
      </section>
    </div>

    <div class="modal-footer-actions">
      <ul class="stack-pills">
        ${(project.stack || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
        <button class="btn btn-emerald btn-sm" type="button" data-switch-to-demo="${escapeHtml(project.id)}">
          ⚡ Probar Mini-Demo
        </button>
        <a class="btn btn-primary btn-sm" href="${escapeHtml(project.repositoryUrl)}" target="_blank" rel="noreferrer">
          💻 Abrir en GitHub ↗
        </a>
      </div>
    </div>
  `;

  body.querySelectorAll("[data-arch-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      body.querySelectorAll("[data-arch-tab]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const tab = btn.dataset.archTab;
      const stage = body.querySelector("#arch-stage-container");
      if (tab === "diagram") {
        stage.innerHTML = renderStageContent("diagram");
      } else {
        const idx = Number(tab.replace("shot-", "")) || 0;
        stage.innerHTML = renderStageContent("shot", idx);
      }
    });
  });

  body.addEventListener("click", (e) => {
    const img = e.target.closest("[data-zoomable-img]");
    if (img) img.classList.toggle("is-zoomed");
  });

  openDialog(dialog);
}

/* ============================================================================
   MODAL 2: INTERACTIVE CLIENT-SIDE SANDBOXES
   ============================================================================ */
function openDemoModal(projectId) {
  const project = state.data?.projects?.find((p) => p.id === projectId);
  const dialog = document.getElementById("demo-modal");
  const title = document.getElementById("demo-modal-title");
  const kicker = document.getElementById("demo-modal-kicker");
  const body = document.getElementById("demo-modal-body");
  if (!project || !dialog || !body) return;

  clearDemoTimers();
  kicker.textContent = `SANDBOX EJECUTABLE // ${project.code.toUpperCase()}`;
  title.textContent = project.demoTitle || `Mini-Demo · ${project.name}`;

  if (project.demoType === "trading") {
    mountTradingSandbox(body);
  } else if (project.demoType === "ats") {
    mountAtsSandbox(body);
  } else if (project.demoType === "lifeflow") {
    mountLifeflowSandbox(body);
  } else if (project.demoType === "fittracker") {
    mountFitTrackerSandbox(body);
  } else {
    mountEtlSandbox(body);
  }

  openDialog(dialog);
}

/* 1) SANDBOX TRADING HUB: LOT SIZE CALCULATOR + LIVE MULTI-AGENT SIMULATOR */
function mountTradingSandbox(container) {
  const instruments = {
    XAUUSD: { label: "XAUUSD (Oro Spot)", pipValuePerLot: 10.0, unit: "pips", defaultSl: 45, lotStep: 0.01 },
    BTCUSDT: { label: "BTCUSDT (Perp Futures)", pipValuePerLot: 1.0, unit: "USD move", defaultSl: 420, lotStep: 0.001 },
    BOOM500: { label: "Deriv Boom 500", pipValuePerLot: 1.0, unit: "pts", defaultSl: 25, lotStep: 0.1 },
    BOOM900: { label: "Deriv Boom 900", pipValuePerLot: 1.0, unit: "pts", defaultSl: 30, lotStep: 0.1 },
  };

  const agents = [
    { id: "BTC", name: "BTC Futures Multi-Agent", service: "btc-trading.service", price: 96420, status: "IN_POSITION", pnl: 142.5, latency: 18 },
    { id: "GOLD", name: "Oro XAUUSD Quantitative", service: "gold-bot.service", price: 2648.4, status: "PROFIT_LOCKED", pnl: 88.2, latency: 14 },
    { id: "DERIV", name: "Deriv Boom 500/900 Spike", service: "synth-hunter.service", price: 4812.7, status: "SCANNING", pnl: 36.9, latency: 22 },
  ];

  let regime = "NORMAL";
  let running = true;

  container.innerHTML = `
    <div class="sandbox-grid">
      <section class="sandbox-panel">
        <h3>01 // CALCULADORA DE LOTAJE DINÁMICO (MT5 RISK GUARD)</h3>
        <div class="preset-row">
          <button class="preset-btn is-active" type="button" data-bal-preset="1000">Balance $1,000</button>
          <button class="preset-btn" type="button" data-bal-preset="10000">Balance $10,000</button>
        </div>

        <div class="form-grid">
          <div class="field">
            <label for="tr-balance">Balance Cuenta (USD)</label>
            <input id="tr-balance" type="number" min="50" step="50" value="1000" />
          </div>
          <div class="field">
            <label for="tr-risk">Riesgo por Trade (%)</label>
            <input id="tr-risk" type="number" min="0.1" max="10" step="0.1" value="1.0" />
          </div>
          <div class="field">
            <label for="tr-instrument">Instrumento</label>
            <select id="tr-instrument">
              ${Object.entries(instruments)
                .map(([k, v]) => `<option value="${k}">${escapeHtml(v.label)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="tr-sl">Stop Loss (<span id="tr-sl-unit">pips</span>)</label>
            <input id="tr-sl" type="number" min="1" step="1" value="45" />
          </div>
          <div class="field field-full">
            <label for="tr-rr">Ratio Riesgo / Beneficio (R:R — Default 1:1.65)</label>
            <input id="tr-rr" type="number" min="1.0" max="6.0" step="0.05" value="1.65" />
          </div>
        </div>

        <div class="kpi-grid-2">
          <div class="kpi-stat"><span>LOTAJE RECOMENDADO</span><strong class="cyan" id="tr-out-lot">0.02 lots</strong></div>
          <div class="kpi-stat"><span>RIESGO MÁXIMO (USD)</span><strong class="amber" id="tr-out-risk">$10.00</strong></div>
          <div class="kpi-stat"><span>TAKE PROFIT (<span id="tr-out-rr">1:1.65</span>)</span><strong id="tr-out-tp">74.3 pips</strong></div>
          <div class="kpi-stat"><span>PROFIT PROYECTADO</span><strong id="tr-out-reward">+$16.50</strong></div>
        </div>
      </section>

      <section class="sandbox-panel">
        <h3>02 // TELEMETRÍA EN VIVO DE AGENTES (BTC · GOLD · DERIV)</h3>
        <div class="preset-row" style="justify-content:space-between;align-items:center;">
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button class="btn btn-sm btn-emerald" type="button" id="tr-toggle-sim">⏸ Pausar Stream</button>
            <button class="btn btn-sm btn-ghost" type="button" id="tr-step-sim">⚡ Simular Tick</button>
          </div>
          <select id="tr-regime" style="padding:0.35rem 0.5rem;border-radius:6px;background:var(--bg);border:1px solid var(--border-strong);font-size:0.75rem;">
            <option value="NORMAL">Régimen: NORMAL</option>
            <option value="TREND_BREAKOUT">Régimen: TREND_BREAKOUT</option>
            <option value="SPIKE_ALERT">Régimen: SPIKE_ALERT</option>
            <option value="KILL_SWITCH">Régimen: RISK_GUARD_LOCK</option>
          </select>
        </div>

        <div class="agent-list" id="tr-agent-list"></div>

        <div class="kpi-grid-2" style="margin-top:0.85rem;">
          <div class="kpi-stat"><span>PNL SESIÓN AGREGADO</span><strong id="tr-total-pnl">+$267.60</strong></div>
          <div class="kpi-stat"><span>WS TELEMETRY PUSH</span><strong class="cyan" id="tr-ws-status">1.5s · LIVE</strong></div>
        </div>
      </section>
    </div>
  `;

  const balInput = container.querySelector("#tr-balance");
  const riskInput = container.querySelector("#tr-risk");
  const instSelect = container.querySelector("#tr-instrument");
  const slInput = container.querySelector("#tr-sl");
  const rrInput = container.querySelector("#tr-rr");

  function recalcPosition() {
    const balance = Math.max(1, Number(balInput.value) || 1000);
    const riskPct = Math.max(0.05, Number(riskInput.value) || 1.0);
    const inst = instruments[instSelect.value] || instruments.XAUUSD;
    const sl = Math.max(1, Number(slInput.value) || inst.defaultSl);
    const rr = Math.max(0.5, Number(rrInput.value) || 1.65);

    container.querySelector("#tr-sl-unit").textContent = inst.unit;
    const riskUsd = balance * (riskPct / 100);
    const rawLot = riskUsd / (sl * inst.pipValuePerLot);
    const safeLot = Math.max(inst.lotStep, Math.floor(rawLot / inst.lotStep) * inst.lotStep);
    const tpDistance = sl * rr;
    const rewardUsd = riskUsd * rr;

    container.querySelector("#tr-out-lot").textContent = `${safeLot.toFixed(inst.lotStep < 0.01 ? 3 : 2)} lots`;
    container.querySelector("#tr-out-risk").textContent = `$${riskUsd.toFixed(2)}`;
    container.querySelector("#tr-out-rr").textContent = `1:${rr.toFixed(2)}`;
    container.querySelector("#tr-out-tp").textContent = `${tpDistance.toFixed(1)} ${inst.unit}`;
    container.querySelector("#tr-out-reward").textContent = `+$${rewardUsd.toFixed(2)}`;
  }

  container.querySelectorAll("[data-bal-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      container.querySelectorAll("[data-bal-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      balInput.value = btn.dataset.balPreset;
      recalcPosition();
    });
  });

  instSelect.addEventListener("change", () => {
    slInput.value = instruments[instSelect.value].defaultSl;
    recalcPosition();
  });

  [balInput, riskInput, slInput, rrInput].forEach((el) => el.addEventListener("input", recalcPosition));
  recalcPosition();

  function renderAgents() {
    const list = container.querySelector("#tr-agent-list");
    let total = 0;
    list.innerHTML = agents
      .map((ag) => {
        total += ag.pnl;
        const badgeClass =
          ag.status === "KILL_LOCKED"
            ? "badge-miss"
            : ag.status === "PROFIT_LOCKED"
              ? "badge-ok"
              : ag.status === "IN_POSITION"
                ? "badge-info"
                : "badge-warn";
        const pnlColor = ag.pnl >= 0 ? "var(--emerald)" : "var(--rose)";
        return `
          <div class="agent-row">
            <div class="agent-meta">
              <strong>${escapeHtml(ag.name)}</strong>
              <small>${escapeHtml(ag.service)} · px ${ag.price.toFixed(ag.id === "GOLD" ? 2 : 1)} · ${ag.latency}ms</small>
            </div>
            <div class="agent-state">
              <span class="badge-pill ${badgeClass}">${escapeHtml(ag.status)}</span>
              <div style="margin-top:0.25rem;color:${pnlColor};font-weight:700;">
                ${ag.pnl >= 0 ? "+" : ""}$${ag.pnl.toFixed(2)}
              </div>
            </div>
          </div>
        `;
      })
      .join("");
    const totalEl = container.querySelector("#tr-total-pnl");
    totalEl.textContent = `${total >= 0 ? "+" : ""}$${total.toFixed(2)}`;
    totalEl.style.color = total >= 0 ? "var(--emerald)" : "var(--rose)";
  }

  function stepAgents() {
    const statuses = ["SCANNING", "IN_POSITION", "PROFIT_LOCKED"];
    agents.forEach((ag) => {
      if (regime === "KILL_SWITCH") {
        ag.status = "KILL_LOCKED";
        ag.latency = 9;
        return;
      }
      const volScale = regime === "SPIKE_ALERT" ? 3.2 : regime === "TREND_BREAKOUT" ? 2.1 : 1.0;
      const priceDelta = (Math.random() - 0.46) * (ag.id === "BTC" ? 95 : ag.id === "GOLD" ? 3.2 : 12) * volScale;
      ag.price = Math.max(10, ag.price + priceDelta);
      ag.pnl += (Math.random() - 0.38) * 14 * volScale;
      ag.latency = Math.floor(11 + Math.random() * 19);
      if (Math.random() > 0.65) {
        ag.status = statuses[Math.floor(Math.random() * statuses.length)];
      }
    });
    renderAgents();
  }

  container.querySelector("#tr-regime").addEventListener("change", (e) => {
    regime = e.target.value;
    container.querySelector("#tr-ws-status").textContent =
      regime === "KILL_SWITCH" ? "LOCKED · SAFE" : "1.5s · LIVE";
    stepAgents();
  });

  const toggleBtn = container.querySelector("#tr-toggle-sim");
  toggleBtn.addEventListener("click", () => {
    running = !running;
    toggleBtn.textContent = running ? "⏸ Pausar Stream" : "▶ Reanudar Stream";
    container.querySelector("#tr-ws-status").textContent = running ? "1.5s · LIVE" : "PAUSED";
  });

  container.querySelector("#tr-step-sim").addEventListener("click", stepAgents);
  renderAgents();
  state.activeDemoInterval = setInterval(() => {
    if (running) stepAgents();
  }, 1500);
}

/* 2) SANDBOX CAREER ATS: LIVE JOB DESCRIPTION MATCHER & KEYWORD ENGINE */
function mountAtsSandbox(container) {
  const sampleOffers = {
    data: `Buscamos Senior Data & Backend Engineer para diseñar pipelines ETL en Python, procesamiento asíncrono con AsyncIO, modelado SQL en PostgreSQL y SQLite, despliegue en Linux con Docker y observabilidad de sistemas 24/7. Valoramos experiencia con FastAPI y APIs REST.`,
    backend: `Backend Python Developer (Remoto): Arquitectura de microservicios en FastAPI, WebSockets en tiempo real, colas de tareas resilientes, Linux Systemd, GitHub CI/CD y optimización de consultas SQL.`,
    nontech: `Coordinador de Trade Marketing y Ventas B2B: Buscamos ejecutivo de cuentas para gestión comercial, CRM de clientes, campañas de redes sociales y facturación administrativa.`,
  };

  const candidateMatrix = [
    { key: "Python", weight: 15, aliases: ["python", "asyncio", "fpdf", "pydantic"] },
    { key: "FastAPI / APIs", weight: 12, aliases: ["fastapi", "api", "apis", "rest", "aiohttp"] },
    { key: "SQL / SQLite / Postgres", weight: 14, aliases: ["sql", "sqlite", "postgresql", "postgres", "prisma", "3fn"] },
    { key: "ETL / Data Pipelines", weight: 14, aliases: ["etl", "pipeline", "pipelines", "data", "datos", "analytics"] },
    { key: "Linux / Systemd", weight: 10, aliases: ["linux", "systemd", "ubuntu", "bash", "self-hosted"] },
    { key: "Docker / Infra", weight: 9, aliases: ["docker", "nginx", "ci/cd", "github"] },
    { key: "WebSockets / Real-Time", weight: 8, aliases: ["websocket", "websockets", "streaming", "telemetría", "telemetry"] },
    { key: "TypeScript / React", weight: 8, aliases: ["typescript", "react", "javascript", "node"] },
    { key: "Multi-Agente / LLM", weight: 10, aliases: ["agente", "agentes", "multi-agent", "llm", "prompt", "automatización", "automation"] },
  ];

  const nonTechPatterns = ["trade marketing", "redes sociales", "ejecutivo de cuentas", "ventas b2b", "facturación"];

  container.innerHTML = `
    <div class="sandbox-grid">
      <section class="sandbox-panel">
        <h3>01 // PEGAR OFERTA LABORAL (EVALUADOR ATS + GUARDRAILS)</h3>
        <div class="preset-row">
          <button class="preset-btn is-active" type="button" data-sample="data">Ejemplo: Data Engineer</button>
          <button class="preset-btn" type="button" data-sample="backend">Ejemplo: Backend FastAPI</button>
          <button class="preset-btn" type="button" data-sample="nontech">Ejemplo: Guardrail No-Tech</button>
        </div>
        <div class="field">
          <label for="ats-input">Descripción del puesto / Requisitos técnicos</label>
          <textarea id="ats-input" rows="8" placeholder="Pega aquí la descripción de la vacante...">${escapeHtml(
            sampleOffers.data,
          )}</textarea>
        </div>
        <p class="mono" style="font-size:0.73rem;color:var(--text-dim);margin:0.65rem 0 0;">
          Motor equivalente a <code>ATSEvaluator</code> + <code>check_technical_stack_match()</code> de linkedin-bot-hunter.
        </p>
      </section>

      <section class="sandbox-panel">
        <h3>02 // COMPATIBILIDAD TÉCNICA EN TIEMPO REAL</h3>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="mono" style="font-size:0.8rem;color:var(--text-muted);">ATS SCORE</span>
          <strong class="mono" id="ats-score-val" style="font-size:1.5rem;color:var(--emerald);">0%</strong>
        </div>
        <div class="progress-track"><div class="progress-fill" id="ats-score-bar" style="width:0%"></div></div>

        <div class="kpi-grid-2" style="margin-bottom:0.85rem;">
          <div class="kpi-stat"><span>DECISIÓN ORQUESTADOR</span><strong id="ats-decision">-</strong></div>
          <div class="kpi-stat"><span>PERFIL CV SUGERIDO</span><strong class="cyan" id="ats-profile">-</strong></div>
        </div>

        <p class="mono" style="font-size:0.74rem;color:var(--text-muted);margin:0 0 0.45rem;">KEYWORDS DETECTADAS VS FALTANTES</p>
        <div class="chip-cloud" id="ats-chips"></div>
      </section>
    </div>
  `;

  const input = container.querySelector("#ats-input");

  function evaluateOffer() {
    const raw = (input.value || "").toLowerCase();
    const isBlockedNonTech =
      nonTechPatterns.some((p) => raw.includes(p)) && !raw.includes("python") && !raw.includes("engineer") && !raw.includes("sql");

    let matchedWeight = 0;
    const totalWeight = candidateMatrix.reduce((acc, item) => acc + item.weight, 0);
    const chipsHtml = [];

    candidateMatrix.forEach((item) => {
      const hit = item.aliases.some((alias) => new RegExp(`\\b${alias.replace("/", "\\/")}`, "i").test(raw));
      if (hit) {
        matchedWeight += item.weight;
        chipsHtml.push(`<span class="badge-pill badge-ok">✓ ${escapeHtml(item.key)}</span>`);
      } else {
        chipsHtml.push(`<span class="badge-pill badge-miss">· ${escapeHtml(item.key)}</span>`);
      }
    });

    // Normalize against realistic job descriptions (50+ weight hits = ~95% compatibility)
    const rawPct = isBlockedNonTech ? 0 : Math.min(99, Math.round((matchedWeight / (totalWeight * 0.62)) * 100));
    const score = Math.max(0, rawPct);

    const scoreEl = container.querySelector("#ats-score-val");
    const barEl = container.querySelector("#ats-score-bar");
    const decisionEl = container.querySelector("#ats-decision");
    const profileEl = container.querySelector("#ats-profile");

    scoreEl.textContent = `${score}%`;
    barEl.style.width = `${score}%`;

    if (isBlockedNonTech) {
      decisionEl.textContent = "IGNORED (Guardrail)";
      decisionEl.style.color = "var(--rose)";
      profileEl.textContent = "Descartado (No Técnico)";
      scoreEl.style.color = "var(--rose)";
    } else if (score >= 55) {
      decisionEl.textContent = "READY_TO_APPLY";
      decisionEl.style.color = "var(--emerald)";
      profileEl.textContent = raw.includes("etl") || raw.includes("data") ? "Data & ETL Engineer" : "Backend Python Arch";
      scoreEl.style.color = "var(--emerald)";
    } else if (score >= 35) {
      decisionEl.textContent = "MANUAL_REVIEW";
      decisionEl.style.color = "var(--amber)";
      profileEl.textContent = "Full-Stack / Systems";
      scoreEl.style.color = "var(--amber)";
    } else {
      decisionEl.textContent = "DISCARDED (<35%)";
      decisionEl.style.color = "var(--rose)";
      profileEl.textContent = "Sin Match Suficiente";
      scoreEl.style.color = "var(--rose)";
    }

    container.querySelector("#ats-chips").innerHTML = chipsHtml.join("");
  }

  container.querySelectorAll("[data-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      container.querySelectorAll("[data-sample]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      input.value = sampleOffers[btn.dataset.sample];
      evaluateOffer();
    });
  });

  input.addEventListener("input", evaluateOffer);
  evaluateOffer();
}

/* 3) SANDBOX LIFEFLOW: OPERATIONAL BLOCKS & KPI RECALCULATION */
function mountLifeflowSandbox(container) {
  const blocks = [
    { id: 1, title: "Deep Work: Optimizar FastAPI Telemetry", type: "Deep Work", minutes: 90, priority: "ALTA", done: true },
    { id: 2, title: "Entreno Fuerza + Movilidad", type: "Salud", minutes: 60, priority: "ALTA", done: true },
    { id: 3, title: "Revisión Presupuesto Mensual & Ahorro", type: "Finanzas", minutes: 30, priority: "MEDIA", done: false },
    { id: 4, title: "Proyecto Final UTN · Arquitectura", type: "Académico", minutes: 75, priority: "ALTA", done: false },
  ];
  let nextId = 5;

  container.innerHTML = `
    <div class="sandbox-grid">
      <section class="sandbox-panel">
        <h3>01 // NUEVO BLOQUE OPERATIVO / HÁBITO</h3>
        <form id="lf-form" class="form-grid">
          <div class="field field-full">
            <label for="lf-title">Título del Bloque</label>
            <input id="lf-title" type="text" required placeholder="Ej: Pipeline SQLite WAL + Tests" />
          </div>
          <div class="field">
            <label for="lf-type">Área</label>
            <select id="lf-type">
              <option value="Deep Work">Deep Work</option>
              <option value="Salud">Salud</option>
              <option value="Finanzas">Finanzas</option>
              <option value="Académico">Académico</option>
            </select>
          </div>
          <div class="field">
            <label for="lf-mins">Duración (min)</label>
            <input id="lf-mins" type="number" min="10" max="360" step="5" value="45" required />
          </div>
          <div class="field field-full">
            <label for="lf-prio">Prioridad</label>
            <select id="lf-prio">
              <option value="ALTA">ALTA (Protegido)</option>
              <option value="MEDIA">MEDIA</option>
              <option value="BAJA">BAJA (Replanificable)</option>
            </select>
          </div>
          <div class="field field-full">
            <button class="btn btn-primary" type="submit">+ Registrar Bloque en Memoria</button>
          </div>
        </form>
      </section>

      <section class="sandbox-panel">
        <h3>02 // KPIS EN TIEMPO REAL &amp; AGENDA</h3>
        <div class="kpi-grid-2">
          <div class="kpi-stat"><span>CUMPLIMIENTO</span><strong id="lf-kpi-pct">0%</strong></div>
          <div class="kpi-stat"><span>HORAS PLANIFICADAS</span><strong class="cyan" id="lf-kpi-hrs">0h</strong></div>
          <div class="kpi-stat"><span>BLOQUES COMPLETADOS</span><strong id="lf-kpi-done">0 / 0</strong></div>
          <div class="kpi-stat"><span>ESTADO MOTOR</span><strong class="amber" id="lf-kpi-state">BALANCEADO</strong></div>
        </div>
        <div class="ledger-table" id="lf-list"></div>
      </section>
    </div>
  `;

  function render() {
    const total = blocks.length;
    const doneCount = blocks.filter((b) => b.done).length;
    const totalMins = blocks.reduce((acc, b) => acc + b.minutes, 0);
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    container.querySelector("#lf-kpi-pct").textContent = `${pct}%`;
    container.querySelector("#lf-kpi-hrs").textContent = `${(totalMins / 60).toFixed(1)}h`;
    container.querySelector("#lf-kpi-done").textContent = `${doneCount} / ${total}`;
    container.querySelector("#lf-kpi-state").textContent = totalMins > 480 ? "SOBRECARGA" : "SOSTENIBLE";

    container.querySelector("#lf-list").innerHTML = blocks
      .map(
        (b) => `
        <div class="ledger-item ${b.done ? "is-done" : ""}">
          <div>
            <strong style="font-size:0.86rem;">${escapeHtml(b.title)}</strong>
            <div class="mono" style="font-size:0.71rem;color:var(--text-dim);">
              ${escapeHtml(b.type)} · ${b.minutes} min · ${escapeHtml(b.priority)}
            </div>
          </div>
          <div class="ledger-actions">
            <button class="icon-btn" type="button" data-lf-toggle="${b.id}">${b.done ? "↩" : "✓"}</button>
            <button class="icon-btn" type="button" data-lf-del="${b.id}">✕</button>
          </div>
        </div>
      `,
      )
      .join("");
  }

  container.querySelector("#lf-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = container.querySelector("#lf-title").value.trim();
    const type = container.querySelector("#lf-type").value;
    const minutes = Math.max(5, Number(container.querySelector("#lf-mins").value) || 45);
    const priority = container.querySelector("#lf-prio").value;
    if (!title) return;
    blocks.unshift({ id: nextId++, title, type, minutes, priority, done: false });
    container.querySelector("#lf-title").value = "";
    render();
  });

  container.querySelector("#lf-list").addEventListener("click", (e) => {
    const tog = e.target.closest("[data-lf-toggle]");
    if (tog) {
      const item = blocks.find((b) => b.id === Number(tog.dataset.lfToggle));
      if (item) item.done = !item.done;
      render();
      return;
    }
    const del = e.target.closest("[data-lf-del]");
    if (del) {
      const idx = blocks.findIndex((b) => b.id === Number(del.dataset.lfDel));
      if (idx !== -1) blocks.splice(idx, 1);
      render();
    }
  });

  render();
}

/* 4) SANDBOX FITRACKER PRO: STRENGTH TRAINING, TONNAGE / 1RM & WEEKLY PROGRESS */
function mountFitTrackerSandbox(container) {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const weeklyGoalDays = 4;

  const initialSets = [
    { id: 1, exercise: "Sentadilla Libre", day: "Lun", weight: 120, reps: 5, sets: 4 },
    { id: 2, exercise: "Press de Banca Plano", day: "Mar", weight: 95, reps: 6, sets: 4 },
    { id: 3, exercise: "Peso Muerto Convencional", day: "Jue", weight: 140, reps: 4, sets: 3 },
    { id: 4, exercise: "Remo con Barra", day: "Vie", weight: 85, reps: 8, sets: 4 },
  ];
  let workoutSets = initialSets.map((item) => ({ ...item }));
  let nextId = 5;

  const calcEpley1RM = (weight, reps) => (reps <= 1 ? weight : weight * (1 + reps / 30));

  container.innerHTML = `
    <div class="sandbox-grid">
      <section class="sandbox-panel">
        <h3>01 // REGISTRAR SERIE (FUERZA &amp; TONELAJE)</h3>
        <div class="preset-row">
          <button class="preset-btn is-active" type="button" data-ft-preset="upper">+ Preset Tren Superior</button>
          <button class="preset-btn" type="button" data-ft-preset="lower">+ Preset Fuerza Pierna</button>
          <button class="preset-btn" type="button" data-ft-preset="reset">↺ Reset Base</button>
        </div>
        <form id="ft-form" class="form-grid">
          <div class="field field-full">
            <label for="ft-exercise">Ejercicio</label>
            <input id="ft-exercise" type="text" required value="Press Militar Barra" placeholder="Ej: Sentadilla, Press Banca..." />
          </div>
          <div class="field">
            <label for="ft-day">Día de la Semana</label>
            <select id="ft-day">
              ${days.map((d) => `<option value="${d}">${d}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="ft-weight">Peso (kg)</label>
            <input id="ft-weight" type="number" min="1" max="500" step="0.5" value="65" required />
          </div>
          <div class="field">
            <label for="ft-reps">Repeticiones</label>
            <input id="ft-reps" type="number" min="1" max="50" step="1" value="6" required />
          </div>
          <div class="field">
            <label for="ft-sets">Series</label>
            <input id="ft-sets" type="number" min="1" max="20" step="1" value="4" required />
          </div>
          <div class="field field-full">
            <div class="formula-preview mono" id="ft-preview">e1RM Epley: 78.0 kg · Tonelaje bloque: +1,560 kg</div>
          </div>
          <div class="field field-full">
            <button class="btn btn-emerald" type="submit">+ Registrar Series &amp; Recalcular Progreso</button>
          </div>
        </form>
      </section>

      <section class="sandbox-panel">
        <h3>02 // TONELAJE, 1RM &amp; PROGRESO SEMANAL</h3>
        <div class="kpi-grid-2">
          <div class="kpi-stat"><span>TONELAJE SEMANAL</span><strong id="ft-kpi-ton">0 kg</strong></div>
          <div class="kpi-stat"><span>MEJOR e1RM (EPLEY)</span><strong class="cyan" id="ft-kpi-1rm">0 kg</strong></div>
          <div class="kpi-stat"><span>VOLUMEN TOTAL</span><strong id="ft-kpi-vol">0 Series</strong></div>
          <div class="kpi-stat"><span>META SEMANAL</span><strong class="amber" id="ft-kpi-goal">0 / 4 Días</strong></div>
        </div>
        <div class="weekly-bars" id="ft-weekly-bars" aria-label="Distribución de tonelaje semanal"></div>
        <div class="ledger-table" id="ft-list"></div>
      </section>
    </div>
  `;

  const exInput = container.querySelector("#ft-exercise");
  const daySelect = container.querySelector("#ft-day");
  const weightInput = container.querySelector("#ft-weight");
  const repsInput = container.querySelector("#ft-reps");
  const setsInput = container.querySelector("#ft-sets");

  function updatePreview() {
    const w = Math.max(1, Number(weightInput.value) || 0);
    const r = Math.max(1, Number(repsInput.value) || 1);
    const s = Math.max(1, Number(setsInput.value) || 1);
    const e1rm = calcEpley1RM(w, r);
    const tonnage = w * r * s;
    container.querySelector("#ft-preview").textContent =
      `e1RM Epley: ${e1rm.toFixed(1)} kg · Tonelaje bloque: +${tonnage.toLocaleString("en-US")} kg`;
  }

  function render() {
    const totalTonnage = workoutSets.reduce((acc, item) => acc + item.weight * item.reps * item.sets, 0);
    const totalSeries = workoutSets.reduce((acc, item) => acc + item.sets, 0);
    const best1RM = workoutSets.reduce((max, item) => Math.max(max, calcEpley1RM(item.weight, item.reps)), 0);
    const activeDays = new Set(workoutSets.map((item) => item.day));
    const goalPct = Math.min(100, Math.round((activeDays.size / weeklyGoalDays) * 100));

    const tonnageLabel =
      totalTonnage >= 1000
        ? `${totalTonnage.toLocaleString("en-US")} kg (${(totalTonnage / 1000).toFixed(2)} Tn)`
        : `${totalTonnage.toLocaleString("en-US")} kg`;

    container.querySelector("#ft-kpi-ton").textContent = tonnageLabel;
    container.querySelector("#ft-kpi-1rm").textContent = `${best1RM.toFixed(1)} kg`;
    container.querySelector("#ft-kpi-vol").textContent = `${totalSeries} Series`;
    container.querySelector("#ft-kpi-goal").textContent = `${activeDays.size} / ${weeklyGoalDays} Días (${goalPct}%)`;

    const tonnageByDay = Object.fromEntries(days.map((d) => [d, 0]));
    workoutSets.forEach((item) => {
      tonnageByDay[item.day] = (tonnageByDay[item.day] || 0) + item.weight * item.reps * item.sets;
    });
    const maxDayTonnage = Math.max(1, ...Object.values(tonnageByDay));

    container.querySelector("#ft-weekly-bars").innerHTML = days
      .map((d) => {
        const val = tonnageByDay[d] || 0;
        const heightPct = val > 0 ? Math.max(16, Math.round((val / maxDayTonnage) * 100)) : 4;
        return `
          <div class="weekly-bar-col" title="${d}: ${val.toLocaleString("en-US")} kg">
            <div class="weekly-bar-track">
              <div class="weekly-bar-fill" style="height:${heightPct}%;opacity:${val > 0 ? 1 : 0.25};"></div>
            </div>
            <span class="weekly-bar-label">${d}</span>
          </div>
        `;
      })
      .join("");

    container.querySelector("#ft-list").innerHTML = workoutSets
      .map((item) => {
        const tonnage = item.weight * item.reps * item.sets;
        const e1rm = calcEpley1RM(item.weight, item.reps);
        return `
          <div class="ledger-item">
            <div>
              <strong style="font-size:0.86rem;">${escapeHtml(item.exercise)}</strong>
              <div class="mono" style="font-size:0.71rem;color:var(--text-dim);">
                <span class="badge-pill badge-ok">${escapeHtml(item.day)}</span>
                · ${item.sets}×${item.reps} @ ${item.weight}kg · e1RM ${e1rm.toFixed(1)}kg
              </div>
            </div>
            <div class="ledger-actions">
              <span class="mono" style="font-size:0.82rem;font-weight:700;color:var(--emerald);">+${tonnage.toLocaleString("en-US")}kg</span>
              <button class="icon-btn" type="button" data-ft-del="${item.id}" aria-label="Eliminar registro">✕</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  container.querySelectorAll("[data-ft-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      container.querySelectorAll("[data-ft-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const preset = btn.dataset.ftPreset;
      if (preset === "upper") {
        workoutSets.unshift({ id: nextId++, exercise: "Press Inclinado Mancuernas", day: "Mié", weight: 75, reps: 8, sets: 4 });
      } else if (preset === "lower") {
        workoutSets.unshift({ id: nextId++, exercise: "Sentadilla Búlgara", day: "Sáb", weight: 70, reps: 8, sets: 3 });
      } else if (preset === "reset") {
        workoutSets = initialSets.map((item) => ({ ...item }));
      }
      render();
    });
  });

  container.querySelector("#ft-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const exercise = exInput.value.trim();
    const day = daySelect.value;
    const weight = Math.max(1, Number(weightInput.value) || 20);
    const reps = Math.max(1, Math.round(Number(repsInput.value) || 5));
    const sets = Math.max(1, Math.round(Number(setsInput.value) || 3));
    if (!exercise) return;
    workoutSets.unshift({ id: nextId++, exercise, day, weight, reps, sets });
    render();
  });

  container.querySelector("#ft-list").addEventListener("click", (e) => {
    const del = e.target.closest("[data-ft-del]");
    if (!del) return;
    const idx = workoutSets.findIndex((item) => item.id === Number(del.dataset.ftDel));
    if (idx !== -1) workoutSets.splice(idx, 1);
    render();
  });

  [weightInput, repsInput, setsInput].forEach((el) => el.addEventListener("input", updatePreview));
  updatePreview();
  render();
}

/* 5) SANDBOX DATA ENGINEERING LAB: ETL PIPELINE SIMULATOR */
function mountEtlSandbox(container) {
  container.innerHTML = `
    <div class="sandbox-grid">
      <section class="sandbox-panel">
        <h3>01 // CONFIGURACIÓN DEL PIPELINE ETL</h3>
        <div class="form-grid">
          <div class="field">
            <label for="etl-rows">Tamaño del Batch (filas)</label>
            <input id="etl-rows" type="number" min="500" max="100000" step="500" value="15000" />
          </div>
          <div class="field">
            <label for="etl-workers">Workers AsyncIO</label>
            <input id="etl-workers" type="number" min="1" max="16" value="4" />
          </div>
          <div class="field field-full">
            <label for="etl-mode">Modo de Validación Relacional</label>
            <select id="etl-mode">
              <option value="strict">Estricto 3FN + SHA-256 Dedupe</option>
              <option value="fast">Fast Append (WAL Batch)</option>
            </select>
          </div>
          <div class="field field-full">
            <button class="btn btn-primary" type="button" id="etl-run-btn">⚡ Ejecutar Batch ETL Simulado</button>
          </div>
        </div>
      </section>

      <section class="sandbox-panel">
        <h3>02 // TELEMETRÍA DE EJECUCIÓN &amp; CALIDAD</h3>
        <div class="kpi-grid-2">
          <div class="kpi-stat"><span>THROUGHPUT</span><strong class="cyan" id="etl-tp">0 rows/s</strong></div>
          <div class="kpi-stat"><span>LATENCIA TOTAL</span><strong id="etl-lat">0 ms</strong></div>
          <div class="kpi-stat"><span>FILAS CARGADAS (WAL)</span><strong id="etl-loaded">0</strong></div>
          <div class="kpi-stat"><span>DUPLICADOS FILTRADOS</span><strong class="amber" id="etl-dedupe">0</strong></div>
        </div>
        <pre id="etl-log" class="mono" style="margin-top:0.85rem;padding:0.75rem;background:var(--bg);border:1px solid var(--border);border-radius:8px;font-size:0.74rem;color:#CBD5E1;white-space:pre-wrap;"></pre>
      </section>
    </div>
  `;

  function runBatch() {
    const rows = Math.max(100, Number(container.querySelector("#etl-rows").value) || 15000);
    const workers = Math.max(1, Number(container.querySelector("#etl-workers").value) || 4);
    const mode = container.querySelector("#etl-mode").value;

    const dedupeRatio = mode === "strict" ? 0.042 : 0.012;
    const filtered = Math.round(rows * dedupeRatio);
    const loaded = rows - filtered;
    const latencyMs = Math.max(24, Math.round((rows / (workers * 38)) * (mode === "strict" ? 1.18 : 0.82)));
    const throughput = Math.round((rows / latencyMs) * 1000);

    container.querySelector("#etl-tp").textContent = `${throughput.toLocaleString("en-US")} rows/s`;
    container.querySelector("#etl-lat").textContent = `${latencyMs} ms`;
    container.querySelector("#etl-loaded").textContent = loaded.toLocaleString("en-US");
    container.querySelector("#etl-dedupe").textContent = filtered.toLocaleString("en-US");

    container.querySelector("#etl-log").textContent = [
      `[EXTRACT]  ${rows.toLocaleString("en-US")} registros leídos con ${workers} corrutinas`,
      `[DEDUPE]   ${filtered} colisiones SHA-256 descartadas idempotentemente`,
      `[LOAD_WAL] ${loaded.toLocaleString("en-US")} filas commiteadas en SQLite WAL (${latencyMs}ms)`,
      `[STATUS]   INTEGRITY_OK · ZERO_DATA_LOSS`,
    ].join("\n");
  }

  container.querySelector("#etl-run-btn").addEventListener("click", runBatch);
  runBatch();
}

/* ============================================================================
   MODAL & NAVIGATION LIFECYCLE
   ============================================================================ */
function openDialog(dialog) {
  if (!dialog.open) {
    dialog.showModal();
  }
  document.body.classList.add("modal-open");
}

function closeDialog(dialog) {
  if (!dialog) return;
  if (dialog.id === "demo-modal") {
    clearDemoTimers();
  }
  if (dialog.open) {
    dialog.close();
  }
  document.body.classList.remove("modal-open");
}

function bindEvents() {
  // Mobile nav toggle
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Category filter pills
  document.querySelectorAll("[data-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((p) => {
        p.classList.remove("is-active");
        p.setAttribute("aria-selected", "false");
      });
      pill.classList.add("is-active");
      pill.setAttribute("aria-selected", "true");
      state.activeFilter = pill.dataset.filter || "Todos";
      renderProjectsGrid();
    });
  });

  // Global delegated clicks for modals and email copy
  document.addEventListener("click", async (e) => {
    const archBtn = e.target.closest("[data-open-arch]");
    if (archBtn) {
      openArchitectureModal(archBtn.dataset.openArch);
      return;
    }

    const demoBtn = e.target.closest("[data-open-demo]");
    if (demoBtn) {
      openDemoModal(demoBtn.dataset.openDemo);
      return;
    }

    const switchBtn = e.target.closest("[data-switch-to-demo]");
    if (switchBtn) {
      closeDialog(document.getElementById("arch-modal"));
      openDemoModal(switchBtn.dataset.switchToDemo);
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      closeDialog(document.getElementById(closeBtn.dataset.closeModal));
      return;
    }

    const copyBtn = e.target.closest("[data-copy-email]");
    if (copyBtn) {
      try {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
        showToast(`Copiado: ${EMAIL_ADDRESS}`);
      } catch {
        showToast(EMAIL_ADDRESS);
      }
    }
  });

  // Close dialogs on backdrop click or Esc
  ["arch-modal", "demo-modal"].forEach((id) => {
    const dialog = document.getElementById(id);
    if (!dialog) return;
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("close", () => {
      if (id === "demo-modal") clearDemoTimers();
      document.body.classList.remove("modal-open");
    });
  });
}

async function init() {
  bindEvents();
  try {
    const res = await fetch(PROJECTS_URL, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.data = await res.json();
    updateFilterCounts(state.data.projects || []);
    renderProjectsGrid();
  } catch (err) {
    const grid = document.getElementById("projects-grid");
    if (grid) {
      grid.innerHTML = `<div class="loading-state mono">Error cargando data/projects.json (${escapeHtml(
        err.message,
      )}). Abre vía servidor HTTP/GitHub Pages.</div>`;
    }
  }
}

document.addEventListener("DOMContentLoaded", init);
