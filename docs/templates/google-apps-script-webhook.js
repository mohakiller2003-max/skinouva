/**
 * Skinouva Google Sheets order webhook.
 *
 * Setup:
 * 1. Create a Google Sheet with a tab named "Orders".
 * 2. Add the columns from orders-sheet-template.csv as the first row.
 * 3. Open Extensions > Apps Script.
 * 4. Paste this file.
 * 5. Set Script Property SKINOUVA_WEBHOOK_SECRET.
 * 6. Deploy as Web App with access allowed to the backend caller.
 */

const SHEET_NAME = 'Orders';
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
      payload.created_at || new Date().toISOString(),
      payload.order_number || '',
      payload.order_id || '',
      payload.status || 'new',
      payload.locale || '',
      payload.customer_name || '',
      payload.phone_raw || '',
      payload.phone_e164 || '',
      payload.items_summary || '',
      payload.subtotal_aed || 0,
      payload.upsell_total_aed || 0,
      payload.total_aed || 0,
      payload.currency || 'AED',
      payload.payment_method || 'COD',
      payload.utm_source || '',
      payload.utm_medium || '',
      payload.utm_campaign || '',
      payload.utm_content || '',
      payload.utm_term || '',
      payload.fbclid || '',
      payload.ttclid || '',
      payload.sc_click_id || '',
      payload.landing_page || '',
      payload.referrer || '',
      payload.purchase_event_id || '',
      payload.notes || ''
    ];

    sheet.appendRow(row);

    return json_({
      ok: true,
      order_number: payload.order_number || ''
    }, 200);
  } catch (error) {
    return json_({
      ok: false,
      error: 'WEBHOOK_ERROR',
      message: String(error && error.message ? error.message : error)
    }, 500);
  }
}

function json_(body, statusCode) {
  return ContentService
    .createTextOutput(JSON.stringify({ statusCode, ...body }))
    .setMimeType(ContentService.MimeType.JSON);
}
