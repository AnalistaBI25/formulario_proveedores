/**
 * backend/Repository.gs
 * ---------------------
 * Capa de datos: todo lo que toca la hoja de calculo o servicios externos.
 * Cambiar aqui el destino (otra hoja, BigQuery, una API) no obliga a tocar
 * la logica de negocio.
 */

/** Agrega una fila con el registro ya validado. */
function appendRecord_(record) {
  var sheet = getSheet_();
  var row = [new Date()];
  for (var i = 0; i < FIELDS.length; i++) {
    row.push(record[FIELDS[i].key]);
  }
  row.push(CONFIG.STATUS_DEFAULT);
  sheet.appendRow(row);
}

/** Devuelve la pestana destino; la crea con encabezados si no existe. */
function getSheet_() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(CONFIG.SHEET_NAME);
    sheet.appendRow(buildHeaders_());
    sheet.getRange(1, 1, 1, FIELDS.length + 2).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Encabezados derivados de FIELDS: Fecha + etiquetas + Estatus. */
function buildHeaders_() {
  var headers = ['Fecha'];
  for (var i = 0; i < FIELDS.length; i++) {
    headers.push(FIELDS[i].label);
  }
  headers.push('Estatus');
  return headers;
}

/** Aviso por correo. Silencioso si CONFIG.NOTIFY_EMAIL esta vacio. */
function notify_(record) {
  if (!CONFIG.NOTIFY_EMAIL) return;

  var lines = [];
  for (var i = 0; i < FIELDS.length; i++) {
    lines.push(FIELDS[i].label + ': ' + record[FIELDS[i].key]);
  }

  MailApp.sendEmail({
    to: CONFIG.NOTIFY_EMAIL,
    subject: 'Nuevo registro - ' + CONFIG.APP_TITLE,
    body: lines.join('\n')
  });
}
