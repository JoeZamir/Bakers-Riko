/* Cake detail modal. Each .shot button carries its details in data- attributes:
   data-tag, data-title, data-flavour, data-serves, data-desc, data-made, data-large (big image).
   The photo grows out of the tile you tapped and shrinks back into it on close (a flying copy of the image, so the layout never jumps).
   Closes with the X, the Escape key, or a tap outside the card. Reduced motion: it simply appears. */
(function () {
  const dialog = document.getElementById("cake-modal");
  if (!dialog) return;

  const panel = dialog.querySelector(".cake-modal-panel");
  const body = dialog.querySelector(".cake-modal-body");
  const img = dialog.querySelector("[data-m-img]");
  const tag = dialog.querySelector("[data-m-tag]");
  const title = dialog.querySelector("[data-m-title]");
  const meta = dialog.querySelector("[data-m-meta]");
  const desc = dialog.querySelector("[data-m-desc]");
  const made = dialog.querySelector("[data-m-made]");
  const order = dialog.querySelector("[data-m-order]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const OPEN_EASE = "cubic-bezier(0.16, 1, 0.3, 1)"; // decelerate on arrival
  const CLOSE_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

  let state = "closed"; // closed | opening | open | closing
  let origin = null;
  let ghost = null;
  let running = [];
  let currentTitle = "";

  // Cache preloaded large images so each URL is only fetched once
  const preloaded = new Set();
  function preloadLarge(shot) {
    const src = shot?.dataset.large;
    if (!src || preloaded.has(src)) return;
    preloaded.add(src);
    const loader = new Image();
    loader.src = src;
  }

  function fill(shot, thumbSrc) {
    const d = shot.dataset;
    currentTitle = d.title;
    // Show cached thumbnail immediately so there is zero blank flash or 0-width box
    img.src = thumbSrc || d.large;
    img.alt = shot.querySelector("img").alt;
    tag.textContent = d.tag;
    title.textContent = d.title;
    desc.textContent = d.desc;
    made.textContent = d.made || "";
    made.hidden = !d.made;
    meta.replaceChildren(
      ...[
        ["Flavour", d.flavour],
        ["Serves", d.serves],
      ]
        .filter(([, value]) => value)
        .map(([label, value]) => {
          const li = document.createElement("li");
          const k = document.createElement("span");
          k.textContent = label;
          li.append(k, value);
          return li;
        }),
    );
    meta.hidden = !meta.children.length;

    // Decode high-res image in the background without blocking animation
    if (d.large && d.large !== thumbSrc) {
      const loader = new Image();
      loader.src = d.large;
      loader
        .decode()
        .then(() => {
          if (origin === shot && state !== "closed") {
            img.src = d.large;
          }
        })
        .catch(() => {});
    }
  }

  /* Pure: the transform that maps rect `to` onto rect `from` (both share the photo's aspect ratio) */
  const between = (from, to) =>
    `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;

  const makeGhost = (src, rect) => {
    const el = document.createElement("img");
    el.className = "cake-flight";
    el.src = src;
    el.alt = "";
    el.setAttribute("aria-hidden", "true");
    Object.assign(el.style, {
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    });
    dialog.append(el);
    return el;
  };

  const track = (animation) => {
    running.push(animation);
    return animation;
  };

  const cancelRunning = () => {
    running.forEach((a) => a.cancel());
    running = [];
  };

  const tileImage = () => origin && origin.querySelector("img");

  const cleanupFlight = () => {
    if (ghost) {
      ghost.remove();
      ghost = null;
    }
    const t = tileImage();
    if (t) t.style.visibility = "";
    dialog.classList.remove("is-opening");
  };

  async function open(shot) {
    if (state !== "closed") return;
    state = "opening";
    origin = shot;

    const thumb = tileImage();

    // 1. If a lazy thumbnail hasn't finished loading yet, wait for it so the ghost isn't blank
    if (thumb && !thumb.complete) {
      try {
        await thumb.decode();
      } catch {
        /* proceed with fallback */
      }
      if (state !== "opening") return;
    }

    const thumbSrc = thumb ? thumb.currentSrc || thumb.src : "";

    // 2. Lock page scroll FIRST so desktop scrollbar removal shifts the grid before we measure
    document.body.classList.add("is-locked");
    const from = thumb ? thumb.getBoundingClientRect() : null;

    // 3. Populate content and open modal
    fill(shot, thumbSrc);
    dialog.classList.add("is-opening");
    dialog.showModal();
    panel.scrollTop = 0;
    if (body) body.scrollTop = 0;

    const to = img.getBoundingClientRect();

    // Fallback if reduced motion or either image has no layout dimensions
    if (reduced.matches || !from || !from.width || !to.width) {
      cleanupFlight();
      dialog.classList.add("is-shown");
      state = "open";
      return;
    }

    // 4. Launch flight immediately on next frame
    ghost = makeGhost(thumbSrc, to);
    thumb.style.visibility = "hidden";

    requestAnimationFrame(() => dialog.classList.add("is-shown"));

    const flight = track(
      ghost.animate([{ transform: between(from, to) }, { transform: "none" }], {
        duration: 340,
        easing: OPEN_EASE,
        fill: "both",
      }),
    );
    track(
      panel.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 220,
        delay: 25,
        easing: "ease-out",
        fill: "backwards",
      }),
    );

    try {
      await flight.finished;
    } catch {
      return;
    }
    if (state !== "opening") return;
    cleanupFlight();
    dialog.classList.add("is-shown");
    running = [];
    state = "open";
  }

  async function close(afterClose) {
    if (state === "closed" || state === "closing") return;
    cancelRunning();
    state = "closing";

    const t = tileImage();
    const done = () => {
      cleanupFlight();
      cancelRunning();
      dialog.classList.remove("is-shown");
      dialog.close();
      state = "closed";
      if (afterClose) afterClose();
    };

    if (reduced.matches || !t) return done();

    // Measure BEFORE removing .is-shown or altering visibility
    const from = img.getBoundingClientRect();
    const to = t.getBoundingClientRect();

    // Guard against 0-width elements (prevents scale(Infinity))
    if (!from.width || !to.width) return done();

    cleanupFlight();
    ghost = makeGhost(img.currentSrc || img.src, from);
    t.style.visibility = "hidden";
    dialog.classList.remove("is-shown");
    dialog.classList.add("is-opening");

    const flight = track(
      ghost.animate([{ transform: "none" }, { transform: between(to, from) }], {
        duration: 280,
        easing: CLOSE_EASE,
        fill: "both",
      }),
    );
    track(
      panel.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 180,
        easing: "ease-in",
        fill: "both",
      }),
    );

    try {
      await flight.finished;
    } catch {
      /* cancelled */
    }
    done();
  }

  // Start fetching data-large on hover or initial touch before click fires
  document.addEventListener(
    "pointerover",
    (e) => {
      const shot = e.target.closest(".shot[data-title]");
      if (shot) preloadLarge(shot);
    },
    { passive: true },
  );
  document.addEventListener(
    "pointerdown",
    (e) => {
      const shot = e.target.closest(".shot[data-title]");
      if (shot) preloadLarge(shot);
    },
    { passive: true },
  );

  document.addEventListener("click", (e) => {
    const shot = e.target.closest(".shot[data-title]");
    if (shot) open(shot);
  });

  dialog.addEventListener("click", (e) => {
    const r = panel.getBoundingClientRect();
    const outside =
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom;
    if (outside || e.target.closest("[data-modal-close]")) close();
  });

  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("is-locked");
    if (state !== "closed") {
      cancelRunning();
      cleanupFlight();
      dialog.classList.remove("is-shown");
      state = "closed";
    }
  });

  order.addEventListener("click", () =>
    close(() =>
      window.dispatchEvent(
        new CustomEvent("wa:open", { detail: { design: currentTitle } }),
      ),
    ),
  );
})();
