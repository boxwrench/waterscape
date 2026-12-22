// ?review=1 shows a scene's review tools: comparison menus, runtime figures and measuring. The page
// ships them hidden (data-review), so visitors see only the scene controls in the same panel.
if (new URLSearchParams(location.search).get("review") === "1") {
  for (const el of document.querySelectorAll("[data-review]")) el.hidden = false;
  document.querySelector("#review > summary").textContent = "Review tools & runtime cost";
}
