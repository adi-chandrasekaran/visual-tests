/* BC-DEMO-01 v1. Fixed invented records; no patient data, predictions or uncertainty. */
(function () {
  "use strict";
  const clones = [
    { id: "BC-00", name: "Founder", parent: null, birth: 0, color: "#64748B" },
    {
      id: "BC-01",
      name: "Descendant A",
      parent: "BC-00",
      birth: 1,
      color: "#168A78",
    },
    {
      id: "BC-02",
      name: "Descendant B",
      parent: "BC-00",
      birth: 1,
      color: "#9467BD",
    },
    {
      id: "BC-03",
      name: "Descendant A1",
      parent: "BC-01",
      birth: 2,
      color: "#D58A35",
    },
  ];
  const observations = ["T0", "T1", "T2", "T3"];
  const histories = {
    baseline: [
      [100, 0, 0, 0],
      [95, 35, 20, 0],
      [80, 70, 50, 25],
      [55, 120, 85, 90],
    ],
    alternate: [
      [100, 0, 0, 0],
      [105, 25, 20, 0],
      [100, 50, 65, 10],
      [95, 80, 130, 45],
    ],
  };
  // Five independently authored endpoint record sets. Sliders blend displayed values
  // between these records; the interpolation is interface geometry, not biology.
  const scenarios = [
    {
      id: "reference",
      name: "Reference",
      counts: histories.baseline,
      traits: [
        [45, 30, 40],
        [55, 35, 50],
        [50, 42, 45],
        [62, 38, 55],
      ],
    },
    {
      id: "oxygen",
      name: "Oxygen illustration",
      counts: [
        [100, 0, 0, 0],
        [85, 45, 20, 0],
        [65, 95, 45, 20],
        [40, 160, 80, 70],
      ],
      traits: [
        [52, 25, 46],
        [68, 28, 62],
        [55, 38, 49],
        [66, 34, 59],
      ],
    },
    {
      id: "nutrients",
      name: "Nutrient illustration",
      counts: [
        [100, 0, 0, 0],
        [100, 30, 20, 0],
        [100, 65, 40, 20],
        [85, 110, 70, 85],
      ],
      traits: [
        [58, 30, 54],
        [61, 32, 59],
        [53, 40, 50],
        [69, 35, 65],
      ],
    },
    {
      id: "exposure",
      name: "Exposure illustration",
      counts: [
        [100, 0, 0, 0],
        [80, 25, 45, 0],
        [55, 45, 100, 25],
        [30, 65, 150, 105],
      ],
      traits: [
        [35, 61, 31],
        [44, 52, 40],
        [59, 48, 48],
        [52, 65, 46],
      ],
    },
    {
      id: "acidity",
      name: "Acidity illustration",
      counts: [
        [100, 0, 0, 0],
        [90, 20, 40, 0],
        [60, 50, 90, 25],
        [35, 90, 125, 100],
      ],
      traits: [
        [39, 54, 34],
        [45, 48, 42],
        [58, 43, 52],
        [56, 57, 49],
      ],
    },
  ];
  const variants = [
    {
      id: "DEMO-V0",
      clone: "BC-00",
      observation: 0,
      chr: "chr1",
      position: 24000,
      ref: "A",
      alt: "G",
      protein: "SYN-P1",
      residue: 12,
      amino: "H",
    },
    {
      id: "DEMO-V1",
      clone: "BC-01",
      observation: 1,
      chr: "chr1",
      position: 24078,
      ref: "C",
      alt: "T",
      protein: "SYN-P1",
      residue: 38,
      amino: "V",
    },
    {
      id: "DEMO-V2",
      clone: "BC-02",
      observation: 1,
      chr: "chr1",
      position: 24186,
      ref: "G",
      alt: "A",
      protein: "SYN-P1",
      residue: 74,
      amino: "K",
    },
    {
      id: "DEMO-V3",
      clone: "BC-03",
      observation: 2,
      chr: "chr1",
      position: 24300,
      ref: "T",
      alt: "C",
      protein: "SYN-P1",
      residue: 112,
      amino: "S",
    },
  ];
  const cellValues = [
    [
      [1.0, 12, 30],
      [1.02, 12, 31],
      [1.04, 13, 32],
      [1.03, 13, 33],
    ],
    [null, [1.12, 14, 34], [1.16, 15, 36], [1.18, 16, 38]],
    [null, [0.95, 11, 38], [0.97, 12, 40], [0.99, 12, 42]],
    [null, null, [1.25, 17, 42], [1.28, 18, 46]],
  ];
  function clone(id) {
    return clones.find((c) => c.id === id);
  }
  function path(id) {
    const result = [];
    let c = clone(id);
    while (c) {
      result.unshift(c);
      c = clone(c.parent);
    }
    return result;
  }
  function descendants(id) {
    return clones.filter((c) => path(c.id).some((p) => p.id === id));
  }
  function available(id, t) {
    return !!clone(id) && t >= clone(id).birth;
  }
  function inherited(id, t) {
    return available(id, t)
      ? variants.filter(
          (v) => v.observation <= t && path(id).some((c) => c.id === v.clone),
        )
      : [];
  }
  function cell(id, t) {
    if (!available(id, t)) return null;
    const [nucleus, mitochondria, vesicles] =
      cellValues[clones.indexOf(clone(id))][t];
    return {
      id: "CELL-" + id + "-T" + t,
      nucleus,
      mitochondria,
      vesicles,
      source: "Invented cellular illustration",
    };
  }
  function molecular(id, t) {
    if (!available(id, t)) return null;
    const letters = "KRYESLNGVTFAID";
    const seq = Array.from(
      { length: 145 },
      (_, i) => letters[(i * 5) % letters.length],
    );
    inherited(id, t).forEach((v) => (seq[v.residue - 1] = v.amino));
    return {
      id: "MOL-" + id + "-T" + t,
      protein: "SYN-P1",
      sequence: seq.join(""),
      variants: inherited(id, t),
      source: "Invented sequence and schematic fold",
    };
  }
  // Tissue coordinates are fixed illustrations indexed by observation and clone.
  // They are independent records, not positions inferred from the organelle models.
  const tissue = clones.flatMap((c, k) =>
    observations.flatMap((_, t) =>
      available(c.id, t)
        ? Array.from({ length: 12 }, (_, i) => ({
            id: "SITE-" + c.id + "-" + t + "-" + i,
            clone: c.id,
            observation: t,
            x: 12 + (k % 2) * 42 + (i % 4) * 8 + (t % 2) * 2,
            y: 12 + Math.floor(k / 2) * 42 + Math.floor(i / 4) * 10,
            z: (i % 3) * 0.4,
          }))
        : [],
    ),
  );
  let state = { clone: "BC-00", observation: 3, compare: null },
    listeners = new Set();
  function clean(s) {
    return {
      clone: clone(s.clone) ? s.clone : "BC-00",
      observation: Number.isInteger(s.observation)
        ? Math.max(0, Math.min(3, s.observation))
        : 3,
      compare: clone(s.compare) ? s.compare : null,
    };
  }
  const query = new URLSearchParams(location.search);
  if (query.has("clone") || query.has("observation"))
    state = clean({
      clone: query.get("clone") || state.clone,
      observation: query.has("observation")
        ? Number(query.get("observation"))
        : state.observation,
      compare: query.get("compare"),
    });
  function set(patch, remote = false) {
    const next = clean({ ...state, ...patch });
    if (JSON.stringify(next) === JSON.stringify(state)) return;
    state = next;
    listeners.forEach((fn) => fn({ ...state }));
    if (!remote && parent !== window)
      parent.postMessage(
        { type: "BC2_SELECTION", dataset: "BC-DEMO-01", state },
        "*",
      );
  }
  function subscribe(fn) {
    listeners.add(fn);
    fn({ ...state });
    return () => listeners.delete(fn);
  }
  window.addEventListener("message", (event) => {
    if (event.source !== parent || parent === window) return;
    const m = event.data;
    if (m?.type === "BC2_CONTEXT" && m.dataset === "BC-DEMO-01")
      set(m.state, true);
  });
  function download(name, value, type = "application/json") {
    const a = document.createElement("a"),
      url = URL.createObjectURL(
        new Blob(
          [typeof value === "string" ? value : JSON.stringify(value, null, 2)],
          { type },
        ),
      );
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const escape = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  function bind() {
    const host = document.getElementById("context");
    if (!host) return;
    host.innerHTML =
      '<div class="context"><label>Clone <select id="bc-clone">' +
      clones
        .map(
          (c) =>
            '<option value="' +
            c.id +
            '">' +
            c.id +
            " · " +
            c.name +
            "</option>",
        )
        .join("") +
      '</select></label><label>Observation <input id="bc-time" type="range" min="0" max="3" step="1" value="3"><output id="bc-time-label">T3</output></label><button id="bc-play">Play observations</button><button id="bc-parent">Go to parent</button><label>Compare with <select id="bc-compare"><option value="">None</option>' +
      clones
        .map((c) => '<option value="' + c.id + '">' + c.id + "</option>")
        .join("") +
      '</select></label></div><div id="bc-context-note" class="context-note" role="status"></div>';
    document.getElementById("bc-clone").onchange = (e) =>
      set({ clone: e.target.value });
    document.getElementById("bc-time").oninput = (e) => {
      stop();
      set({ observation: +e.target.value });
    };
    document.getElementById("bc-compare").onchange = (e) =>
      set({ compare: e.target.value || null });
    document.getElementById("bc-parent").onclick = () =>
      set({ clone: clone(state.clone).parent || state.clone });
    let timer = null;
    function stop() {
      clearInterval(timer);
      timer = null;
      document.getElementById("bc-play").textContent = "Play observations";
    }
    document.getElementById("bc-play").onclick = () => {
      if (timer) {
        stop();
        return;
      }
      if (state.observation === 3) set({ observation: 0 });
      document.getElementById("bc-play").textContent = "Pause";
      timer = setInterval(() => {
        set({ observation: Math.min(3, state.observation + 1) });
        if (state.observation === 3) stop();
      }, 1100);
    };
    window.addEventListener("pagehide", stop);
    window.addEventListener("message", (e) => {
      if (
        parent !== window &&
        e.source === parent &&
        e.data?.type === "BC2_ACTIVE" &&
        e.data.dataset === "BC-DEMO-01" &&
        !e.data.active
      )
        stop();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
    });
    subscribe((s) => {
      document.getElementById("bc-clone").value = s.clone;
      document.getElementById("bc-time").value = s.observation;
      document.getElementById("bc-time-label").textContent =
        "T" + s.observation;
      document.getElementById("bc-compare").value = s.compare || "";
      document.getElementById("bc-parent").disabled = !clone(s.clone).parent;
      const missing = !available(s.clone, s.observation),
        cmp = s.compare && !available(s.compare, s.observation);
      document.getElementById("bc-context-note").textContent =
        "BC-DEMO-01 · " +
        path(s.clone)
          .map((c) => c.id)
          .join(" → ") +
        " · T" +
        s.observation +
        (missing
          ? " · No record for selected clone; first appears at T" +
            clone(s.clone).birth
          : " · Fixed illustrative record") +
        (cmp ? " · Comparison clone has no record at this observation" : "");
    });
    if (parent !== window)
      parent.postMessage({ type: "BC2_READY", dataset: "BC-DEMO-01" }, "*");
  }
  window.BC = {
    dataset: "BC-DEMO-01",
    version: 1,
    clones,
    observations,
    histories,
    scenarios,
    variants,
    tissue,
    clone,
    path,
    descendants,
    available,
    inherited,
    cell,
    molecular,
    set,
    subscribe,
    bind,
    download,
    escape,
    get state() {
      return { ...state };
    },
  };
  window.addEventListener("error", (e) => {
    const el = document.getElementById("status");
    if (el) el.textContent = "Error · " + e.message;
  });
  window.addEventListener("unhandledrejection", (e) => {
    const el = document.getElementById("status");
    if (el) el.textContent = "Error · " + e.reason;
  });
})();
