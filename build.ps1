$ErrorActionPreference='Stop'
$PSNativeCommandUseErrorActionPreference=$true
Set-Location $PSScriptRoot
if(!$env:JAVA_HOME){$env:JAVA_HOME='D:\android-dev\jdk'}
$env:Path="$env:JAVA_HOME\bin;$env:Path"
$sdk=if($env:ANDROID_HOME){$env:ANDROID_HOME}elseif($env:ANDROID_SDK_ROOT){$env:ANDROID_SDK_ROOT}else{'D:\android-dev\sdk'}
$b="$sdk\build-tools\36.0.0"
$jar="$sdk\platforms\android-35\android.jar"
$key=if($env:STUDYNOTE_KEYSTORE_DIR){$env:STUDYNOTE_KEYSTORE_DIR}else{"$HOME\.android\studydock-release"}
New-Item -ItemType Directory -Force $key,out,out/classes | Out-Null
if(!(Test-Path "$key\sign.p12")){
 [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(36)) | Set-Content -Encoding ascii "$key\pass"
 keytool -genkeypair -keystore "$key\sign.p12" -storepass:file "$key\pass" -alias studydock -keyalg RSA -keysize 3072 -validity 10000 -dname "CN=StudyDock"
}
& "$b\aapt2.exe" compile --dir res -o out/res.zip
& "$b\aapt2.exe" link -I $jar --manifest AndroidManifest.xml -A assets -o out/raw.apk out/res.zip
javac -encoding UTF-8 -source 8 -target 8 -classpath $jar -d out/classes MainActivity.java QuarkBridge.java AiBridge.java
jar cf out/code.jar -C out/classes .
& "$b\d8.bat" --lib $jar --min-api 26 --output out out/code.jar
jar uf out/raw.apk -C out classes.dex
& "$b\zipalign.exe" -f 4 out/raw.apk out/aligned.apk
& "$b\apksigner.bat" sign --ks "$key\sign.p12" --ks-pass "file:$key\pass" --out studynote.apk out/aligned.apk
& "$b\apksigner.bat" verify --verbose studynote.apk



