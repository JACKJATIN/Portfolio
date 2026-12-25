(() => {
  const routes = document.querySelector(".route-buttons");
  const routeButtons = [...routes.querySelectorAll("button")];
  const routePanels = [...document.querySelectorAll(".route-panel")];

  function selectRoute(route) {
    for (const button of routeButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.route === route));
    }
    for (const panel of routePanels) {
      const selected = panel.dataset.panel === route;
      panel.hidden = !selected;
      panel.classList.toggle("is-selected", selected);
    }
  }

  selectRoute("platform");
  routes.hidden = false;
  for (const button of routeButtons) {
    button.addEventListener("click", () => {
      stopFlow();
      selectRoute(button.dataset.route);
    });
  }
  const flowButton = document.querySelector(".route-play");
  let flowAnimation;
  flowButton.hidden = isMotionReduced();

  function stopFlow() {
    clearTimeout(flowAnimation);
    for (const panel of routePanels) panel.classList.remove("is-flowing");
  }

  flowButton.addEventListener("click", () => {
    stopFlow();
    const panel = routePanels.find((candidate) => !candidate.hidden);
    // Reapply the class on the next frame so a repeat click restarts the trace.
    requestAnimationFrame(() => {
      if (panel.hidden || isMotionReduced()) return;
      panel.classList.add("is-flowing");
      flowAnimation = setTimeout(stopFlow, 1850);
    });
  });
  motion.addEventListener("change", () => {
    flowButton.hidden = isMotionReduced();
    if (isMotionReduced()) stopFlow();
  });

  const proposalPlay = document.querySelector(".proposal-play");
  const proposalStatus = document.querySelector(".proposal-status");
  const proposalSteps = [...document.querySelectorAll("[data-review-index]")];
  const reviewMessages = [
    "The signed-in vendor has permission to submit this proposal.",
    "The sample file clears the document scan.",
    "The checked file is now available to an authorized reviewer.",
  ];
  let proposalTimer;

  function showReviewStep(active) {
    proposalSteps.forEach((step, index) => {
      step.classList.toggle("is-complete", index < active);
      if (index === active) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    proposalStatus.textContent = reviewMessages[active];
  }

  function stopReview() {
    clearTimeout(proposalTimer);
    proposalTimer = undefined;
    proposalPlay.firstChild.nodeValue = "Replay sample review ";
  }

  function advanceReview(index) {
    showReviewStep(index);
    if (index < proposalSteps.length - 1) {
      proposalTimer = setTimeout(() => advanceReview(index + 1), 850);
    } else {
      stopReview();
    }
  }

  for (const [index, step] of proposalSteps.entries()) {
    step.disabled = false;
    step.addEventListener("click", () => {
      stopReview();
      showReviewStep(index);
    });
  }
  proposalPlay.hidden = false;
  proposalPlay.addEventListener("click", () => {
    clearTimeout(proposalTimer);
    if (isMotionReduced()) {
      showReviewStep(proposalSteps.length - 1);
      stopReview();
    } else {
      proposalPlay.firstChild.nodeValue = "Restart sample review ";
      advanceReview(0);
    }
  });

  motion.addEventListener("change", () => {
    if (isMotionReduced() && proposalTimer !== undefined) {
      showReviewStep(proposalSteps.length - 1);
      stopReview();
    }
  });
})();
