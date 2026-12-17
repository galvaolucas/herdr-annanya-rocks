// Annanya's pet rock balances on a cairn on top of the window, wobbling a little, next to a
// geode that sparkles. No card behind them: they are a frameless overlay window, so they can
// be dragged anywhere and stay where dropped. With ALWAYS they are there all the time.
// Without it they come only after IDLE_S seconds without a key, click or scroll (anywhere on
// the Mac, not only in Herdr) and leave at the next input.
// One copy floats in the layout, draws nothing and decides when they show. The other mods'
// "working" mark, rock-face.svg, lives here too.

import { View, div, image } from "gpui-kit";
import { exec, props, settings, window, checking, openOverlay, closeOverlay } from "herdr";

const ALWAYS = false;
const IDLE_S = 300; // seconds without input before the rocks come
const WATCH_MS = 20000, LEAVE_MS = 2000; // how often input is read: while away, while out
const W = 112, H = 96; // their box
// Seconds since the last keyboard, mouse or trackpad input, from macOS.
const IDLE_COMMAND = "ioreg -c IOHIDSystem | awk '/HIDIdleTime/ {print int($NF/1000000000); exit}'";
// Sparkles on the geode and around the cairn: [x, y, size, period in ms]. Different periods
// keep them from twinkling together.
const SPARKLES = [[92, 62, 10, 1700], [104, 76, 7, 2300], [12, 34, 8, 2900], [80, 22, 6, 2100]];

export default class Rock extends View {
  init(_props, cx) {
    this.role = props()?.role ?? "watch"; // "watch" (the floating copy), "probe" or "rocks"
    if (checking() || this.role === "probe") return;
    if (ALWAYS) { if (this.role === "watch") this.show(); return; }
    // Idle mode. The watcher reads the idle time every 20 s and brings the rocks out once it passes
    // IDLE_S. They read it themselves every 2 s while out, and leaves at the first input.
    let reading = false;
    const idleTime = async () => {
      try { return Number((await exec("sh", ["-c", IDLE_COMMAND], { timeout: 5000 })).stdout) || 0; } catch { return 0; } // not macOS: never idle
    };
    if (this.role === "rocks") {
      cx.timer.every(LEAVE_MS, (cx) => {
        if (reading) return;
        reading = true;
        cx.spawn(async () => {
          const idle = await idleTime();
          reading = false;
          if (idle < IDLE_S) closeOverlay(props().overlay);
        });
      });
      return;
    }
    this.out = false; // whether they were brought out for the current idle stretch
    cx.timer.every(WATCH_MS, (cx) => {
      if (reading || window()?.visible === false) return;
      reading = true;
      cx.spawn(async () => {
        const idle = await idleTime();
        reading = false;
        if (idle < IDLE_S) this.out = false;
        else if (!this.out) { this.out = true; this.show(); }
      });
    });
  }

  // A mod cannot ask how big the window is, so a see-through overlay the size of the window
  // measures it, then puts the rocks in the bottom right corner (or where they were last dropped).
  show() {
    openOverlay({ mod: "rock", kind: "window", frame: "none", width: 1, height: 1, props: { role: "probe" } });
  }

  render() {
    if (this.role === "watch") return div();
    if (this.role === "probe") {
      return div().size_full().on_size_change((size) => {
        if (this.measured) return;
        this.measured = true;
        const zoom = settings()?.zoom || 1;
        closeOverlay(props().overlay);
        openOverlay({ mod: "rock", kind: "window", frame: "none", key: "annanya", width: W, height: H, props: { role: "rocks" },
          at: { x: Math.round(size.width / zoom) - W - 14, y: Math.round(size.height / zoom) - H - 34 } });
      });
    }
    // The pet rock wobbles side to side, balancing on the cairn; the sparkles fade in and out.
    // Native loops, no timers.
    return div().relative().w(W).h(H)
      .child(image("mods/rock/cairn.svg").absolute().left(0).top(0).w(96).h(96))
      .child(image("mods/rock/geode.svg").absolute().left(82).top(64).w(30).h(30))
      .child(image("mods/rock/rock-face.svg").absolute().top(4).w(48).h(48)
        .loop("left", { from: 21, to: 27, period: 2600 }))
      .children(SPARKLES.map(([x, y, s, period]) => image("mods/rock/sparkle.svg").absolute()
        .left(x).top(y).w(s).h(s).loop("opacity", { from: 0, to: 1, period })));
  }
}
