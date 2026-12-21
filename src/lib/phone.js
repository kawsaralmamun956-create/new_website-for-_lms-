// বাংলাদেশি মোবাইল নম্বর নরমালাইজ ও যাচাই
export function normalizePhone(input = '') {
  let d = String(input).replace(/\D/g, '');
  if (d.startsWith('880')) d = '0' + d.slice(3);
  else if (d.length === 10 && d.startsWith('1')) d = '0' + d;
  return d;
}

export function isValidBdPhone(p) {
  return /^01[3-9]\d{8}$/.test(p);
}

export function isValidEmail(e) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}
