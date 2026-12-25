const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from, to, progress) => from + (to - from) * progress;

const palette = {
  app: { line: "#94fff2", fill: "#13385d", chip: "#ffc18e" },
  data: { line: "#86b8ff", fill: "#172f68" },
  security: { line: "#d7abff", fill: "#302957" },
};

function createBlueprint(canvas) {
  const context = canvas?.getContext("2d");
  if (!context) return null;

  let width = 0;
  let height = 0;
  let ratio = 1;

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }

  function draw({ angle, separation, focus, signal, zoom = 1 }) {
    if (!width || !height) return;
    const scale = Math.min(width / 440, height / 416) * zoom;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.lineJoin = "round";
    context.lineCap = "round";

    function project([x, y, z]) {
      return [
        width / 2 + (x * cos - z * sin) * scale,
        height / 2 + ((x * sin + z * cos) * 0.46 - y) * scale,
      ];
    }

    function path(points, { color, fill, opacity = 1, weight = 1, dashed = false }) {
      context.globalAlpha = opacity;
      context.lineWidth = weight;
      context.setLineDash(dashed ? [4, 5] : []);
      context.beginPath();
      points.forEach((point, index) => {
        const [x, y] = project(point);
        if (index === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      });
      if (fill) {
        context.closePath();
        context.fillStyle = fill;
        context.fill();
      }
      if (color) {
        context.strokeStyle = color;
        context.stroke();
      }
    }

    function point(position, color, radius, opacity = 1) {
      const [x, y] = project(position);
      context.globalAlpha = opacity;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fillStyle = color;
      context.fill();
    }

    function rect(x, z, w, depth, y, options) {
      path([[x, y, z], [x + w, y, z], [x + w, y, z + depth], [x, y, z + depth]], options);
    }

    function slab(x, z, w, depth, y, thickness, colors, opacity) {
      const bottom = y - thickness;
      path([[x, y, z + depth], [x + w, y, z + depth], [x + w, bottom, z + depth], [x, bottom, z + depth]], {
        color: colors.line, fill: "#102143", opacity,
      });
      path([[x + w, y, z], [x + w, y, z + depth], [x + w, bottom, z + depth], [x + w, bottom, z]], {
        color: colors.line, fill: "#0b1a36", opacity,
      });
      rect(x, z, w, depth, y, { color: colors.line, fill: colors.fill, opacity });
    }

    function trace(points, color, opacity, highlighted = false) {
      path(points, { color, opacity, weight: highlighted ? 1.6 : 0.85 });
      if (!highlighted) return;
      const segments = points.length - 1;
      const position = Math.min(signal * segments, segments - 0.0001);
      const index = Math.floor(position);
      const dot = points[index].map((value, axis) => mix(value, points[index + 1][axis], position - index));
      point(dot, color, 5.5, opacity * 0.18);
      point(dot, "#f2ffff", 2.2, opacity);
    }

    function drawBoard(index, y) {
      const colors = [palette.security, palette.data, palette.app][index];
      const strength = clamp(1 - Math.abs(index - focus));
      const opacity = mix(0.6, 1, strength);
      const size = 107;

      slab(-size, -size, size * 2, size * 2, y, 9, colors, opacity);
      rect(-size + 8, -size + 8, (size - 8) * 2, (size - 8) * 2, y + 0.2, {
        color: colors.line, fill: colors.fill, opacity: opacity * 0.55,
      });

      for (const x of [-size + 13, size - 13]) {
        for (const z of [-size + 13, size - 13]) point([x, y + 1, z], colors.line, 2, opacity);
      }

      for (let lane = 0; lane < 6; lane += 1) {
        const edge = -size + 19 + lane * ((size * 2 - 38) / 5);
        const heightAboveBoard = y + 1;
        const route = [
          [edge, heightAboveBoard, -size + 9],
          [edge, heightAboveBoard, -size * 0.65],
          [edge * 0.56, heightAboveBoard, -size * 0.4],
          [edge * 0.56, heightAboveBoard, size * 0.28],
          [edge, heightAboveBoard, size * 0.58],
          [edge, heightAboveBoard, size - 9],
        ];
        trace(route, colors.line, opacity * (lane === 2 ? 0.78 : 0.32), lane === 2 && strength > 0.5);
        point(route[0], colors.line, 1.5, opacity);
        point(route.at(-1), colors.line, 1.5, opacity);
      }

      const chip = colors.chip ? { ...colors, line: colors.chip } : colors;
      slab(-size * 0.43, -size * 0.36, size * 0.86, size * 0.72, y + 8, 8, chip, opacity);
      rect(-size * 0.36, -size * 0.28, size * 0.72, size * 0.56, y + 8.3, {
        color: colors.line, fill: colors.fill, opacity: opacity * 0.8,
      });
      for (let component = 0; component < 4; component += 1) {
        const z = -size * 0.42 + component * size * 0.27;
        for (const side of [-1, 1]) {
          slab(side * size * 0.7 - 6, z, 12, 8, component % 2 ? y + 7 : y + 4, component % 2 ? 7 : 4, chip, opacity * 0.85);
        }
      }

      const [x, labelY] = project([0, y + 9, 0]);
      context.globalAlpha = opacity;
      context.fillStyle = colors.line;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = `600 ${Math.max(8, 12 * scale)}px ui-monospace, monospace`;
      context.fillText(["ACCESS", "PIPELINES", "PRODUCT"][index], x, labelY);
    }

    const base = -135;
    for (let coordinate = -154; coordinate <= 154; coordinate += 22) {
      path([[coordinate, base, -154], [coordinate, base, 154]], { color: "#669dfb", opacity: 0.24 });
      path([[-154, base, coordinate], [154, base, coordinate]], { color: "#669dfb", opacity: 0.24 });
    }

    const levels = [-separation, 0, separation];
    for (const x of [-107, 107]) {
      for (const z of [-107, 107]) {
        path([[x, base, z], [x, separation, z]], { color: "#8eb3fd", opacity: 0.59, dashed: true });
        point([x, base, z], "#8eb3fd", 2, 0.75);
      }
    }
    levels.forEach((level, index) => drawBoard(index, level));
    context.globalAlpha = 1;
    context.setLineDash([]);
  }

  return { canvas, resize, draw };
}

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const isMotionReduced = () => motion.matches;
const hero = createBlueprint(document.querySelector("#hero-canvas"));

