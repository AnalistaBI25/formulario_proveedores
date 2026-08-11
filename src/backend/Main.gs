/**
 * backend/Main.gs
 * ---------------
 * Punto de entrada de la aplicacion web.
 */

function doGet() {
  return HtmlService.createTemplateFromFile(CONFIG.VIEW)
    .evaluate()
    .setTitle(CONFIG.APP_TITLE)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Inserta un archivo HTML dentro de otro.
 * Con carpetas el nombre incluye la ruta: include('frontend/styles').
 * Apps Script no tiene carpetas reales: el nombre del archivo ES esa ruta.
 */
function include(fileName) {
  return HtmlService.createHtmlOutputFromFile(fileName).getContent();
}

/**
 * Entrega al cliente la definicion de campos, para no duplicar el contrato.
 * Se invoca con google.script.run.getFields().
 */
function getFields() {
  return FIELDS;
}
