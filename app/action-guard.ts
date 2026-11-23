// Prevents one control from firing repeatedly during an accidental rapid click burst.
export class RapidActionGuard {
  private readonly lastActivation = new WeakMap<object, number>();
  private readonly windowMilliseconds: number;

  constructor(windowMilliseconds = 500) {
    this.windowMilliseconds = windowMilliseconds;
  }

  // Allows a first activation, rejects an immediate repeat, and keeps other controls independent.
  allow(target: object, now = Date.now()) {
    const previous = this.lastActivation.get(target);
    if (previous !== undefined && now - previous < this.windowMilliseconds) return false;
    this.lastActivation.set(target, now);
    return true;
  }
}

// Installs one capture-phase guard for portfolio buttons without slowing game steering controls.
export function installButtonGuard(root: Document) {
  const guard = new RapidActionGuard();
  root.addEventListener("click", (event) => {
    const source = event.target;
    const button = source instanceof Element ? source.closest("button") : null;
    if (!button || button.dataset.allowRapidClicks === "true" || guard.allow(button)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { capture: true });
}
