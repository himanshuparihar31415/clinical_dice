import express from 'express';
import studiesRouter from './routes/studies.js';
import patientsRouter from './routes/patients.js';
import sitesRouter from './routes/sites.js';
import monitoringRouter from './routes/monitoring.js';
import adverseEventsRouter from './routes/adverseEvents.js';
import tmfDocumentsRouter from './routes/tmfDocuments.js';
import ipInventoryRouter from './routes/ipInventory.js';
import invoicesRouter from './routes/invoices.js';
import usersRouter from './routes/users.js';
import auditLogsRouter from './routes/auditLogs.js';

const app = express();
const PORT = 3001;

app.use(express.json());
app.use((_, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.use('/api/studies', studiesRouter);
app.use('/api/patients', patientsRouter);
app.use('/api/sites', sitesRouter);
app.use('/api/monitoring-visits', monitoringRouter);
app.use('/api/adverse-events', adverseEventsRouter);
app.use('/api/tmf-documents', tmfDocumentsRouter);
app.use('/api/ip-inventory', ipInventoryRouter);
app.use('/api/invoices', invoicesRouter);
app.use('/api/users', usersRouter);
app.use('/api/audit-logs', auditLogsRouter);

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
