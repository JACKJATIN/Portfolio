const blueprint = document.querySelector(".case-blueprint");
const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)");

const runningTraces = [];

function selectStage(stages, status, index) {
  for (const [position, stage] of stages.entries()) {
    stage.classList.toggle("stage-current", position === index);
    stage.classList.toggle("stage-complete", position < index);
  }
  const stage = stages[index];
  status.textContent = `${stage.querySelector("strong").textContent} · ${stage.querySelector("small").textContent}`;
}

for (const lane of blueprint.querySelectorAll(".case-lane")) {
  const stages = [...lane.querySelectorAll(".signal-flow li")];
  const controls = document.createElement("div");
  const button = document.createElement("button");
  const status = document.createElement("p");
  controls.className = "case-trace";
  button.type = "button";
  button.textContent = "Trace flow";
  status.setAttribute("role", "status");
  controls.append(button, status);
  lane.append(controls);

  let playback;
  function finishTrace() {
    clearTimeout(playback);
    playback = undefined;
    lane.classList.remove("is-tracing");
    button.textContent = "Replay flow";
  }

  runningTraces.push(finishTrace);
  button.addEventListener("click", () => {
    clearTimeout(playback);
    if (prefersReduced.matches) {
      selectStage(stages, status, stages.length - 1);
      finishTrace();
      return;
    }
    lane.classList.add("is-tracing");
    button.textContent = "Restart trace";
    function advance(index) {
      selectStage(stages, status, index);
      if (index < stages.length - 1) playback = setTimeout(() => advance(index + 1), 650);
      else finishTrace();
    }
    advance(0);
  });
}

prefersReduced.addEventListener("change", (event) => {
  if (event.matches) runningTraces.forEach((stop) => stop());
});
