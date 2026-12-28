
/*
 * Kirtimaan AI - Self Upgrade Foundation
 * Version: 1.0.0
 *
 * Safe foundation for future AI-powered upgrades.
 * Does not modify source files or publish changes.
 */

(function () {
  "use strict";

  if (window.KirtimaanSelfUpgrade) return;

  const CONFIG = {
    // Add your secure backend URL here when it is ready.
    endpoint: "",
    version: "1.0.0"
  };

  function createPanel() {
    if (document.getElementById("kai-upgrade-panel")) return;

    const panel = document.createElement("section");
    panel.id = "kai-upgrade-panel";

    panel.style.cssText = [
      "margin:18px 0",
      "padding:16px",
      "border:1px solid #4269ad",
      "border-radius:16px",
      "background:#111a30",
      "color:#f4f7ff",
      "font-family:system-ui,sans-serif"
    ].join(";");

    panel.innerHTML = `
      <h2 style="margin:0 0 8px;font-size:19px">
        ✦ Kirtimaan Self Upgrade
      </h2>

      <p style="color:#9eacc7;font-size:13px">
        Describe a feature, improvement or bug you want Kirtimaan AI to work on.
      </p>

      <textarea
        id="kai-upgrade-request"
        placeholder="Example: Add voice input to Kirtimaan AI..."
        style="width:100%;min-height:90px;padding:12px;
        box-sizing:border-box;border-radius:10px;
        background:#090e1d;color:white;border:1px solid #314365"
      ></textarea>

      <button id="kai-upgrade-submit"
        style="margin-top:10px;padding:11px 16px;
        border:0;border-radius:10px;background:#4f8cff;
        color:white;font-weight:bold">
        Submit upgrade request
      </button>

      <p id="kai-upgrade-status"
        role="status"
        style="font-size:13px;color:#9eacc7">
        Upgrade engine: waiting for secure AI backend.
      </p>
    `;

    const main = document.querySelector("main") ||
                 document.querySelector(".app");

    if (main) main.appendChild(panel);

    document.getElementById("kai-upgrade-submit")
      .addEventListener("click", submitRequest);
  }

  async function submitRequest() {
    const field = document.getElementById("kai-upgrade-request");
    const status = document.getElementById("kai-upgrade-status");
    const button = document.getElementById("kai-upgrade-submit");

    const request = field.value.trim();

    if (!request) {
      status.textContent = "Please describe the upgrade first.";
      return;
    }

    if (request.length > 5000) {
      status.textContent = "Please keep the request under 5,000 characters.";
      return;
    }

    if (!CONFIG.endpoint) {
      status.textContent =
        "Request captured. Secure AI backend is not connected yet. " +
        "No source files have been changed.";
      return;
    }

    button.disabled = true;
    status.textContent = "Sending upgrade request...";

    try {
      const response = await fetch(CONFIG.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          request,
          version: CONFIG.version
        })
      });

      if (!response.ok) {
        throw new Error("Backend request failed: " + response.status);
      }

      const result = await response.json();

      status.textContent = result.message ||
        "Request received by the upgrade backend.";

    } catch (error) {
      status.textContent =
        "Could not contact the upgrade backend. Please try again later.";
      console.error("Kirtimaan upgrade error:", error);
    } finally {
      button.disabled = false;
    }
  }

  window.KirtimaanSelfUpgrade = {
    version: CONFIG.version,
    open: createPanel
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createPanel);
  } else {
    createPanel();
  }

})();
