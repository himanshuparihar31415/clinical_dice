import { 
  Study, Patient, Site, MonitoringVisit, AdverseEvent, TMFDocument, 
  IPInventory, Invoice, User, AuditLog 
} from './types';

export const STUDIES: Study[] = [
  { id: 'CRO-2024-ONK-001', title: 'Phase III Study of Targeted Therapy in NSCLC', protocolId: 'NSCLC-301', phase: 'Phase III', status: 'Active', therapeuticArea: 'Oncology', sponsor: 'BioGenix Solutions', sitesCount: 12, enrolled: 450, target: 450, startDate: '2023-01-15', endDate: '2025-12-20' },
  { id: 'CRO-2024-CRD-002', title: 'Phase II trial of Novel Anti-arrhythmic Agent', protocolId: 'ARR-202', phase: 'Phase II', status: 'Recruiting', therapeuticArea: 'Cardiology', sponsor: 'HeartCore Pharma', sitesCount: 8, enrolled: 85, target: 120, startDate: '2024-03-01', endDate: '2026-06-15' },
  { id: 'CRO-2024-CNS-003', title: 'Phase III trial of DEF-101 in Alzheimer\'s Disease', protocolId: 'ALZ-305', phase: 'Phase III', status: 'Active', therapeuticArea: 'CNS', sponsor: 'NeuroLife Therapeutics', sitesCount: 15, enrolled: 620, target: 800, startDate: '2022-11-10', endDate: '2025-08-30' },
  { id: 'CRO-2024-INF-004', title: 'Phase I Safety of GHI-Vax in Healthy Volunteers', protocolId: 'VAX-101', phase: 'Phase I', status: 'Completed', therapeuticArea: 'Infectious Disease', sponsor: 'GloboVax', sitesCount: 2, enrolled: 24, target: 24, startDate: '2023-05-20', endDate: '2024-01-15' },
  { id: 'CRO-2024-ONK-005', title: 'Phase II Trial of Immuno-Oncology in Melanoma', protocolId: 'MEL-204', phase: 'Phase II', status: 'Recruiting', therapeuticArea: 'Oncology', sponsor: 'BioGenix Solutions', sitesCount: 10, enrolled: 65, target: 100, startDate: '2024-01-10', endDate: '2025-12-15' },
  { id: 'CRO-2024-CRD-006', title: 'Study of JKL-007 for Hypertension Management', protocolId: 'HYP-302', phase: 'Phase III', status: 'On Hold', therapeuticArea: 'Cardiology', sponsor: 'HeartCore Pharma', sitesCount: 14, enrolled: 320, target: 350, startDate: '2023-08-01', endDate: '2025-04-20' },
  { id: 'CRO-2024-CNS-007', title: 'Phase II Study of MNO-Ligand in Epilepsy', protocolId: 'EPI-201', phase: 'Phase II', status: 'Active', therapeuticArea: 'CNS', sponsor: 'NeuroLife Therapeutics', sitesCount: 6, enrolled: 42, target: 60, startDate: '2024-02-15', endDate: '2025-09-10' },
  { id: 'CRO-2024-INF-008', title: 'Phase III Multi-Center Anti-Viral Trial', protocolId: 'VIR-308', phase: 'Phase III', status: 'Recruiting', therapeuticArea: 'Infectious Disease', sponsor: 'GloboVax', sitesCount: 25, enrolled: 1250, target: 2000, startDate: '2024-05-01', endDate: '2026-12-30' },
];

