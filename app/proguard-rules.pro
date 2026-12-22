# Safe R8 / ProGuard rules for ilm Grid prep (WebView + Kotlin)
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod,JavascriptInterface

# Keep MainActivity & Android JS bridge methods called from WebView HTML/JS
-keep class com.techieverse.ilmgridprep.MainActivity { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepclassmembers class com.techieverse.ilmgridprep.MainActivity$* {
    @android.webkit.JavascriptInterface <methods>;
    <methods>;
}

# Preserve WebView / Chromium callbacks
-keepclassmembers class * extends android.webkit.WebViewClient { *; }
-keepclassmembers class * extends android.webkit.WebChromeClient { *; }
