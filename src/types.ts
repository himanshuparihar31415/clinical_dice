
export interface Study {
  id: string;
  title: string;
  protocolId: string;
  phase: 'Phase I' | 'Phase II' | 'Phase III' | 'Phase IV';
  status: 'Active' | 'Recruiting' | 'On Hold' | 'Completed';
  therapeuticArea: 'Oncology' | 'Cardiology' | 'CNS' | 'Infectious Disease';
  sponsor: string;
  sitesCount: number;
  enrolled: number;
  target: number;
  startDate: string;
  endDate: string;
}

export interface Patient {
  id: string;
  studyId: string;
  siteId: string;
  name: string;
  age: number;
  sex: 'Male' | 'Female' | 'Other';
  enrollmentDate: string;
  status: 'Screening' | 'Enrolled' | 'Completed' | 'Withdrawn' | 'Screen Failed';
  lastVisit: string;
  nextVisit: string;
}

export interface Site {
  id: string;
  studyId: string;
  hospitalName: string;
  country: string;
  piName: string;
  status: 'Active' | 'Initiating' | 'Closed' | 'On Hold';
  enrolled: number;
  target: number;
  irbStatus: 'Approved' | 'Pending' | 'Expired';
  lastMonitoringVisit: string;
}

export interface MonitoringVisit {
  id: string;
  studyId: string;
  siteId: string;
  craName: string;
  visitType: 'Site Qualification' | 'Site Initiation' | 'Routine' | 'Close-out' | 'Remote';
  visitDate: string;
  status: 'Draft' | 'Final' | 'Pending Review' | 'Scheduled' | 'Completed';
  findingsCount: number;
}

export interface MonitoringFinding {
  id: string;
  visitId: string;
  description: string;
  severity: 'Critical' | 'Major' | 'Minor';
  dueDate: string;
  status: 'Open' | 'Closed';
}

export interface AdverseEvent {
  id: string;
  patientId: string;
  studyId: string;
  term: string;
  severity: 'Mild' | 'Moderate' | 'Severe' | 'Life-threatening';
  relationshipToDrug: 'Not Related' | 'Possibly Related' | 'Related';
  onsetDate: string;
  status: 'Active' | 'Resolved' | 'Fatal' | 'Recovering' | 'Follow-up' | 'Reported';
  isSAE: boolean;
  regulatoryReporting: 'Pending' | 'Reported' | 'N/A';
}

export interface TMFDocument {
  id: string;
  zone: string;
  title: string;
  version: string;
  status: 'Draft' | 'Final' | 'Superseded' | 'Missing' | 'Overdue';
  uploadDate: string;
  uploadedBy?: string;
  expiry?: string;
}

export interface IPInventory {
  id: string;
  studyId: string;
  kitType: string;
  batchNumber: string;
  location: string;
  status: 'Available' | 'Assigned' | 'Shipped' | 'Quarantined';
  expiryDate: string;
}

export interface Invoice {
  id: string;
  studyId: string;
  siteId: string;
  vendor: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Draft';
  dueDate: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  timestamp: string;
  details: string;
}

export interface User {
  id: string;
  name: string;
  role: 'Sponsor' | 'CRA' | 'Data Manager' | 'Site Staff' | 'Biostatistician' | 'Admin';
  email: string;
  region: string;
  lastLogin: string;
  status: 'Active' | 'Inactive';
}
