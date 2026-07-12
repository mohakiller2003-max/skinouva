/**
 * Skinouva Google Sheets order webhook.
 *
 * SETUP
 * 1. Create a Google Sheet with tab "Sheet1" (or change SHEET_NAME below).
 * 2. Row 1 headers (exact order):
 *    date | orderid | country | name | phone | product | sku | quantity | total price | currency | Status
 * 3. Extensions → Apps Script → paste this file.
 * 4. Project Settings → Script properties → add:
 *      SKINOUVA_WEBHOOK_SECRET = your-long-random-secret
 * 5. Deploy → New deployment → Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Copy the Web app URL into backend env:
 *      SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec
 *      SHEETS_WEBHOOK_SECRET=same-secret-as-step-4
 */

const SHEET_NAME = 'Sheet1';
const SECRET_PROPERTY = 'SKINOUVA_WEBHOOK_SECRET';

function doPost(e) {
  try {
    const secret = PropertiesService.getScriptProperties().getProperty(SECRET_PROPERTY);
    const payload = JSON.parse(e.postData.contents || '{}');
    const providedSecret = e.parameter.secret || payload.webhook_secret || '';

    if (!secret || providedSecret !== secret) {
      return json_({ ok: false, error: 'UNAUTHORIZED' }, 401);
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) {
      return json_({ ok: false, error: 'SHEET_NOT_FOUND' }, 500);
    }

    const row = [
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
    ];

    sheet.appendRow(row);

    return json_({
      ok: true,
      order_id: payload.order_id || '',
    }, 200);
  } catch (error) {
    return json_({
      ok: false,
      error: 'WEBHOOK_ERROR',
      message: String(error && error.message ? error.message : error),
    }, 500);
  }
}

function json_(body, statusCode) {
  return ContentService
    .createTextOutput(JSON.stringify({ statusCode, ...body }))
    .setMimeType(ContentService.MimeType.JSON);
}
