const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

// New Dashboard Endpoints
router.get('/sales-summary', reportController.getSalesSummary);
router.get('/inventory-value', reportController.getInventoryValue);
router.get('/sales-by-user', reportController.getSalesByUser); // Uses collector_id
router.get('/collector-performance', reportController.getCollectorPerformance);
router.get('/collector-performance/export', reportController.exportCollectorPerformanceXLS);
router.get('/top-products', reportController.getTopProducts); // Placeholder
router.get('/sales-chart', reportController.getSalesChart);

// Legacy (still kept if needed for other parts, but page uses new ones)
router.get('/dashboard', reportController.getDashboardStats);
// router.get('/history', reportController.getDetailedHistory); // Removed as not in controller

// Cable TV Specific Reports
router.get('/cable-stats', reportController.getCableStats);
router.get('/daily-closing', reportController.getDailyClosing);
router.post('/daily-closings', reportController.saveDailyClosing);
router.get('/daily-closings', reportController.getSavedDailyClosings);
router.get('/daily-closings/:id', reportController.getSavedDailyClosingById);
router.get('/audit-logs', reportController.getAuditLogs);
router.get('/daily-details', reportController.getDailyDetails);
router.get('/daily-details/export', reportController.exportDailyDetailsXLS);

// Operational Reports (Movements & Orders)
router.get('/movements', reportController.getMovementsReport);
router.get('/orders', reportController.getServiceOrdersReport);
router.get('/orders/export', reportController.exportServiceOrdersXLS);

// Facturas por Cobrador — búsqueda avanzada paginada
router.get('/invoices-by-collector', reportController.getInvoicesByCollector);

module.exports = router;