if (hero) {
  const toggle = document.querySelector("#drawing-toggle");
  let playing = !motion.matches;
  let visible = true;
  let elapsed = playing ? 0 : 1500;
  let previous = null;
  let frame = 0;

  function render() {
    const opening = 1 - (1 - clamp(elapsed / 1500)) ** 3;
    hero.draw({
      angle: 0.52 + opening * 0.25 + 0.09 * Math.sin(elapsed / 4300),
      separation: 24 + opening * 51,
      focus: 2 - Math.floor(elapsed / 3000) % 3,
      signal: (elapsed % 3000) / 3000,
      zoom: 1.06,
    });
  }

  function advance(now) {
    if (previous !== null) elapsed += now - previous;
    previous = now;
    render();
    frame = requestAnimationFrame(advance);
  }

  function sync() {
    cancelAnimationFrame(frame);
    previous = null;
    toggle.hidden = false;
    toggle.textContent = playing ? "Pause motion" : "Play motion";
    if (visible && playing && !document.hidden) frame = requestAnimationFrame(advance);
  }

  function resize() {
    hero.resize();
    render();
  }

  toggle.addEventListener("click", () => {
    playing = !playing;
    sync();
  });
  motion.addEventListener("change", () => {
    playing = !motion.matches;
    if (!playing) elapsed = 1500;
    render();
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(hero.canvas);
  }
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(hero.canvas);
  else window.addEventListener("resize", resize);
  resize();
  sync();
}

const exportButton = document.querySelector("#play-export");
const exportStatus = document.querySelector("#export-status");
const exportSteps = [...document.querySelectorAll("#export-demo li")];
const exportMessages = [
  "Accepted the sample export request.",
  "Processed the export and generated the sample deck.",
  "Delivered the sample deck to SharePoint.",
];
let exportTimers = [];

function showExportStep(index) {
  exportSteps.forEach((step, stepIndex) => {
    step.classList.toggle("is-playing", stepIndex === index);
    if (stepIndex === index) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
  exportStatus.textContent = exportMessages[index];
}

exportButton.hidden = false;
exportButton.addEventListener("click", () => {
  exportTimers.forEach((timer) => clearTimeout(timer));
  exportTimers = [];
  if (isMotionReduced()) {
    showExportStep(exportSteps.length - 1);
    return;
  }
  showExportStep(0);
  exportTimers = exportSteps.slice(1).map((_, index) => (
    setTimeout(() => showExportStep(index + 1), (index + 1) * 750)
  ));
});

motion.addEventListener("change", () => {
  if (!isMotionReduced() || !exportTimers.length) return;
  exportTimers.forEach((timer) => clearTimeout(timer));
  exportTimers = [];
  showExportStep(exportSteps.length - 1);
});
