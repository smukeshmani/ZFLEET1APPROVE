/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"ZFLEET_APPROVAL/ZFLEET_APPROVAL/test/integration/AllJourneys"
	], function () {
		QUnit.start();
	});
});