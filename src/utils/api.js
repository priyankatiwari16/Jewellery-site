// =====================================================================
//  Google Sheet backend via Apps Script Web App URL.
//  Handles customer signup / login (Login sheet) + enquiries.
// =====================================================================
import { SHEETS } from '../config';

const SCRIPT_URL = import.meta.env.VITE_APPSCRIPT_URL;
const SPREADSHEET_ID = import.meta.env.VITE_SPREADSHEET_ID;

export const isBackendConfigured = () =>
  Boolean(SCRIPT_URL && !SCRIPT_URL.includes('XXXX'));

if (!isBackendConfigured()) {
  console.warn(
    '[Priyanka Jewellery] VITE_APPSCRIPT_URL is not set. Copy .env.example to .env, ' +
    'fill in your Apps Script URL + Spreadsheet ID, then restart the dev server. ' +
    'Login/Signup will run in demo mode until then.'
  );
}

// POST helper. No custom headers -> avoids CORS preflight against Apps Script.
const post = async (payload) => {
  const res = await fetch(SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({ spreadsheetId: SPREADSHEET_ID, ...payload }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Request failed');
  return data;
};

// Read a whole sheet as a 2D array (row 0 = headers).
export const fetchSheet = async (sheetName) => {
  const url = `${SCRIPT_URL}?sheet=${encodeURIComponent(sheetName)}&spreadsheetId=${SPREADSHEET_ID}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.success) return data.data;
  throw new Error(data.error || 'Failed to fetch sheet data');
};

export const insertRow = (sheetName, record, autoIdColumn = null, idPrefix = '') =>
  post({ action: 'insert', sheetName, record, autoIdColumn, idPrefix });

// Convert a 2D array [headers, ...rows] into array of objects.
const toObjects = (rows) => {
  if (!rows || rows.length < 1) return [];
  const [headers, ...body] = rows;
  return body.map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i]])));
};

// ------------------------ Auth: signup ------------------------------
// Writes a new customer into the Login sheet.
export const signupUser = async ({ fullName, email, phone, password }) => {
  if (!isBackendConfigured()) {
    // Demo mode: no sheet configured yet — return a local user.
    return { fullName, email, phone, role: 'CUSTOMER', demo: true };
  }
  // Guard against duplicate email.
  const existing = toObjects(await fetchSheet(SHEETS.login));
  const dup = existing.find(
    (u) => String(u['Email']).trim().toLowerCase() === email.trim().toLowerCase()
  );
  if (dup) throw new Error('An account with this email already exists. Please log in.');

  await insertRow(SHEETS.login, {
    'Full Name': fullName,
    'Contact No': phone,
    'Email': email,
    'User ID': email,
    'Password': password,
    'Role': 'CUSTOMER',
    'Page Access': 'Account',
  });
  return { fullName, email, phone, role: 'CUSTOMER' };
};

// ------------------------ Auth: login -------------------------------
export const loginUser = async ({ identifier, password }) => {
  if (!isBackendConfigured()) {
    // Demo mode: accept the built-in admin, else a friendly error.
    if (identifier === 'admin' && password === 'admin123') {
      return { fullName: 'Administrator', email: 'admin', role: 'ADMIN', demo: true };
    }
    throw new Error('Backend not connected yet. Connect the Google Sheet (see README) to log in.');
  }
  const users = toObjects(await fetchSheet(SHEETS.login));
  const id = identifier.trim().toLowerCase();
  const match = users.find(
    (u) =>
      (String(u['Email']).trim().toLowerCase() === id ||
        String(u['User ID']).trim().toLowerCase() === id ||
        String(u['Contact No']).trim() === identifier.trim()) &&
      String(u['Password']) === password
  );
  if (!match) throw new Error('Invalid email/phone or password.');
  return {
    fullName: match['Full Name'],
    email: match['Email'],
    phone: match['Contact No'],
    role: match['Role'] || 'CUSTOMER',
  };
};

// ------------------------ Enquiries ---------------------------------
export const submitEnquiry = async ({ fullName, phone, email, interest, message }) => {
  if (!isBackendConfigured()) return { demo: true };
  return insertRow(
    SHEETS.enquiries,
    {
      'Full Name': fullName,
      'Contact No': phone,
      'Email': email,
      'Interest': interest,
      'Message': message,
    },
    'Enquiry ID',
    'ENQ-'
  );
};
