import { patients } from '@/data/patients';

export const generalHealth = [
  ['2026-11-18', '150.00 cm', '55.00 kg', '55.00 kg', '80.00 mg/dL', '80.00 mg/dL'],
  ['2026-11-17', '155.00 cm', '58.00 kg', '65.00 kg', '88.00 mg/dL', '87.00 mg/dL'],
  ['2026-11-16', '175.00 cm', '65.00 kg', '55.00 kg', '70.00 mg/dL', '83.00 mg/dL'],
  ['2026-11-15', '188.00 cm', '58.00 kg', '75.00 kg', '83.00 mg/dL', '78.00 mg/dL'],
  ['2026-11-14', '190.00 cm', '95.00 kg', '56.00 kg', '90.00 mg/dL', '66.00 mg/dL'],
  ['2026-11-13', '160.00 cm', '75.00 kg', '44.00 kg', '96.00 mg/dL', '75.00 mg/dL'],
  ['2026-11-12', '158.00 cm', '59.00 kg', '85.00 kg', '100.00 mg/dL', '50.00 mg/dL'],
  ['2026-11-11', '166.00 cm', '58.00 kg', '45.00 kg', '59.00 mg/dL', '87.00 mg/dL'],
  ['2026-11-10', '158.00 cm', '75.00 kg', '55.00 kg', '91.00 mg/dL', '66.00 mg/dL'],
  ['2026-11-09', '190.00 cm', '65.00 kg', '53.00 kg', '80.00 mg/dL', '80.00 mg/dL'],
  ['2026-11-08', '174.00 cm', '55.00 kg', '65.00 kg', '105.00 mg/dL', '88.00 mg/dL'],
]

export const vitalRecords = [
  ['2026-11-18', '78 bpm', '16', '36.7°C', '123/80'],
  ['2026-11-17', '88 bpm', '17', '35.7°C', '120/80'],
  ['2026-11-16', '75 bpm', '17', '36.5°C', '122/80'],
  ['2026-11-15', '98 bpm', '16', '36.7°C', '125/80'],
  ['2026-11-14', '76 bpm', '18', '34.3°C', '121/80'],
  ['2026-11-13', '71 bpm', '16', '32.7°C', '120/80'],
  ['2026-11-12', '77 bpm', '17', '34.4°C', '123/80'],
  ['2026-11-11', '88 bpm', '18', '30.8°C', '124/80'],
  ['2026-11-10', '78 bpm', '16', '36.6°C', '188/80'],
  ['2026-11-09', '75 bpm', '18', '38.7°C', '128/80'],
  ['2026-11-08', '68 bpm', '16', '36.3°C', '120/80'],
]

export const medicationItems = [ {
    medication: 'Paracetamol',
    brand: 'Panadol',
    strength: '500 mg',
    route: 'Oral',
    meal: 'After Meal',
    stock: '10 tablets',
    stockTone: 'good',
    dosage: '500 mg',
}, {
    medication: 'Ibuprofen',
    brand: 'Advil',
    strength: '200 mg',
    route: 'Oral',
    meal: 'After Meal',
    stock: '20 tablets',
    stockTone: 'good',
}, {
    medication: 'Amoxicillin',
    brand: 'Amoxil',
    strength: '250 mg',
    route: 'Oral',
    meal: 'Before Meal',
    stock: '5 tablets',
    stockTone: 'low',
}, {
    medication: 'Lisinopril',
    brand: 'Zestril',
    strength: '10 mg',
    route: 'Oral',
    meal: 'After Meal',
    stock: '15 tablets',
    stockTone: 'good',
}, {
    medication: 'Metformin',
    brand: 'Glucophage',
    strength: '500 mg',
    route: 'Oral',
    meal: 'After Meal',
    stock: '8 tablets',
    stockTone: 'warning',
}, {
    medication: 'Amlodipine',
    brand: 'Norvasc',
    strength: '5 mg',
    route: 'Oral',
    meal: 'After Meal',
    stock: '12 tablets',
    stockTone: 'good',
}
]

export const medicationSchedule = [
  { scheduledAt: '2026-11-23T02:49:00', medication: 'Ibuprofen (Panadol)', status: 'pending' },
  { scheduledAt: '2026-11-22T09:31:00', medication: 'Paracetamol (Biogesic)', status: 'pending' },
  { scheduledAt: '2026-11-21T16:15:00', medication: 'Paracetamol (Biogesic)', status: 'missed' },
  { scheduledAt: '2026-11-20T02:49:00', medication: 'Ibuprofen (Panadol)', status: 'taken' },
  { scheduledAt: '2026-11-19T09:31:00', medication: 'Paracetamol (Biogesic)', status: 'taken' },
  { scheduledAt: '2026-11-18T02:49:00', medication: 'Ibuprofen (Panadol)', status: 'taken' },
]

