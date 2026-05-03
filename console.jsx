/* Live ops console — animated mock that streams autonomous updates.
   Road-transport focused: FTL, LTL, Express, Dedicated. */

const SHIPMENTS_INIT = [
  { id: "AOG-48201", route: ["Bucharest",  "Berlin"],    mode: "FTL",       eta: "Apr 28", status: "ok",    note: "On schedule" },
  { id: "AOG-48199", route: ["Hamburg",    "Milan"],     mode: "LTL",       eta: "Apr 30", status: "warn",  note: "Border delay" },
  { id: "AOG-48196", route: ["Frankfurt",  "Vienna"],    mode: "Express",   eta: "Apr 26", status: "ok",    note: "Out for delivery" },
  { id: "AOG-48192", route: ["Cluj-Napoca","Munich"],    mode: "FTL",       eta: "Apr 27", status: "alert", note: "Re-routed" },
  { id: "AOG-48188", route: ["Rotterdam",  "Warsaw"],    mode: "Dedicated", eta: "May 02", status: "ok",    note: "Departed" },
  { id: "AOG-48185", route: ["Antwerp",    "Prague"],    mode: "LTL",       eta: "May 04", status: "ok",    note: "Loaded" },
  { id: "AOG-48181", route: ["Timișoara",  "Paris"],     mode: "Express",   eta: "May 06", status: "warn",  note: "ETA shift" },
];

const ACTIVITY_SCRIPT = [
  { t: "09:42:18", a: "ROUTING",   ref: "AOG-48192", text: "Re-routed via A1 — saves 3h 12m vs. original plan." },
  { t: "09:42:04", a: "DOCS",      ref: "AOG-48196", text: "CMR auto-filled and sent to driver." },
  { t: "09:41:51", a: "CARRIER",   ref: "AOG-48199", text: "Driver swap confirmed at Brenner — ETA updated." },
  { t: "09:41:33", a: "DISPATCH",  ref: "AOG-48188", text: "Dedicated lane assigned · truck #RO-7720." },
  { t: "09:41:09", a: "QUOTING",   ref: "RFQ-2204",  text: "Quote generated from email thread — 4 lanes, FTL+LTL." },
  { t: "09:40:48", a: "TRACKING",  ref: "AOG-48185", text: "Trailer ATLU-7720344 loaded at Antwerp depot." },
  { t: "09:40:22", a: "EXCEPTION", ref: "AOG-48181", text: "Driver hours-of-service capped. Reassigning leg." },
  { t: "09:39:55", a: "ROUTING",   ref: "AOG-48201", text: "On-time probability 94%. No action needed." },
];

function ConsoleMock() {
  const [shipments, setShipments] = React.useState(SHIPMENTS_INIT);
  const [activity, setActivity]   = React.useState(ACTIVITY_SCRIPT.slice(0, 5));
  const [flashId, setFlashId]     = React.useState(null);
  const [tick, setTick]           = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2400);
    return () => clearInterval(id);
  }, []);

  React.useEffect(() => {
    if (tick === 0) return;
    const next = ACTIVITY_SCRIPT[tick % ACTIVITY_SCRIPT.length];
    setActivity((prev) => [next, ...prev].slice(0, 5));
    const target = SHIPMENTS_INIT[tick % SHIPMENTS_INIT.length].id;
    setFlashId(target);

    if (tick % 3 === 0) {
      setShipments((rows) => rows.map((r) => {
        if (r.id !== target) return r;
        const next = r.status === "ok" ? "warn" : r.status === "warn" ? "ok" : "ok";
        return { ...r, status: next, note: next === "ok" ? "Resolved" : "Updated" };
      }));
    }
    const to = setTimeout(() => setFlashId(null), 1500);
    return () => clearTimeout(to);
  }, [tick]);

  return (
    <div className="console-wrap" role="img" aria-label="Live road-freight operations console">
      <div className="console-bar">
        <div className="console-bar-left">
          <div className="brand-mark" style={{ width: 22, height: 22, fontSize: 10 }}>A</div>
          <div className="console-tabs">
            <div className="console-tab active">Operations</div>
            <div className="console-tab">Quoting</div>
            <div className="console-tab">Dispatch</div>
            <div className="console-tab">Billing</div>
          </div>
        </div>
        <div className="console-status">
          <span className="dot"></span>
          <span>Atlas agents · 14 live</span>
        </div>
      </div>

      <div className="console-body">
        <div className="shipment-list">
          {shipments.map((s) => (
            <div key={s.id} className={"shipment-row" + (flashId === s.id ? " flash" : "")}>
              <div className="id">{s.id}</div>
              <div className="route">
                {s.route[0]}<span>→</span>{s.route[1]}
                <div style={{ color: "var(--ink-4)", fontSize: 10, marginTop: 2 }}>
                  {s.mode} · ETA {s.eta} · {s.note}
                </div>
              </div>
              <div className="eta">{s.mode}</div>
              <div className={"stat " + s.status}>
                {s.status === "ok" ? "On track" : s.status === "warn" ? "Watch" : "Action"}
              </div>
            </div>
          ))}
        </div>

        <div className="activity">
          <div className="activity-head">
            <span>Agent activity</span>
            <span style={{ color: "var(--ink-4)" }}>auto</span>
          </div>
          <div className="activity-list">
            {activity.map((it, i) => (
              <div
                key={it.t + "-" + i + "-" + tick}
                className={"activity-item" + (i >= 3 ? " ghost" : "")}
              >
                <span className="time">{it.t}</span>
                <span className="agent">{it.a}</span>{" "}
                <span className="ref">{it.ref}</span>
                <div style={{ marginTop: 4, color: "var(--ink-2)" }}>{it.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="console-footer">
        <span className="live"><span className="dot" style={{ background: "var(--accent)" }}></span> live · synced 2s ago</span>
        <span>v 0.18.4 · eu-central</span>
      </div>
    </div>
  );
}

window.ConsoleMock = ConsoleMock;
