# Add project specific ProGuard rules here.
# You can check out the ProGuard manual at
# http://proguard.sourceforge.net/manual/introduction.html
-keepclassmembers class * {
    @androidx.room.* <methods>;
}
