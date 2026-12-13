// Passt das von Capacitor erzeugte Android-Projekt an: Symbole, Startbild, Farben, Statusleisten-Höhe, Version, Signatur.
const fs = require("fs"), path = require("path");
const app = path.join(__dirname, "..", "android", "app"), res = path.join(app, "src", "main", "res");
const rd = f => fs.readFileSync(f, "utf8"), wr = (f, s) => fs.writeFileSync(f, s);
const BG = "#2B2F37";

// Symbole
fs.cpSync(path.join(__dirname, "res"), res, { recursive: true });
fs.rmSync(path.join(res, "drawable-v24", "ic_launcher_foreground.xml"), { force: true });
fs.rmSync(path.join(res, "drawable", "ic_launcher_background.xml"), { force: true });
fs.mkdirSync(path.join(res, "values"), { recursive: true });
wr(path.join(res, "values", "ic_launcher_background.xml"), `<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#FFFFFF</color></resources>\n`);

// Startbild: Schiefer mit dem App-Symbol
for (const d of fs.readdirSync(res)) fs.rmSync(path.join(res, d, "splash.png"), { force: true });
wr(path.join(res, "drawable", "splash.xml"), `<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
  <item><color android:color="${BG}"/></item>
  <item android:gravity="center" android:width="120dp" android:height="120dp" android:drawable="@drawable/splash_icon"/>
</layer-list>
`);
let st = rd(path.join(res, "values", "styles.xml"));
st = st.replace('<item name="android:background">@drawable/splash</item>',
  `<item name="android:background">@drawable/splash</item>\n        <item name="windowSplashScreenBackground">${BG}</item>\n        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>`);
st = st.replace('<item name="android:background">@null</item>',
  `<item name="android:background">@null</item>\n        <item name="android:statusBarColor">@android:color/transparent</item>\n        <item name="android:navigationBarColor">${BG}</item>\n        <item name="android:windowBackground">@color/ceh_bg</item>`);
wr(path.join(res, "values", "styles.xml"), st);
wr(path.join(res, "values", "ceh_colors.xml"), `<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ceh_bg">${BG}</color></resources>\n`);

// Höhe der Statusleiste für die Web-App (window.CEHNative.top() in CSS-Pixeln)
const pkg = path.join(app, "src", "main", "java", "de", "lianeh", "cehlernen");
wr(path.join(pkg, "MainActivity.java"), `package de.lianeh.cehlernen;

import android.os.Bundle;
import android.webkit.JavascriptInterface;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        final float dens = getResources().getDisplayMetrics().density;
        int id = getResources().getIdentifier("status_bar_height", "dimen", "android");
        final int px = id > 0 ? getResources().getDimensionPixelSize(id) : 0;
        getBridge().getWebView().addJavascriptInterface(new Object() {
            @JavascriptInterface
            public int top() { return Math.round(px / dens); }
        }, "CEHNative");
    }
}
`);

// Version und Signatur
const bg = path.join(app, "build.gradle");
let g = rd(bg);
const run = parseInt(process.env.BUILD_NUMBER || "1", 10);
g = g.replace(/versionCode \d+/, "versionCode " + run).replace(/versionName "[^"]*"/, `versionName "1.${run}"`);
g = g.replace("    buildTypes {", `    signingConfigs {
        release {
            storeFile file("ceh.jks")
            storePassword System.getenv("CEH_KEY_PASS")
            keyAlias "ceh"
            keyPassword System.getenv("CEH_KEY_PASS")
        }
    }
    buildTypes {`).replace("            minifyEnabled false", "            minifyEnabled false\n            signingConfig signingConfigs.release");
wr(bg, g);
console.log("Android-Projekt angepasst, Version 1." + run);
