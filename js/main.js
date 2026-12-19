// Open linked disclosures before the browser scrolls to them.
function revealSection() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
window.addEventListener('hashchange', revealSection);
revealSection();
