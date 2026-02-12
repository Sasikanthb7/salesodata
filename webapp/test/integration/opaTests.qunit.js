/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["com/sales/salesodata/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
