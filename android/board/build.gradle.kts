// The board view (the web app in web/), its native parts, and self-updating.
plugins {
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "app.bookscan.board"
    compileSdk = 35
    defaultConfig { minSdk = 26 }
    // The app packs the web app as it is.
    sourceSets["main"].assets.srcDir("../../web")
    // Stockfish with all cores, if stockfish.sh was run
    sourceSets["main"].assets.srcDir("build/stockfish/assets")
    sourceSets["main"].jniLibs.srcDir("build/stockfish/jni")
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}

dependencies {
    api("androidx.webkit:webkit:1.12.1")
    api("androidx.core:core-ktx:1.15.0")
    api("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.9.0")
}
