
import Dexie from 'dexie';
export const db=new Dexie('clinic_pwa');
db.version(4).stores({
  clinic:'id', pins:'role',
  patients:'++id, pid, phone, name, barcode, dob, parent, heightCm, weightKg, createdAt, updatedAt',
  appointments:'++id, date, time, pid, name, phone, token, status, source, reason, approvedAt, doneAt',
  slots:'++id, date, time, key, status, pid, name, phone, source, token, apptStatus',
  pharmacyItems:'++id, sku, barcode, name, stock, mrp',
  invoices:'++id, date, type, total, pid, party, supplier, bill',
  invoiceItems:'++id, invoiceId, sku, name, qty, price, party',
  vouchers:'++id, date, type, amount, party, note',
  labInvoices:'++id, date, patientId, patientName, amount',
  labStock:'++id, name, qty',
  labTests:'++id, code, name, price, barcode',
  patientHistory:'++id, pid, date, note, author, meta',
  staff:'++id, name, role, phone',
  attendance:'++id, date, staffId, inAt, outAt'
});
(async()=>{
  const meta=await db.clinic.get('meta');
  if(!meta){
    await db.clinic.put({id:'meta',name:'Dr. Charan Child Clinic'});
    await db.pins.bulkPut([{role:'doctor',pin:'1234'},{role:'supervisor',pin:'2222'},{role:'frontoffice',pin:'1111'}]);
  }
  if(await db.labTests.count()==0){
    await db.labTests.bulkAdd([{code:'HB',name:'Hemoglobin',price:200,barcode:'HB001'}]);
  }
})();
export default db;
