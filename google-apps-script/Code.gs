/**
 * =========================================================================
 *  RSVP RECEIVER — Jamilla Francesca Catubay's Royal Debut
 *  Google Apps Script Web App that saves RSVPs into a Google Sheet.
 *
 *  SETUP (short version — full steps in README.md):
 *   1. Create a Google Sheet → Extensions → Apps Script.
 *   2. Replace everything in Code.gs with this file → Save.
 *   3. Run `setupSheet` once (authorize when asked).
 *   4. Deploy → New deployment → Web app
 *        Execute as: Me   |   Who has access: Anyone
 *   5. Copy the Web App URL (ends in /exec) into CONFIG.rsvp.endpoint in script.js.
 *
 *  After editing this file later, use Deploy → Manage deployments → Edit →
 *  Version: "New version" so the same URL serves the new code.
 * =========================================================================
 */

/** Name of the tab that stores RSVPs (created automatically). */
const SHEET_NAME = 'RSVP';

/**
 * Optional: the ID of a spreadsheet to write to (the long code in its URL).
 * Leave '' when this script was created from inside the spreadsheet (recommended).
 */
const SPREADSHEET_ID = '';

const HEADERS = ['Timestamp', 'Full Name', 'Attendance', 'Submitted At (Guest Device, UTC)'];

const ATTENDANCE_LABELS = {
  yes: 'Attending',
  no: 'Not Attending',
};

/**
 * Receives the RSVP POST request from the website.
 * Expects a JSON body: { fullName, attendance: "yes" | "no", submittedAt, website }
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000); // avoid two RSVPs writing to the same row at once

    const data = parseRequest_(e);

    // Honeypot: real guests never fill this hidden field. Pretend success for bots.
    if (data.website) return json_({ status: 'success', message: 'Received.' });

    const fullName = clean_(data.fullName, 120);
    const attendanceKey = clean_(data.attendance, 10).toLowerCase();

    if (fullName.length < 2) {
      return json_({ status: 'error', message: 'Full name is required.' });
    }
    if (!ATTENDANCE_LABELS[attendanceKey]) {
      return json_({ status: 'error', message: 'Please choose whether you will attend.' });
    }

    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),                         // server timestamp (shown in the spreadsheet's timezone)
      fullName,
      ATTENDANCE_LABELS[attendanceKey],
      clean_(data.submittedAt, 40),
    ]);

    return json_({ status: 'success', message: 'RSVP saved. Thank you!' });
  } catch (err) {
    return json_({ status: 'error', message: 'Server error: ' + (err && err.message ? err.message : err) });
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

/** Visiting the Web App URL in a browser shows this — handy to confirm the deployment works. */
function doGet() {
  return json_({ status: 'ok', message: 'Jamilla\'s RSVP endpoint is live. Submit RSVPs from the website form.' });
}

/** Run once from the Apps Script editor to create the sheet + headers and grant permissions. */
function setupSheet() {
  const sheet = getSheet_();
  Logger.log('Ready: "' + sheet.getName() + '" in ' + sheet.getParent().getName());
}

/* ----------------------------- helpers ----------------------------- */

function parseRequest_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (ignored) {
      // Not JSON — fall through to form parameters.
    }
  }
  return (e && e.parameter) ? e.parameter : {};
}

function getSheet_() {
  const ss = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('No spreadsheet found. Create this script from Extensions → Apps Script inside a Google Sheet, or set SPREADSHEET_ID.');
  }

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  // Create column headers if the sheet is empty.
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#670D19')
      .setFontColor('#FFF8EC');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 180);
    sheet.setColumnWidth(2, 260);
    sheet.setColumnWidth(3, 140);
    sheet.setColumnWidth(4, 220);
  }
  return sheet;
}

/** Trim, shorten, and neutralise spreadsheet formulas (e.g. "=HYPERLINK(...)"). */
function clean_(value, maxLength) {
  let text = String(value === undefined || value === null ? '' : value)
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
