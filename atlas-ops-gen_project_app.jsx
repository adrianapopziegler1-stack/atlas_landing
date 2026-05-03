/* App shell + Tweaks integration */

const { useTweaks } = window;
const {
  TweaksPanel, TweakSection, TweakRadio, TweakToggle, TweakText, TweakSelect,
} = window;

const DEFAULTS = window.__TWEAK_DEFAULTS;

function App() {
  const [tweaks, setTweak] = useTweaks(DEFAULTS);

  // Apply theme/density/accent at the document level
  React.useEffect(() => {
    const root = document.documentElement;
    root.dataset.accent  = tweaks.accent;
    root.dataset.density = tweaks.density;
    root.dataset.theme   = tweaks.theme;
  }, [tweaks.accent, tweaks.density, tweaks.theme]);

  return (
    <>
      <Nav />

      <main>
        <Hero
          variant={tweaks.heroVariant}
          headline={tweaks.headline}
        />

        <section className="section" data-screen-label="Problem" id="problem">
          <window.Problem />
        </section>

        <section className="section" data-screen-label="Agents" id="agents">
          <window.Agents />
        </section>

        <window.Metrics />

        <section className="section" data-screen-label="Security" id="security">
          <window.Security />
        </section>

        <section data-screen-label="CTA">
          <window.CTA />
        </section>
      </main>

      <footer data-screen-label="Footer">
        <window.Footer />
      </footer>

      <TweaksPanel title="Tweaks" subtitle="Atlas Ops Gen landing">
        <TweakSection title="Visual">
          <TweakRadio
            label="Theme"
            value={tweaks.theme}
            onChange={(v) => setTweak("theme", v)}
            options={[
              { value: "light", label: "Light" },
              { value: "dark",  label: "Dark"  },
            ]}
          />
          <TweakSelect
            label="Accent"
            value={tweaks.accent}
            onChange={(v) => setTweak("accent", v)}
            options={[
              { value: "amber",  label: "Amber (default)" },
              { value: "rust",   label: "Rust" },
              { value: "indigo", label: "Indigo" },
              { value: "moss",   label: "Moss" },
              { value: "ink",    label: "Mono / no accent" },
            ]}
          />
          <TweakRadio
            label="Density"
            value={tweaks.density}
            onChange={(v) => setTweak("density", v)}
            options={[
              { value: "compact",  label: "Compact" },
              { value: "spacious", label: "Spacious" },
            ]}
          />
        </TweakSection>

        <TweakSection title="Hero">
          <TweakRadio
            label="Layout"
            value={tweaks.heroVariant}
            onChange={(v) => setTweak("heroVariant", v)}
            options={[
              { value: "console",   label: "Live console" },
              { value: "statement", label: "Statement type" },
            ]}
          />
          <TweakText
            label="Headline"
            value={tweaks.headline}
            onChange={(v) => setTweak("headline", v)}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  return (
    <nav className="nav" data-screen-label="Nav">
      <div className="container nav-inner">
        <a href="#" className="brand">
          <span className="brand-mark">A</span>
          <span>Atlas Ops Gen</span>
        </a>
        <div className="nav-links">
          <a href="#problem">Problem</a>
          <a href="#agents">Agents</a>
          <a href="#results">Results</a>
        </div>
        <div className="nav-cta">
          <a href="#" className="btn-ghost btn" style={{ display: "inline-flex" }}>Sign in</a>
          <a href="#waitlist" className="btn">Join the waitlist <span className="arrow">→</span></a>
        </div>
      </div>
    </nav>
  );
}

/* ---------- Hero ---------- */
function Hero({ variant, headline }) {
  const headlineParts = headline.split(/\s+/);
  // pull the last 1-2 words to render as muted
  const tail = headlineParts.slice(-2).join(" ");
  const head = headlineParts.slice(0, -2).join(" ");

  return (
    <header className="hero section" data-variant={variant} data-screen-label="Hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-headline-stack">
            <div className="eyebrow">Atlas Ops Gen — autonomous freight desk</div>
            <h1 className="h-display">
              {head ? <>{head} <em>{tail}</em></> : headline}
            </h1>
            <p className="lede">
              The AI operations layer for freight forwarders, transport companies
              and brokers. Atlas reads every email, portal and tracking feed —
              then handles the next step before your team has to.
            </p>
            <div className="hero-cta">
              <a href="#waitlist" className="btn">Join the waitlist <span className="arrow">→</span></a>
            </div>
          </div>

          <div>
            <window.ConsoleMock />
          </div>
        </div>
      </div>
    </header>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
