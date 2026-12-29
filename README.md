# PXL Alloy EQ

[Listen to the five-pass demo](https://tomislavrupic.github.io/PXL-Alloy-EQ/) · [Download for Apple Silicon](https://github.com/tomislavrupic/PXL-Alloy-EQ/releases/download/v0.2.2/PXL-Alloy-EQ-0.2.2-Apple-Silicon.dmg) · [Release notes and checksum](https://github.com/tomislavrupic/PXL-Alloy-EQ/releases/tag/v0.2.2)

Shape the attack and sustain of a sound independently. Six dynamic bands can target transients, tonal content or both. Double-click a trace in Split to create a band. Use Auto or set threshold, ratio, attack and release by hand.

![PXL Alloy EQ showing the transient and tonal layers together](media/Split-Focus-Dark.png)

## Installation

Version 0.2.2 includes AUv2 and VST3 for Apple Silicon running macOS 12 or later. Download the signed, Apple-notarized disk image from Releases. The repository archive contains the website only.

1. Quit your DAW. If upgrading, back up any previous copy outside the plug-in folders.
2. Open the disk image. In Finder press Shift-Command-G, paste the folder for your format and press Return. Create the final folder if needed.
3. Copy one or both plug-ins to the corresponding folders.

| Plug-in | User folder |
| --- | --- |
| PXL Alloy EQ.component | `~/Library/Audio/Plug-Ins/Components/` |
| PXL Alloy EQ.vst3 | `~/Library/Audio/Plug-Ins/VST3/` |

Eject the disk, reopen the host and rescan plug-ins if necessary. Look for **PXL Alloy EQ** under Pixel Records. The disk image includes a [user guide](Guide.md) and third-party notices.

## First listen

Load **Split Focus** on a drum loop. Solo the transient layer, then the tonal layer. Switch Solo off before bouncing. Try **Soften Attack** for the initial edge or **Tame the Ring** for a resonant decay near 246 Hz.

In **Masking**, route a second track to the analysis sidechain. The dashed curve estimates competition before processing. Orange shows the estimate after processing. Check both tracks together by ear.

Low and high cuts reach 96 dB/oct. The Iron, Diode and Bus circuits precede both cuts. Fixed latency is 1,117 samples, about 23.3 ms at 48 kHz.

Pixel Records · Šibenik, Croatia
