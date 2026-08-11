/**
 * backend/Config.gs
 * -----------------
 * Unico lugar donde se cambian los parametros de la aplicacion.
 *
 * Nota: todos los archivos .gs comparten un mismo scope global, sin importar
 * la carpeta. Las carpetas organizan, no aislan.
 */

var CONFIG = {
  APP_TITLE: 'Web App',           // titulo de la pagina
  VIEW: 'frontend/index',         // archivo HTML que sirve doGet
  SHEET_NAME: 'DATOS',            // pestana destino de los registros
  NOTIFY_EMAIL: '',               // correo que recibe aviso; vacio = sin correo
  STATUS_DEFAULT: 'NUEVO'         // valor inicial de la columna de estatus
};

/**
 * Definicion de campos del formulario.
 * Es el contrato entre frontend y backend: agregar un campo aqui y en
 * index.html es todo lo que se necesita. La validacion de servidor y el
 * orden de columnas de la hoja se derivan de esta lista.
 *
 * key      identificador; debe coincidir con el atributo data-field del HTML
 * label    encabezado de la columna en la hoja
 * type     'text' | 'email'
 * required obligatorio
 * min      largo minimo cuando aplica
 */
var FIELDS = [
  { key: 'field1', label: 'Campo 1', type: 'text',  required: true,  min: 2  },
  { key: 'field2', label: 'Campo 2', type: 'email', required: true,  min: 0  },
  { key: 'field3', label: 'Campo 3', type: 'text',  required: true,  min: 0  },
  { key: 'field4', label: 'Campo 4', type: 'text',  required: true,  min: 10 }
];
