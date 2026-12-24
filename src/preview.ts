export function initEmbed(panel: HTMLElement) {
  const button = panel.querySelector("button")!;
  const status = panel.querySelector<HTMLElement>("[role=status]")!;
  let timer: number;
  let frame: HTMLIFrameElement | null;
  function ready(event: MessageEvent) {
    if (
      !frame ||
      event.source !== frame.contentWindow ||
      event.data !== "preview:ready"
    )
      return;
    clearTimeout(timer);
    frame.hidden = false;
    status.textContent = "Live preview. The local preview stays above.";
  }
  window.addEventListener("message", ready);
  function close(message = "") {
    clearTimeout(timer);
    frame?.remove();
    frame = null;
    status.textContent = message;
    button.textContent = "Load live preview";
  }
  button.onclick = () => {
    if (frame) {
      close();
      return;
    }
    const preview = document.createElement("iframe");
    preview.title = "Public project preview";
    preview.setAttribute("sandbox", "allow-scripts");
    preview.referrerPolicy = "no-referrer";
    preview.src = panel.dataset.url!;
    frame = preview;
    status.textContent = "Connecting… The local preview stays above.";
    button.textContent = "Close live preview";
    // A blocked or failed frame can still emit load. Wait for the public route's ready message.
    preview.hidden = true;
    preview.onerror = () => {
      if (frame === preview)
        close("Preview unavailable. Use Live site or the local preview above.");
    };
    timer = window.setTimeout(
      () =>
        close("Preview timed out. Use Live site or the local preview above."),
      10000,
    );
    panel.append(preview);
  };
  document.addEventListener("keydown", (e) => {
    if (frame && e.key === "Escape") {
      close();
      button.focus();
    }
  });
  window.addEventListener("pagehide", () => close());
}
