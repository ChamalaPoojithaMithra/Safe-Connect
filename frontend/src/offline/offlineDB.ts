
import Dexie, { type Table } from 'dexie'

export interface OfflineReport {
  id?: number
  reportId: string
  reportType: 'missing' | 'found'
  personName: string
  location: string
  description: string
  createdAt: string
  synced: boolean

  // Additional report information
  familyId?: string
  age?: string
  gender?: string
  clothing?: string
  features?: string
  lastSeenTime?: string
  foundTime?: string

  // Store the selected image in IndexedDB
  photo?: Blob
}

class SafeConnectDB extends Dexie {
  reports!: Table<OfflineReport, number>

  constructor() {
    super('SAFEConnectDatabase')

    this.version(1).stores({
      reports: '++id, reportId, reportType, synced, createdAt',
    })
  }
}

export const db = new SafeConnectDB()

export async function saveOfflineReport(report: OfflineReport) {
  return await db.reports.add(report)
}

export async function getPendingReports() {
  return await db.reports
    .filter((report) => !report.synced)
    .toArray()
}

export async function markReportSynced(id: number) {
  return await db.reports.update(id, { synced: true })
}

export async function getAllOfflineReports() {
  return await db.reports.toArray()
}
