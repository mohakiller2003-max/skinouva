/**
 * Skinouva Google Sheets order webhook.
 * Tab "Sheet1" + Script property SKINOUVA_WEBHOOK_SECRET required.
 */

const SHEET_NAME = 'Sheet1';
const SECRET_PROPERTY = 'SKINOUVA_WEBHOOK_SECRET';

function parsePayload_(e) {
  var params = {};
  if (e.parameter) {
    params = Object.assign(params, e.parameter);
  }
  if (e.postData && e.postData.contents) {
    var type = String(e.postData.type || '').toLowerCase();
    if (type.indexOf('application/json') >= 0) {
      try {
        params = Object.assign(params, JSON.parse(e.postData.contents));
      } catch (err) {}
    }
  }
  return params;
}

function handleWebhook_(e) {
  var secret = PropertiesService.getScriptProperties().getProperty(SECRET_PROPERTY);
  var payload = parsePayload_(e);
  var providedSecret = String(payload.secret || payload.webhook_secret || '').trim();

  if (!secret) {
    return json_({ ok: false, error: 'SECRET_NOT_CONFIGURED' }, 401);
  }
  if (providedSecret !== String(secret).trim()) {
    return json_({ ok: false, error: 'UNAUTHORIZED' }, 401);
  }

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sheet) {
    return json_({ ok: false, error: 'SHEET_NOT_FOUND' }, 500);
  }

  sheet.appendRow([
    payload.date || '',
    payload.order_id || '',
    payload.country || 'UAE',
    payload.name || '',
    payload.phone || '',
    payload.product || '',
    payload.sku || '',
    payload.quantity || '',
    payload.total_price != null ? payload.total_price : '',
    payload.currency || 'AED',
    payload.status != null ? payload.status : '',
  ]);

  return json_({ ok: true, order_id: payload.order_id || '' }, 200);
}

function doGet(e) {
  try {
    return handleWebhook_(e);
  } catch (error) {
    return json_({ ok: false, error: 'WEBHOOK_ERROR', message: String(error) }, 500);
  }
}

function doPost(e) {
  try {
    return handleWebhook_(e);
  } catch (error) {
    return json_({ ok: false, error: 'WEBHOOK_ERROR', message: String(error) }, 500);
  }
}

function json_(body, statusCode) {
  return ContentService
    .createTextOutput(JSON.stringify({ statusCode: statusCode, ok: body.ok, error: body.error, order_id: body.order_id, message: body.message }))
    .setMimeType(ContentService.MimeType.JSON);
}