export const SITES: Site[] = [
  { id: 'SITE-001', studyId: 'CRO-2024-ONK-001', hospitalName: 'Mayo Clinic', country: 'USA', piName: 'Dr. Sarah Mitchell', status: 'Active', enrolled: 45, target: 50, irbStatus: 'Approved', lastMonitoringVisit: '2024-10-15' },
  { id: 'SITE-002', studyId: 'CRO-2024-ONK-001', hospitalName: 'Guy\'s Hospital', country: 'UK', piName: 'Dr. David Tennant', status: 'Active', enrolled: 38, target: 40, irbStatus: 'Approved', lastMonitoringVisit: '2024-10-20' },
  { id: 'SITE-003', studyId: 'CRO-2024-CRD-002', hospitalName: 'Berlin Charité', country: 'Germany', piName: 'Dr. Klaus Mueller', status: 'Active', enrolled: 12, target: 20, irbStatus: 'Approved', lastMonitoringVisit: '2024-09-12' },
  { id: 'SITE-004', studyId: 'CRO-2024-CRD-002', hospitalName: 'Tata Memorial', country: 'India', piName: 'Dr. Anjali Rao', status: 'Initiating', enrolled: 0, target: 15, irbStatus: 'Pending', lastMonitoringVisit: 'N/A' },
  { id: 'SITE-005', studyId: 'CRO-2024-CNS-003', hospitalName: 'Tokyo University Hospital', country: 'Japan', piName: 'Dr. Hiroshi Tanaka', status: 'Active', enrolled: 82, target: 100, irbStatus: 'Approved', lastMonitoringVisit: '2024-10-05' },
  { id: 'SITE-006', studyId: 'CRO-2024-CNS-003', hospitalName: 'Hospital das Clínicas', country: 'Brazil', piName: 'Dr. Luiza Silva', status: 'Active', enrolled: 55, target: 80, irbStatus: 'Approved', lastMonitoringVisit: '2024-09-28' },
  { id: 'SITE-007', studyId: 'CRO-2024-ONK-001', hospitalName: 'MD Anderson', country: 'USA', piName: 'Dr. James Chen', status: 'Active', enrolled: 52, target: 50, irbStatus: 'Approved', lastMonitoringVisit: '2024-10-10' },
  { id: 'SITE-008', studyId: 'CRO-2024-ONK-005', hospitalName: 'Memorial Sloan Kettering', country: 'USA', piName: 'Dr. Elena Rossi', status: 'Active', enrolled: 15, target: 25, irbStatus: 'Approved', lastMonitoringVisit: '2024-10-12' },
  { id: 'SITE-009', studyId: 'CRO-2024-INF-008', hospitalName: 'London School of Hygiene', country: 'UK', piName: 'Dr. Mark Spencer', status: 'Active', enrolled: 120, target: 200, irbStatus: 'Approved', lastMonitoringVisit: '2024-10-08' },
];

export const PATIENTS: Patient[] = Array.from({ length: 50 }).map((_, i) => ({
  id: `SUB-${1000 + i}`,
  studyId: STUDIES[i % STUDIES.length].id,
  siteId: SITES[i % SITES.length].id,
  name: `Patient ${i + 1}`,
  age: 35 + (i % 40),
  sex: i % 2 === 0 ? 'Male' : 'Female',
  enrollmentDate: `2024-0${1 + (i % 9)}-${10 + (i % 15)}`,
  status: ['Screening', 'Enrolled', 'Completed', 'Withdrawn', 'Screen Failed'][i % 5] as any,
  lastVisit: `2024-10-${10 + (i % 10)}`,
  nextVisit: `2024-11-${10 + (i % 15)}`,
}));

export const ADVERSE_EVENTS: AdverseEvent[] = [
  { id: 'AE-001', patientId: 'SUB-1000', studyId: 'CRO-2024-ONK-001', term: 'Nausea', severity: 'Mild', relationshipToDrug: 'Possibly Related', onsetDate: '2024-03-12', status: 'Resolved', isSAE: false, regulatoryReporting: 'N/A' },
  { id: 'AE-002', patientId: 'SUB-1001', studyId: 'CRO-2024-ONK-001', term: 'Febrile Neutropenia', severity: 'Severe', relationshipToDrug: 'Related', onsetDate: '2024-06-15', status: 'Follow-up', isSAE: true, regulatoryReporting: 'Reported' },
  { id: 'AE-003', patientId: 'SUB-1005', studyId: 'CRO-2024-CNS-003', term: 'Dizziness', severity: 'Moderate', relationshipToDrug: 'Not Related', onsetDate: '2024-08-20', status: 'Resolved', isSAE: false, regulatoryReporting: 'N/A' },
  { id: 'AE-004', patientId: 'SUB-1010', studyId: 'CRO-2024-INF-008', term: 'Injection Site Pain', severity: 'Mild', relationshipToDrug: 'Related', onsetDate: '2024-09-05', status: 'Resolved', isSAE: false, regulatoryReporting: 'N/A' },
  { id: 'AE-005', patientId: 'SUB-1002', studyId: 'CRO-2024-CRD-002', term: 'Hypertensive Crisis', severity: 'Severe', relationshipToDrug: 'Possibly Related', onsetDate: '2024-10-02', status: 'Recovering', isSAE: true, regulatoryReporting: 'Pending' },
];

