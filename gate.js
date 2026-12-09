/* Casual access gate for the CFO prototype.
   Runs at the top of every page. If the visitor hasn't entered the code,
   it sends them to index.html (the code screen) before anything renders.
   NOTE: this is a client-side gate on a public repo — it keeps casual
   visitors out, it is NOT real security. The code lives in index.html. */
(function () {
  try {
    if (localStorage.getItem("cfo_unlocked") === "1") return;
  } catch (e) { /* storage blocked -> fall through to gate */ }
  var next = location.pathname.split("/").pop() + location.search + location.hash;
  location.replace("index.html?next=" + encodeURIComponent(next));
})();
