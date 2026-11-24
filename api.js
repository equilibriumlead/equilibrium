/* ============================================================
   EQUILIBRIUM — configuración común de todas las páginas.

   Este es el ÚNICO lugar donde vive la dirección del backend.
   Si algún día cambia, se cambia aquí y todas las páginas la toman.

   MODO PRUEBA (Fase 5 de la migración a MySQL):
   abre cualquier página agregando ?backend=prueba al final de la
   dirección (por ejemplo login.html?backend=prueba). Desde ese momento,
   ESE navegador usa el backend de prueba (MySQL) en todas las páginas y
   muestra un aviso rojo abajo a la izquierda. Para volver a la normalidad
   usa el botón "Salir" del aviso o abre una página con ?backend=produccion.
   Los demás usuarios no se enteran: siguen en producción.
   ============================================================ */
(function (w) {
  var EQ = w.EQ || {};

  // Backend de producción (el que usan todos)
  var PRODUCCION = "https://script.google.com/macros/s/AKfycbxJv0SGNzokgigYiYr3oIe1AIglMnjwbC7iy-diwVbUXCjhRtKes-OrOYdS3yvp1Oqr/exec";

  // Backend de prueba (MySQL): pega aquí, entre las comillas, la URL de la implementación de prueba
  var PRUEBA = "https://script.google.com/macros/s/AKfycbzhzo3JV6owbyhzORGAO-0oFjFJdGN54-ehXr0gM7u_B6YtCDixSNSpoE9SDj3uq9if/exec";

  var modo = "";
  try {
    var pedido = new URLSearchParams(w.location.search).get("backend");
    if (pedido === "prueba") w.localStorage.setItem("eq_backend", "prueba");
    if (pedido === "produccion") w.localStorage.removeItem("eq_backend");
    modo = w.localStorage.getItem("eq_backend") || "";
  } catch (e) { modo = ""; }

  var enPrueba = modo === "prueba" && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(PRUEBA);

  EQ.API_URL = enPrueba ? PRUEBA : PRODUCCION;
  EQ.MODO_PRUEBA = enPrueba;

  // Dirección pública del sitio (termina en /)
  EQ.BASE_URL = "https://equilibriumlead.github.io/equilibrium/";

  // Aviso visible mientras se usa el backend de prueba
  if (enPrueba) {
    var mostrarAviso = function () {
      if (document.getElementById("eq-modo-prueba")) return;
      var salir = new URL(w.location.href);
      salir.searchParams.set("backend", "produccion");
      var aviso = document.createElement("div");
      aviso.id = "eq-modo-prueba";
      aviso.setAttribute("style",
        "position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#b42318;color:#fff;" +
        "font:600 12px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:8px 10px;" +
        "border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center");
      aviso.innerHTML = '<span>MODO PRUEBA · MySQL</span>' +
        '<a href="' + salir.href.replace(/"/g, "&quot;") + '" style="color:#fff;text-decoration:underline">Salir</a>';
      var estilo = document.createElement("style");
      estilo.textContent = "@media print{#eq-modo-prueba{display:none!important}}";
      document.head.appendChild(estilo);
      document.body.appendChild(aviso);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostrarAviso);
    else mostrarAviso();
  }

  w.EQ = EQ;
})(window);
