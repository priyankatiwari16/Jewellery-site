/**
 * Generates "Priyanka-Jewellery-Database.xlsx" — the Google Sheet backend.
 * Tabs:
 *   - Login     : customer + admin accounts (signup writes here)
 *   - Enquiries : contact / appointment enquiries from the site
 * Run:  npm install   (once)   then   node scripts/gen-database.cjs
 */
const XLSX = require('xlsx');
const path = require('path');

function timestamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

const LOGIN_HEADERS = ['Timestamp', 'Serial No', 'Full Name', 'Contact No', 'Email', 'User ID', 'Password', 'Role', 'Page Access'];
const ENQUIRY_HEADERS = ['Timestamp', 'Serial No', 'Enquiry ID', 'Full Name', 'Contact No', 'Email', 'Interest', 'Message'];

const loginRows = [
  LOGIN_HEADERS,
  [timestamp(), 1, 'Administrator', '6265766711', 'admin@priyankajewellery.in', 'admin', 'admin123', 'ADMIN', 'ALL'],
];

const enquiryRows = [ENQUIRY_HEADERS];

const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(loginRows), 'Login');
XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(enquiryRows), 'Enquiries');

const out = path.join(__dirname, '..', 'Priyanka-Jewellery-Database.xlsx');
XLSX.writeFile(wb, out);
console.log('Wrote', out);
console.log('Default admin login -> admin / admin123');
