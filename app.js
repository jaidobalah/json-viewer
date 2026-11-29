const input = document.getElementById("raw");
input?.addEventListener("input", () => {
  try { console.log(JSON.parse(input.value)); }
  catch (e) { /* ignore while typing */ }
});
