
    (function initGhibliWelcomeGate() {
      const gate = document.getElementById("ghibli-welcome-gate");
      const enterBtn = document.getElementById("enterCelebrationBtn");
      const petalContainer = document.getElementById("ghibliPetals");
      if (!gate || !enterBtn) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (petalContainer && !prefersReduced) {
        const count = window.innerWidth < 640 ? 12 : 22;
        for (let i = 0; i < count; i += 1) {
          const petal = document.createElement("span");
          petal.className = "ghibli-petal";
          petal.style.left = `${Math.random() * 100}%`;
          petal.style.setProperty("--dur", `${9 + Math.random() * 8}s`);
          petal.style.setProperty("--delay", `${-(Math.random() * 10)}s`);
          petalContainer.appendChild(petal);
        }
      }

      document.body.style.overflow = "hidden";

      enterBtn.addEventListener("click", () => {
        // Unlock/start existing music.js audio on user gesture
        if (typeof window.startMusic === "function") {
          window.startMusic();
        } else {
          const musicBtn = document.getElementById("music-btn");
          if (musicBtn && musicBtn.getAttribute("aria-pressed") !== "true") {
            musicBtn.click();
          }
        }

        gate.classList.add("is-leaving");
        document.body.style.overflow = "";

        const finishDelay = prefersReduced ? 220 : 950;
        window.setTimeout(() => {
          gate.classList.add("is-done");
          gate.remove();
          if (typeof window.goToPage === "function") {
            window.goToPage(1);
          }
        }, finishDelay);
      });
    })();
