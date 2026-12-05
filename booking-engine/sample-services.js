// SAMPLE service catalog with FAKE names and prices. Replace every row from the client's confirmed price list.
// Rows stay confirm:true until the client confirms them in writing. Never invent a price or a duration.
const S = (id, cat, en, vi, price, durationMin, bufferMin, extra = {}) =>
  ({ id, cat, en, vi, price, durationMin, bufferMin, confirm: true, ...extra });

export const CATEGORIES = [
  { id: 'consult', en: 'Consultation', vi: 'Tư vấn' },
  { id: 'main', en: 'Main services', vi: 'Dịch vụ chính' },
  { id: 'addon', en: 'Add-ons', vi: 'Dịch vụ thêm' },
];

export const SERVICES = [
  S('consult', 'consult', 'Consultation', 'Tư vấn', 0, 30, 15),
  S('service-a', 'main', 'Service A', 'Dịch vụ A', 100, 120, 30),
  S('service-b', 'main', 'Service B', 'Dịch vụ B', 150, 150, 30),
  S('addon-1', 'addon', 'Add-on 1', 'Dịch vụ thêm 1', 25, 30, 0),
];
