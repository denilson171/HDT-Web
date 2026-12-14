import { createContext, useCallback, useContext, useState } from 'react'
import { createInitialPatients } from '@/data/mockMedicalData'
import { calculateAgeFromISODate } from '@/utils/date'
import { getScheduleSeriesId, getStockParts, getStockTone } from '@/utils/medication'

const PatientsContext = createContext(null)

function calculateBMI(height, weight) {
    const h = Number(height)
    const w = Number(weight)
    return h > 0 && w > 0 ? Number((w / ((h / 100) ** 2)).toFixed(2)) : 0
}

function createNextMrn(list) {
    const maxNum = list.reduce((max, item) => {
        const parsed = Number.parseInt(item.mrn, 10)
        return Number.isNaN(parsed) ? max : Math.max(max, parsed)
    }, 849200)
    return String(maxNum + 1).padStart(8, '0')
}

export function PatientsProvider({ children }) {
    const [patients, setPatients] = useState(createInitialPatients)

    const updatePatientById = useCallback((patientId, updater) => {
        const targetId = Number(patientId)
        setPatients((prev) =>
            prev.map((patient) => (patient.id === targetId ? updater(patient) : patient)),
        )
    }, [])

    const getPatientById = useCallback(
        (patientId) => patients.find((patient) => patient.id === Number(patientId)) || null,
        [patients],
    )

    // --- 1. Manajemen Daftar Pasien (Admin) ---
    const addPatient = useCallback((payload) => {
        let created = null
        setPatients((prev) => {
            const nextId = prev.reduce((max, item) => Math.max(max, item.id), 0) + 1
            created = {
                id: nextId,
                mrn: payload.mrn?.trim() || createNextMrn(prev),
                name: payload.name.trim(),
                email: payload.email.trim(),
                role: payload.role || 'user',
                demographics: null,
                generalHealthRecords: [],
                vitalSignsRecords: [],
                medicationRecords: [],
                medicationScheduleRecords: [],
                pharmacyMedicationRecords: [],
            }
            return [...prev, created]
        })
        return created
    }, [])

    const deletePatient = useCallback((patientId) => {
        const targetId = Number(patientId)
        setPatients((prev) => prev.filter((patient) => patient.id !== targetId))
    }, [])

    // --- 2. Demographics ---
    const updateDemographics = useCallback(
        (patientId, form) => {
        const computedAge = form.dateOfBirth
            ? calculateAgeFromISODate(form.dateOfBirth)
            : form.age || ''

        updatePatientById(patientId, (patient) => ({
            ...patient,
            dateOfBirth: form.dateOfBirth || '',
            age: computedAge,
            gender: form.gender || '',
            bloodGroup: form.bloodGroup || '',
            allergies: form.allergies || '',
            demographics: { ...form, age: computedAge },
        }))
        },
        [updatePatientById],
    )

    // --- 3. General Health ---
    const saveGeneralHealthRecord = useCallback(
        (patientId, record) => {
        const height = Number(record.height)
        const weight = Number(record.weight)
        const entry = {
            id: record.id || `general-health-${Date.now()}`,
            date: record.date,
            height,
            weight,
            bmi: calculateBMI(height, weight),
            bloodSugar: Number(record.bloodSugar),
            cholesterol: Number(record.cholesterol),
        }

        updatePatientById(patientId, (patient) => {
            const exists = patient.generalHealthRecords.some((item) => item.id === entry.id)
            const nextRecords = exists
            ? patient.generalHealthRecords.map((item) => (item.id === entry.id ? entry : item))
            : [entry, ...patient.generalHealthRecords]
            return { ...patient, generalHealthRecords: nextRecords }
        })
        },
        [updatePatientById],
    )

    const deleteGeneralHealthRecord = useCallback(
        (patientId, recordId) => {
        updatePatientById(patientId, (patient) => ({
            ...patient,
            generalHealthRecords: patient.generalHealthRecords.filter((item) => item.id !== recordId),
        }))
        },
        [updatePatientById],
    )

    // --- 4. Vital Signs ---
    const saveVitalSignsRecord = useCallback(
        (patientId, record) => {
        const entry = {
            id: record.id || `vital-signs-${Date.now()}`,
            date: record.date,
            heartRate: Number(record.heartRate),
            respiratoryRate: Number(record.respiratoryRate),
            temperature: Number(record.temperature),
            bloodPressure: String(record.bloodPressure || '').trim(),
        }

        updatePatientById(patientId, (patient) => {
            const exists = patient.vitalSignsRecords.some((item) => item.id === entry.id)
            const nextRecords = exists
            ? patient.vitalSignsRecords.map((item) => (item.id === entry.id ? entry : item))
            : [entry, ...patient.vitalSignsRecords]
            return { ...patient, vitalSignsRecords: nextRecords }
        })
        },
        [updatePatientById],
    )

    const deleteVitalSignsRecord = useCallback(
        (patientId, recordId) => {
        updatePatientById(patientId, (patient) => ({
            ...patient,
            vitalSignsRecords: patient.vitalSignsRecords.filter((item) => item.id !== recordId),
        }))
        },
        [updatePatientById],
    )

    // --- 5. Status Jadwal Obat Pasien ---
    const updateMedicationScheduleStatus = useCallback(
        (patientId, scheduleId, nextStatus) => {
        updatePatientById(patientId, (patient) => ({
            ...patient,
            medicationScheduleRecords: patient.medicationScheduleRecords.map((item) =>
            item.id === scheduleId ? { ...item, status: nextStatus } : item,
            ),
        }))
        },
        [updatePatientById],
    )

    // --- 6. Simulator Farmasi: Obat & Generator Jadwal ---
    const savePharmacyMedication = useCallback(
        (patientId, record) => {
        const { quantity, unit } = getStockParts(record.stock ?? `${record.quantity} ${record.unit}`)
        const entry = {
            id: record.id || `pharmacy-medication-${Date.now()}`,
            medication: record.medication.trim(),
            brand: record.brand.trim(),
            strength: record.strength.trim(),
            route: record.route,
            meal: record.meal,
            stock: `${quantity} ${unit}`.trim(),
            stockTone: getStockTone(quantity),
        }

        updatePatientById(patientId, (patient) => {
            const exists = patient.pharmacyMedicationRecords.some((item) => item.id === entry.id)
            const nextRecords = exists
            ? patient.pharmacyMedicationRecords.map((item) => (item.id === entry.id ? entry : item))
            : [entry, ...patient.pharmacyMedicationRecords]
            return { ...patient, pharmacyMedicationRecords: nextRecords }
        })
        },
        [updatePatientById],
    )

    const deletePharmacyMedication = useCallback(
        (patientId, recordId) => {
        updatePatientById(patientId, (patient) => ({
            ...patient,
            pharmacyMedicationRecords: patient.pharmacyMedicationRecords.filter(
            (item) => item.id !== recordId,
            ),
        }))
        },
        [updatePatientById],
    )

    const addGeneratedScheduleSeries = useCallback(
        (patientId, newEntries) => {
        updatePatientById(patientId, (patient) => ({
            ...patient,
            medicationScheduleRecords: [...newEntries, ...patient.medicationScheduleRecords],
        }))
        },
        [updatePatientById],
    )

    const deleteScheduleSeries = useCallback(
        (patientId, targetRecord) => {
        const targetSeriesId = getScheduleSeriesId(targetRecord)
        updatePatientById(patientId, (patient) => ({
            ...patient,
            medicationScheduleRecords: patient.medicationScheduleRecords.filter(
            (item) => getScheduleSeriesId(item) !== targetSeriesId,
            ),
        }))
        },
        [updatePatientById],
    )

    const value = {
        patients,
        getPatientById,
        addPatient,
        deletePatient,
        updateDemographics,
        saveGeneralHealthRecord,
        deleteGeneralHealthRecord,
        saveVitalSignsRecord,
        deleteVitalSignsRecord,
        updateMedicationScheduleStatus,
        savePharmacyMedication,
        deletePharmacyMedication,
        addGeneratedScheduleSeries,
        deleteScheduleSeries,
    }

    return <PatientsContext.Provider value={value}>{children}</PatientsContext.Provider>
    }

    export function usePatients() {
    const context = useContext(PatientsContext)
    if (!context) {
        throw new Error('usePatients must be used within a PatientsProvider')
    }
    return context
}