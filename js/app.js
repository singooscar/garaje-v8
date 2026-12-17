/* ==========================================================================
   Garaje V8 - Interactividad con jQuery 4.1.0
   Compatible con jQuery 4 (usando metodos nativos como .trim() y Array.isArray)
   ========================================================================== */

$(function () {
  // Verificamos si estamos en la pagina del catalogo antes de iniciar su logica
  if ($("#lista-vehiculos").length === 0) {
    return;
  }

  // Estado actual del filtro de categoria y del contador de favoritos
  var categoriaSeleccionada = "todos";
  var totalFavoritos = 0;

  /* ------------------------------------------------------------------------
     1) Filtrado combinado por categoria y texto de busqueda
     ------------------------------------------------------------------------ */
  function filtrarVehiculos() {
    var textoBusqueda = $("#input-busqueda").val().trim().toLowerCase();
    var cantidadVisibles = 0;

    // Recorremos cada tarjeta de vehiculo para decidir si se muestra u oculta
    $(".item-vehiculo").each(function () {
      var tarjeta = $(this);
      var categoriaAuto = String(tarjeta.data("categoria"));
      var nombreAuto = String(tarjeta.data("nombre")).toLowerCase();

      var coincideCategoria = false;
      if (categoriaSeleccionada === "todos" || categoriaAuto === categoriaSeleccionada) {
        coincideCategoria = true;
      }

      var coincideBusqueda = false;
      if (textoBusqueda === "" || nombreAuto.indexOf(textoBusqueda) !== -1) {
        coincideBusqueda = true;
      }

      if (coincideCategoria && coincideBusqueda) {
        tarjeta.show();
        cantidadVisibles = cantidadVisibles + 1;
      } else {
        tarjeta.hide();
      }
    });

    // Mostramos u ocultamos el aviso cuando no hay coincidencias
    if (cantidadVisibles === 0) {
      $("#mensaje-sin-resultados").slideDown(200);
    } else {
      $("#mensaje-sin-resultados").hide();
    }
  }

  // Clic en los botones de filtro por categoria
  $(".btn-filtro").on("click", function () {
    var botonPulsado = $(this);

    $(".btn-filtro").removeClass("activo");
    botonPulsado.addClass("activo");

    categoriaSeleccionada = String(botonPulsado.data("categoria"));
    filtrarVehiculos();
  });

  // Escritura en tiempo real en el campo de busqueda
  $("#input-busqueda").on("input", function () {
    filtrarVehiculos();
  });

  /* ------------------------------------------------------------------------
     2) Relleno dinamico del Modal de Bootstrap ("Ver ficha tecnica")
     ------------------------------------------------------------------------ */
  $(".btn-ficha").on("click", function () {
    var boton = $(this);

    var titulo = boton.data("titulo");
    var categoria = boton.data("categoria");
    var motor = boton.data("motor");
    var potencia = boton.data("potencia");
    var anio = boton.data("anio");
    var aceleracion = boton.data("aceleracion");
    var resena = boton.data("resena");

    $("#modal-titulo").text(titulo);
    $("#modal-categoria").text(categoria);
    $("#modal-motor").text(motor);
    $("#modal-potencia").text(potencia);
    $("#modal-anio").text(anio);
    $("#modal-aceleracion").text(aceleracion);
    $("#modal-resena").text(resena);
  });

  /* ------------------------------------------------------------------------
     3) Toggle de favoritos por tarjeta y contador "Mi Garaje"
     ------------------------------------------------------------------------ */
  $(".btn-favorito").on("click", function () {
    var boton = $(this);
    var esFavorito = boton.attr("data-favorito") === "true";

    if (esFavorito) {
      // Quitar de favoritos
      boton.attr("data-favorito", "false");
      boton.removeClass("btn-success").addClass("btn-contorno-claro");
      boton.text("Guardar en Mi Garaje");
      totalFavoritos = totalFavoritos - 1;
    } else {
      // Agregar a favoritos
      boton.attr("data-favorito", "true");
      boton.removeClass("btn-contorno-claro").addClass("btn-success");
      boton.text("En Mi Garaje (Quitar)");
      totalFavoritos = totalFavoritos + 1;
    }

    // Evitamos que el contador baje de cero por seguridad
    if (totalFavoritos < 0) {
      totalFavoritos = 0;
    }

    $("#contador-favoritos").text(totalFavoritos);
  });

  /* ------------------------------------------------------------------------
     4) Validacion del formulario de informacion / agendar visita
     ------------------------------------------------------------------------ */
  function esCorreoValido(correo) {
    var posArroba = correo.indexOf("@");
    var posPunto = correo.lastIndexOf(".");

    if (posArroba < 1) {
      return false;
    }
    if (posPunto <= posArroba + 1) {
      return false;
    }
    if (posPunto >= correo.length - 1) {
      return false;
    }
    if (correo.indexOf(" ") !== -1) {
      return false;
    }

    return true;
  }

  $("#form-visita").on("submit", function (evento) {
    evento.preventDefault();

    var nombre = $("#input-nombre").val().trim();
    var correo = $("#input-correo").val().trim();
    var carro = $("#select-carro").val().trim();
    var comentario = $("#textarea-comentario").val().trim();

    var errores = [];

    if (nombre === "") {
      errores.push("Ingresa tu nombre completo.");
    }

    if (correo === "") {
      errores.push("Ingresa tu correo electrónico.");
    } else if (!esCorreoValido(correo)) {
      errores.push("El formato del correo electrónico no es válido (ej. usuario@dominio.com).");
    }

    if (carro === "") {
      errores.push("Selecciona un carro de interés.");
    }

    if (comentario === "") {
      errores.push("Escribe un breve comentario o fecha de visita.");
    }

    // Ocultamos alertas previas antes de mostrar el nuevo resultado
    $("#alerta-error").hide().empty();
    $("#alerta-exito").hide().empty();

    if (errores.length > 0) {
      var listaErrores = $("<ul>").addClass("mb-0 ps-3");

      for (var i = 0; i < errores.length; i++) {
        var item = $("<li>").text(errores[i]);
        listaErrores.append(item);
      }

      $("#alerta-error")
        .append($("<strong>").addClass("d-block mb-1").text("Por favor corrige los siguientes campos:"))
        .append(listaErrores)
        .slideDown(250);
    } else {
      var mensajeConfirmacion =
        "Gracias, " +
        nombre +
        ". Hemos registrado tu solicitud sobre el " +
        carro +
        ". Te responderemos a " +
        correo +
        ".";

      $("#alerta-exito").text(mensajeConfirmacion).slideDown(250);

      // Reiniciamos el formulario tras una validacion exitosa
      $("#form-visita")[0].reset();
    }
  });
});
