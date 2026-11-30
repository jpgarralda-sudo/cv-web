(function () {
  "use strict";
  var canvas = document.getElementById("scene");
  if (!window.THREE) { canvas.remove(); return; }
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); }
  catch (err) { canvas.remove(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 9;
  var group = new THREE.Group();
  scene.add(group);

  // Deterministic pseudo-random numbers so the network looks the same on every load
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  // Core: nested wireframe polyhedra
  var coreMat = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.5 });
  var core = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 1), coreMat);
  var innerMat = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.7 });
  var inner = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 0), innerMat);
  group.add(core, inner);

  // Orbital rings
  var ringMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.55 });
  var rings = [];
  [3.4, 4.2, 5.0].forEach(function (radius, i) {
    var ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.012, 8, 180), ringMat);
    ring.rotation.x = Math.PI / 2 + i * 0.5;
    ring.rotation.y = i * 0.7;
    rings.push(ring);
    group.add(ring);
  });

  // Network of nodes, each linked to its two nearest neighbours
  var pts = [];
  for (var i = 0; i < 64; i++) {
    var r = 4 + rnd() * 2.5, th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1);
    pts.push(new THREE.Vector3(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)));
  }
  var segs = [];
  pts.forEach(function (p, idx) {
    var order = pts.map(function (q, j) { return { j: j, d: p.distanceTo(q) }; })
      .filter(function (o) { return o.j !== idx; })
      .sort(function (a, b) { return a.d - b.d; })
      .slice(0, 2);
    order.forEach(function (o) { segs.push(p, pts[o.j]); });
  });
  var nodeMat = new THREE.PointsMaterial({ size: 0.11, transparent: true });
  var lineMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.28 });
  group.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), nodeMat));
  group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(segs), lineMat));

  // Colors come from the page's CSS tokens, so they follow light and dark mode
  var css = getComputedStyle(document.documentElement);
  function applyColors() {
    var accent = new THREE.Color(css.getPropertyValue("--accent").trim());
    var accent2 = new THREE.Color(css.getPropertyValue("--accent2").trim());
    coreMat.color.copy(accent); innerMat.color.copy(accent2); ringMat.color.copy(accent2);
    nodeMat.color.copy(accent); lineMat.color.copy(accent);
    draw(clock.getElapsedTime());
  }

  var mouse = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  window.addEventListener("pointermove", function (e) {
    mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
  }

  function resize() {
    var w = window.innerWidth, h = window.innerHeight, wide = w / h > 1.1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    group.position.x = wide ? 3.2 : 0;
    group.scale.setScalar(wide ? 1 : 0.7);
    draw(clock.getElapsedTime());
  }

  var clock = new THREE.Clock();
  function draw(t) {
    var p = progress();
    cur.x += (mouse.x - cur.x) * 0.05;
    cur.y += (mouse.y - cur.y) * 0.05;
    group.rotation.y = t * 0.08 + cur.x * 0.4 + p * Math.PI * 1.5;
    group.rotation.x = cur.y * 0.25 + p * 0.5;
    core.rotation.y = -t * 0.2;
    inner.rotation.x = t * 0.35;
    rings.forEach(function (ring, i) { ring.rotation.z = t * (0.12 + i * 0.05); });
    camera.position.z = 9 + p * 2.5;
    renderer.render(scene, camera);
  }
  function loop() { draw(clock.getElapsedTime()); requestAnimationFrame(loop); }

  window.addEventListener("resize", resize);
  var scheme = window.matchMedia("(prefers-color-scheme: dark)");
  if (scheme.addEventListener) scheme.addEventListener("change", applyColors);

  applyColors();
  resize();
  if (reduce) {
    // No continuous animation: redraw only when the page scrolls
    window.addEventListener("scroll", function () { draw(0); }, { passive: true });
  } else {
    loop();
  }
})();

// Contact form: builds a mailto link (the site has no backend)
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = e.target;
  var name = f.elements.name.value.trim();
  var message = f.elements.message.value.trim();
  var subject = "Contacto desde tu web: " + name;
  var body = message + "\n\n" + name;
  window.location.href = "mailto:jpgarralda@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  document.getElementById("form-note").textContent = "Si no se ha abierto tu correo, escribe directamente a jpgarralda@gmail.com.";
});