export const medicalRecordDocuments = [
  { date: '2026-11-21', labResult: 'Lab Result', medicalImage: 'Medical Image', diagnosis: 'Diagnosis' },
  { date: '2026-11-20', labResult: 'Lab Result', medicalImage: 'Medical Image', diagnosis: 'Diagnosis' },
  { date: '2026-11-19', labResult: 'Lab Result', medicalImage: 'Medical Image', diagnosis: 'Diagnosis' },
  { date: '2026-11-18', labResult: 'Lab Result', medicalImage: 'Medical Image', diagnosis: 'Diagnosis' },
  { date: '2026-11-17', labResult: 'Lab Result', medicalImage: 'Medical Image', diagnosis: 'Diagnosis' },
  { date: '2026-11-16', labResult: 'Lab Result', medicalImage: 'Medical Image', diagnosis: 'Diagnosis' },
]

export const heartRateRealtime = [
  { time: '06:55', bpm: 190 }, { time: '06:56', bpm: 92 }, { time: '06:57', bpm: 25 },
  { time: '06:57', bpm: 42 }, { time: '06:57', bpm: 96 }, { time: '06:57', bpm: 83 },
  { time: '06:57', bpm: 88 }, { time: '06:58', bpm: 84 }, { time: '06:58', bpm: 70 },
  { time: '06:58', bpm: 74 }, { time: '06:59', bpm: 66 }, { time: '06:59', bpm: 86 },
  { time: '06:59', bpm: 93 }, { time: '18:55', bpm: 94 }, { time: '18:56', bpm: 88 },
]

export const heartRateGranular = [{ date: '2026-11-03', bpm: 112 }]

export const heartIssueHistory = [
  { time: '2026-11-04T00:49:23', type: 'Tachycardia', bpm: 130 },
  { time: '2026-11-04T00:49:23', type: 'Bradykardia', bpm: 35 },
  { time: '2026-11-04T00:49:23', type: 'Bradykardia', bpm: 30 },
]

export const recentAdminHeartIssues = [
  { time: '2026-11-04T00:49:23', mrn: '00849201', patient: 'Denilson', type: 'Tachycardia', bpm: 130 },
  { time: '2026-11-04T00:49:23', mrn: '00849202', patient: 'Aji', type: 'Bradykardia', bpm: 35 },
  { time: '2026-11-04T00:49:23', mrn: '00849203', patient: 'Santoso', type: 'Bradykardia', bpm: 30 },
]

export function createInitialGeneralHealthRecords() {
    return generalHealth.map((row, index) => {
        const height = Number.parseFloat(row[1])
        const weight = Number.parseFloat(row[2])
        return {
            id: 'general-health-${index + 1}',
            date: row[0],
            height,
            weight,
            bmi: weight / (height / 100) ** 2,
            bloodSugarFasting: Number.parseFloat(row[4]),
            bloodSugarPostMeal: Number.parseFloat(row[5]),
        }
    })
}

export function createInitialVitalRecords() {
    return vitalRecords.map((row, index) => ({
        id: 'vital-record-${index + 1}',
        date: row[0],
        heartRate: Number.parseFloat(row[1]),
        respiratoryRate: Number.parseFloat(row[2]),
        bodyTemperature: Number.parseFloat(row[3]),
        bloodPressure: row[4],
    }))
}

export function createInitialMedicationItems() {
    return medicationItems.map((item, index) => ({
        id: 'medication-item-${index + 1}',
        ...item,
    }))
}

export function createInitialPharmacyMedicationRecords() {
  const pharmacyRecords = [
    { medication: 'Ibuprofen', brand: 'Panadol', strength: '500mg', route: 'subcutaneous', meal: 'before meal', stock: '12 tablets', stockTone: 'good' },
    { medication: 'Paracetamol', brand: 'Biogesic', strength: '500mg', route: 'intramuscular', meal: 'after meal', stock: '8 tablets', stockTone: 'warning' },
    { medication: 'Amoxicillin', brand: 'Amoxsan', strength: '20mg', route: 'rectal', meal: 'with meal', stock: '12 tablets', stockTone: 'good' },
    { medication: 'Cetirizine HCl', brand: 'Incidal-OD', strength: '10mg', route: 'oral', meal: 'any time', stock: '5 tablets', stockTone: 'low' },
  ]
  return pharmacyRecords.map((record, index) => ({
    id: `pharmacy-medication-${index + 1}`,
    ...record,
  }))
}

export function createInitialMedicationScheduleRecords() {
  return medicationSchedule.map((record, index) => ({
    id: `medication-schedule-${index + 1}`,
    scheduledAt: record.scheduledAt,
    medication: record.medication,
    status: record.status,
  }))
}

export function createInitialPatients() {
  return patients.map((patient, index) => ({
    ...patient,
    demographics: null,
    generalHealthRecords: index === 0 ? createInitialGeneralHealthRecords() : [],
    vitalSignsRecords: index === 0 ? createInitialVitalSignsRecords() : [],
    medicationRecords: index === 0 ? createInitialMedicationRecords() : [],
    medicationScheduleRecords: index === 0 ? createInitialMedicationScheduleRecords() : [],
    pharmacyMedicationRecords: index === 0 ? createInitialPharmacyMedicationRecords() : [],
  }))
}