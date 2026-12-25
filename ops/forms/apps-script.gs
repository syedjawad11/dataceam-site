/**
 * Dataceam enquiry form: Google Apps Script (V8 runtime).
 * Setup steps: ops/forms/SETUP.md. Paste this whole file into the script
 * editor of the "Dataceam enquiries" Sheet and deploy it as a web app.
 *
 * It receives one checked entry from the site (functions/api/enquiry.ts),
 * adds a row to the "Entries" sheet and emails hello@dataceam.com.
 * Every request without the shared secret is ignored.
 *
 * KEEP IN STEP: FIELDS below must list the same keys, in the same order, as
 * companyFields and partnerFields in src/config/enquiry.ts. Change both
 * together, and add any new column at the end of its path.
 */

var SHEET_NAME = 'Entries';
var NOTIFY_EMAIL = 'hello@dataceam.com';

// [key, column heading]. Row order: Date, Path, Source, then these.
var FIELDS = [
  ['c_name', 'Company: your name'],
  ['c_role', 'Company: your role'],
  ['c_email', 'Company: work email'],
  ['c_company', 'Company: company name'],
  ['c_website', 'Company: company website'],
  ['c_country', 'Company: country'],
  ['c_industry', 'Company: industry'],
  ['c_staff', "Company: staff at the company's largest"],
  ['c_status', 'Company: company status'],
  ['c_years', 'Company: years of records'],
  ['c_records', 'Company: where the records are'],
  ['c_ownership', 'Company: who owns the records'],
  ['c_instagram', 'Company: Instagram handle'],
  ['c_notes', 'Company: anything else'],
  ['c_consent', 'Company: consent'],
  ['p_name', 'Partner: your name'],
  ['p_email', 'Partner: email'],
  ['p_country', 'Partner: country'],
  ['p_industries', 'Partner: industries where they know company owners'],
  ['p_reach', 'Partner: how many companies they could approach'],
  ['p_in_mind', 'Partner: already has a company in mind'],
  ['p_instagram', 'Partner: Instagram handle'],
  ['p_notes', 'Partner: anything else'],
  ['p_consent', 'Partner: consent'],
];

var PATHS = {
  company: { prefix: 'c_', subject: 'Company enquiry: ', subjectKey: 'c_company', emailKey: 'c_email' },
  partner: { prefix: 'p_', subject: 'Partner enquiry: ', subjectKey: 'p_name', emailKey: 'p_email' },
};

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var expected = PropertiesService.getScriptProperties().getProperty('FORM_SHARED_SECRET');
    if (!expected || !sameText_(String(data.secret || ''), expected)) return answer_(false);

    var pathInfo = Object.prototype.hasOwnProperty.call(PATHS, data.path) ? PATHS[data.path] : null;
    if (!pathInfo || !data.fields || typeof data.fields !== 'object') return answer_(false);

    var values = {};
    FIELDS.forEach(function (field) {
      var key = field[0];
      var value = key.indexOf(pathInfo.prefix) === 0 ? data.fields[key] : '';
      values[key] = text_(value);
    });

    var submittedAt = text_(data.submittedAt) || new Date().toISOString();
    var source = text_(data.source);
    var row = [submittedAt, data.path, source].concat(
      FIELDS.map(function (field) {
        return values[field[0]];
      })
    );

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var sheet = entriesSheet_();
      sheet.appendRow(row.map(safeCell_));
    } finally {
      lock.releaseLock();
    }

    // The row is saved. A failed email must not fail the request, or a retry
    // would add the same row twice.
    try {
      sendEmail_(data.path, pathInfo, submittedAt, source, values);
    } catch (mailError) {
      console.error('Enquiry saved, but the email was not sent.');
    }
    return answer_(true);
  } catch (error) {
    // Nothing from the entry is logged.
    console.error('Enquiry not saved: ' + (error && error.name ? error.name : 'error'));
    return answer_(false);
  }
}

/** The "Entries" sheet, created with its header row when missing or empty. */
function entriesSheet_() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    var header = ['Date', 'Path', 'Source'].concat(
      FIELDS.map(function (field) {
        return field[1];
      })
    );
    sheet.appendRow(header);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function sendEmail_(path, pathInfo, submittedAt, source, values) {
  var subject = (pathInfo.subject + values[pathInfo.subjectKey]).replace(/[\r\n]+/g, ' ').slice(0, 200);
  var lines = ['Date: ' + submittedAt, 'Path: ' + path, 'Source: ' + source, ''];
  FIELDS.forEach(function (field) {
    if (field[0].indexOf(pathInfo.prefix) !== 0) return;
    var label = field[1].replace(/^(Company|Partner): /, '');
    lines.push(label.charAt(0).toUpperCase() + label.slice(1) + ': ' + values[field[0]]);
  });

  var message = { to: NOTIFY_EMAIL, subject: subject, body: lines.join('\n') };
  var replyTo = values[pathInfo.emailKey].replace(/[\r\n]+/g, '');
  if (/^[^\s@,;<>]+@[^\s@,;<>]+$/.test(replyTo)) message.replyTo = replyTo;
  MailApp.sendEmail(message);
}

/** One value as text. Tick-box lists are joined with "; ". */
function text_(value) {
  if (Array.isArray(value)) return value.map(String).join('; ');
  if (value === null || value === undefined) return '';
  return String(value).slice(0, 2000);
}

/** Stops a cell being read as a formula. */
function safeCell_(value) {
  var text = String(value);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

/** Compares two strings without stopping at the first difference. */
function sameText_(a, b) {
  var diff = a.length ^ b.length;
  for (var i = 0; i < b.length; i++) {
    diff |= (a.charCodeAt(i % (a.length || 1)) || 0) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function answer_(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
