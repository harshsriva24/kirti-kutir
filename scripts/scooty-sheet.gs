/**
 * Scooty and car booking alerts, run by Google Apps Script (not by the website).
 *
 * Setup: create a Google Sheet > Extensions > Apps Script > paste this file.
 * Project Settings > Script properties: OWNER_EMAIL, VENDOR_EMAIL (scooty), CAR_VENDOR_EMAIL (keeps them out of the public repo).
 * Deploy > New deployment > Web app, execute as "Me", access "Anyone".
 * Build the site with NEXT_PUBLIC_SCOOTY_ENDPOINT set to the web app address.
 */
var RATES = { "Scooty": 500, "Car with driver": 5000 }; // keep same as content/rides.js

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    var date = /^\d{4}-\d{2}-\d{2}$/;
    if (d.consent !== "yes" || !d.name || !d.place || !/^\+?[0-9 ]{10,15}$/.test(d.phone) ||
        !date.test(d.from) || !date.test(d.to) || d.to < d.from ||
        (d.vehicle !== "Car with driver" && !/^[A-Za-z]{2}[0-9A-Za-z \-]{8,18}$/.test(d.licence))) return reply({ ok: false, error: "invalid" });
    lock.waitLock(10000);
    var cache = CacheService.getScriptCache();
    var count = Number(cache.get("count") || 0);
    if (count >= 20) return reply({ ok: false, error: "busy" }); // spam guard
    cache.put("count", String(count + 1), 3600);
    var safe = function (v) { v = String(v).slice(0, 160); return /^[=+\-@]/.test(v) ? "'" + v : v; };
    var car = d.vehicle === "Car with driver";
    var vehicle = car ? "Car with driver" : "Scooty";
    var id = (car ? "CR-" : "SC-") + Utilities.getUuid().slice(0, 6).toUpperCase();
    var amount = ((Date.parse(d.to) - Date.parse(d.from)) / 86400000 + 1) * RATES[vehicle];
    var licence = car ? "" : String(d.licence).toUpperCase();
    var pay = d.pay === "UPI" ? "UPI (check it arrived)" : "On delivery";
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(
      [new Date(), id, vehicle, safe(d.name), safe(d.phone), d.from, d.to, safe(d.place), "New", car ? "" : "15%", licence, amount, pay]);
    var p = PropertiesService.getScriptProperties();
    var to = [p.getProperty(car ? "CAR_VENDOR_EMAIL" : "VENDOR_EMAIL"), p.getProperty("OWNER_EMAIL")].filter(String).join(",");
    MailApp.sendEmail(to, "New " + vehicle + " booking " + id,
      "Please call the customer to arrange delivery.\n\nName: " + d.name + "\nPhone: " + d.phone +
      "\nFrom: " + d.from + "\nTo: " + d.to + "\nDeliver to: " + d.place + "\nLicence: " + (licence || "-") +
      "\nEstimated amount: Rs " + amount + "\nPayment: " + pay);
    return reply({ ok: true, id: id });
  } catch (err) {
    return reply({ ok: false, error: "failed" });
  } finally {
    lock.releaseLock();
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
