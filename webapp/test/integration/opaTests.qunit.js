/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["vitali/sapprueba/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