export const TMF_DOCUMENTS: TMFDocument[] = [
  { id: 'DOC-001', zone: 'Trial Management', title: 'Study Protocol v3.0', version: '3.0', status: 'Final', uploadDate: '2024-01-10', uploadedBy: 'Alice Johnson' },
  { id: 'DOC-002', zone: 'Regulatory', title: 'FDA Approval Letter', version: '1.0', status: 'Final', uploadDate: '2023-11-20', uploadedBy: 'Bob Smith' },
  { id: 'DOC-003', zone: 'Site Management', title: 'Site Initiation Report - S001', version: '1.0', status: 'Final', uploadDate: '2024-02-15', uploadedBy: 'CRA Charlie' },
  { id: 'DOC-004', zone: 'IRB/IEC', title: 'IRB Annual Renewal', version: '2.0', status: 'Missing', uploadDate: '2024-01-01', expiry: '2024-11-01' },
];

export const IP_INVENTORY: IPInventory[] = [
  { id: 'KIT-9024', studyId: 'CRO-2024-ONK-001', kitType: 'OncoBlast-Z (Vial)', batchNumber: 'B-12345', location: 'Central Depo', status: 'Available', expiryDate: '2025-06-30' },
  { id: 'KIT-9025', studyId: 'CRO-2024-CRD-002', kitType: 'HeartFlow-2 (Tab)', batchNumber: 'B-67890', location: 'SITE-003', status: 'Shipped', expiryDate: '2025-12-31' },
];

export const INVOICES: Invoice[] = [
  { id: 'INV-2024-001', studyId: 'CRO-2024-ONK-001', siteId: 'SITE-001', vendor: 'LabCorp', amount: 15400, status: 'Paid', dueDate: '2024-09-15' },
  { id: 'INV-2024-002', studyId: 'CRO-2024-CNS-003', siteId: 'SITE-005', vendor: 'CRA Solutions', amount: 8200, status: 'Pending', dueDate: '2024-11-05' },
];

export const USERS: User[] = [
  { id: 'USR-001', name: 'Dr. Sarah Mitchell', role: 'Admin', email: 's.mitchell@cro.com', region: 'Global', lastLogin: '2024-10-21 09:12', status: 'Active' },
  { id: 'USR-002', name: 'Michael Scott', role: 'Sponsor', email: 'm.scott@biogenix.com', region: 'NA', lastLogin: '2024-10-20 14:30', status: 'Active' },
  { id: 'USR-003', name: 'Dwight Schrute', role: 'CRA', email: 'd.schrute@cro.com', region: 'EMEA', lastLogin: '2024-10-21 08:45', status: 'Active' },
];

export const AUDIT_LOGS: AuditLog[] = [
  { id: 'LOG-001', userId: 'USR-001', action: 'Document Upload', timestamp: '2024-10-21 10:15', details: 'Uploaded Study Protocol v3.1' },
  { id: 'LOG-002', userId: 'USR-003', action: 'Monitoring Visit Closed', timestamp: '2024-10-21 09:30', details: 'Closed routine visit for SITE-001' },
];

export const MONITORING_VISITS: MonitoringVisit[] = [
  { id: 'VIS-001', studyId: 'CRO-2024-ONK-001', siteId: 'SITE-001', craName: 'Dwight Schrute', visitType: 'Routine', visitDate: '2024-10-15', status: 'Final', findingsCount: 3 },
  { id: 'VIS-002', studyId: 'CRO-2024-CNS-003', siteId: 'SITE-005', craName: 'CRA Charlie', visitType: 'Remote', visitDate: '2024-10-05', status: 'Pending Review', findingsCount: 1 },
];
