/**
 * backend/Service.gs
 * ------------------
 * Capa de negocio: recibe la peticion del cliente, valida y delega.
 * No sabe como se guardan los datos; eso vive en Repository.gs.
 */

/**
 * Punto de entrada desde el navegador:
 *   google.script.run.saveRecord(datos)
 *
 * @param {Object} payload objeto plano con las llaves definidas en FIELDS
 * @return {Object} {ok:Boolean, message:String}
 */
function saveRecord(payload) {
  try {
    var record = normalize_(payload);
    var error = validate_(record);
    if (error) return { ok: false, message: error };

    appendRecord_(record);
    notify_(record);

    return { ok: true, message: 'Registro guardado correctamente.' };

  } catch (e) {
    console.error(e);
    return { ok: false, message: 'No se pudo guardar. Intenta de nuevo.' };
  }
}

// ---------------------------------------------------------------------------
// Auxiliares. El guion bajo final las marca como privadas: Apps Script no las
// expone a google.script.run.
// ---------------------------------------------------------------------------

/** Recorta y normaliza solo las llaves declaradas en FIELDS. */
function normalize_(payload) {
  payload = payload || {};
  var record = {};
  for (var i = 0; i < FIELDS.length; i++) {
    var key = FIELDS[i].key;
    record[key] = String(payload[key] == null ? '' : payload[key]).trim();
  }
  return record;
}

/**
 * Validacion de servidor. La del navegador es experiencia de usuario;
 * esta es la que realmente protege los datos.
 * @return {String} mensaje de error, o cadena vacia si todo esta bien
 */
function validate_(record) {
  for (var i = 0; i < FIELDS.length; i++) {
    var f = FIELDS[i];
    var valor = record[f.key];

    if (f.required && !valor) {
      return 'Falta completar: ' + f.label + '.';
    }
    if (f.min && valor.length < f.min) {
      return f.label + ' debe tener al menos ' + f.min + ' caracteres.';
    }
    if (f.type === 'email' && valor && !isEmail_(valor)) {
      return f.label + ' no es un correo valido.';
    }
  }
  return '';
}

function isEmail_(valor) {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(valor);
}
