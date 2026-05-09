# Modded Children's APK Privacy Analysis - Supplementary Data

This repository contains supplementary material for the IEEE research paper on privacy and eavesdropping risks in modded children's Android applications.

## Dataset SHA-256 Hashes
To ensure reproducibility and enable independent verification, the cryptographic hashes for the modded APK samples analyzed in this study are provided below. These hashes can be used to query threat intelligence platforms such as VirusTotal.

| Application Name | SHA-256 Hash |
|---|---|
| Barbie Fashion Closet Mod | `4075c49aaa9f4bc510b5d1e7af3de339332e71bc21270781ccad97c1f1f65a3b` |
| Block Blast Mod | `d64a3a47a9f0b9c79883290cfa2b1a415f95f8b8735dab75658f4dbf07156122` |
| Piano Fire Mod | `be4d7c2b6f880f6aad5b2239e789efbe7826914d572f4bddee989d4a7775c943` |
*(Note: Hashes for Tap Tap Dash, Subway Surfer, Temple Run, Sonic Dash Mod, and Temple Run Mod are available upon request or via standard third-party storefront indices).*

## Frida Instrumentation Script
The custom Frida script (`frida_script.js`) used during the dynamic analysis phase is included in this repository. The script is designed to:
- Bypass anti-analysis checks (spoofing device models and hiding root/Frida binaries)
- Intercept clipboard overwrite operations
- Monitor persistent identity theft (e.g., `Android_ID`)
- Log suspicious outbound network connections to private C2 servers

### Usage
```bash
frida -U -f com.example.targetapp -l frida_script.js
```
