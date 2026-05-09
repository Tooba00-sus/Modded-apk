Java.perform(function () {
    // Spoofing device as a real Google Pixel 6 Pro
    var Build = Java.use("android.os.Build");
    Build.MODEL.value = "Pixel 6 Pro";
    console.log("[BYPASS] Spoofing device...");

    // Hiding forensic files (su, magisk, frida)
    var File = Java.use("java.io.File");
    File.exists.implementation = function () {
        var path = this.getAbsolutePath();
        if (path.includes("su") || path.includes("frida")) {
            console.log("[BYPASS] Hiding file: " + path);
            return false;
        }
        return this.exists();
    };

    // Monitoring Clipboard
    var ClipboardManager = Java.use("android.content.ClipboardManager");
    ClipboardManager.setPrimaryClip.implementation = function (clipData) {
        console.log("[CLIPBOARD_ALERT] App is OVERWRITING your Clipboard data!");
        return this.setPrimaryClip(clipData);
    };

    // Monitoring Identity Theft
    var Secure = Java.use('android.provider.Settings$Secure');
    Secure.getString.implementation = function (cr, name) {
        if (name === 'android_id') {
            console.log("[ID_ALERT] App stole Android_ID!");
        }
        return this.getString(cr, name);
    };

    // Monitoring Suspicious Network Activity
    var URL = Java.use('java.net.URL');
    URL.$init.overload('java.lang.String').implementation = function (url) {
        if (!url.includes("google") && !url.includes("facebook")) {
            console.log("[NET_ALERT] SUSPICIOUS OUTBOUND DATA: " + url);
        }
        return this.$init(url);
    };
    // Monitoring Audio/Microphone Access
    var AudioRecord = Java.use("android.media.AudioRecord");
    AudioRecord.startRecording.overload().implementation = function () {
        console.log("[MIC_ALERT] App started recording audio via AudioRecord!");
        return this.startRecording();
    };

    var MediaRecorder = Java.use("android.media.MediaRecorder");
    MediaRecorder.start.implementation = function () {
        console.log("[MIC_ALERT] App started recording audio/video via MediaRecorder!");
        return this.start();
    };

    // Monitoring Location Tracking
    var LocationManager = Java.use("android.location.LocationManager");
    LocationManager.getLastKnownLocation.implementation = function (provider) {
        console.log("[LOCATION_ALERT] App accessed last known location! Provider: " + provider);
        return this.getLastKnownLocation(provider);
    };

    LocationManager.requestLocationUpdates.overload('java.lang.String', 'long', 'float', 'android.location.LocationListener').implementation = function (provider, minTime, minDistance, listener) {
        console.log("[LOCATION_ALERT] App requested live location updates! Provider: " + provider);
        return this.requestLocationUpdates(provider, minTime, minDistance, listener);
    };
});
