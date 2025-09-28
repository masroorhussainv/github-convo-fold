// content.js — injects collapse/expand buttons into GitHub PR/issue comments.

const THREAD_SELECTOR = ".timeline-comment-group";
const HEADER_SELECTOR = ".timeline-comment-header";
const BUTTON_CLASS = "gh-collapse-btn";
const COLLAPSED_CLASS = "gh-collapsed";
const INDICATOR_CLASS = "gh-collapsed-indicator";

function createButton(isCollapsed = false) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = BUTTON_CLASS;
  btn.setAttribute("aria-expanded", (!isCollapsed).toString());
  btn.title = isCollapsed ? "Expand comment" : "Collapse comment";
  btn.textContent = isCollapsed ? "Expand" : "Collapse";
  return btn;
}

function addButtonToThread(thread) {
  if (!thread || thread.dataset.ghCollapser === "1") return;

  const header = thread.querySelector(HEADER_SELECTOR);
  if (!header) {
    thread.dataset.ghCollapser = "1";
    return;
  }

  // Avoid adding button twice
  if (header.querySelector(`.${BUTTON_CLASS}`)) {
    thread.dataset.ghCollapser = "1";
    return;
  }

  const btn = createButton(false);

  const toggle = () => {
    const collapsed = thread.classList.toggle(COLLAPSED_CLASS);
    btn.setAttribute("aria-expanded", (!collapsed).toString());
    btn.textContent = collapsed ? "Expand" : "Collapse";
    btn.title = collapsed ? "Expand comment" : "Collapse comment";

    let ind = header.querySelector(`.${INDICATOR_CLASS}`);
    if (collapsed) {
      if (!ind) {
        ind = document.createElement("span");
        ind.className = INDICATOR_CLASS;
        ind.textContent = " (collapsed)";
        header.appendChild(ind);
      }
    } else {
      if (ind) ind.remove();
    }
  };

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggle();
  });

  const actionArea =
    header.querySelector(".timeline-comment-actions") ||
    header.querySelector(".d-none.d-sm-flex") ||
    null;

  if (actionArea) {
    actionArea.appendChild(btn);
  } else {
    header.appendChild(btn);
  }

  thread.dataset.ghCollapser = "1";
}

function scanAndAttach() {
  document.querySelectorAll(THREAD_SELECTOR).forEach(addButtonToThread);
}

const observer = new MutationObserver(() => {
  scanAndAttach();
});

observer.observe(document.body, { childList: true, subtree: true, attributes: true });

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", scanAndAttach, { once: true });
} else {
  scanAndAttach();
}

window.addEventListener("unload", () => observer.disconnect());

