# PXL Alloy EQ

[Compare Dry, Bass Core and Full](https://tomislavrupic.github.io/PXL-Alloy-EQ/#bass-core) · [Download for Apple Silicon](https://github.com/tomislavrupic/PXL-Alloy-EQ/releases/download/v0.3.0/PXL-Alloy-EQ-0.3.0-Apple-Silicon.dmg) · [Release notes and checksum](https://github.com/tomislavrupic/PXL-Alloy-EQ/releases/tag/v0.3.0)

**New in 0.3.0** · Send any of six bands through Analog Core. Start with **Bass Core** to drive the low end through Iron at 160 Hz, with the EQ gain flat. Choose Tonal for the sustain or Transient for the attack. The strip above the graph shows what reaches the circuit.

Shape the attack and sustain of a sound independently. Six dynamic bands can target transients, tonal content or both. Double-click a trace in Split to create a band. Use Auto or set threshold, ratio, attack and release by hand.

![PXL Alloy EQ showing band 1 routed to Iron in the Bass Core preset](media/Bass-Core-Dark.png)

## Installation

Version 0.3.0 includes AUv2 and VST3 for Apple Silicon running macOS 12 or later. Download the signed, Apple-notarized disk image from Releases. The repository archive contains the website only.

1. Quit your DAW. If upgrading, back up any previous copy outside the plug-in folders.
2. Open the disk image. In Finder press Shift-Command-G, paste the folder for your format and press Return. Create the final folder if needed.
3. Copy one or both plug-ins to the corresponding folders.

| Plug-in | User folder |
| --- | --- |
| PXL Alloy EQ.component | `~/Library/Audio/Plug-Ins/Components/` |
| PXL Alloy EQ.vst3 | `~/Library/Audio/Plug-Ins/VST3/` |

Eject the disk, reopen the host and rescan plug-ins if necessary. Look for **PXL Alloy EQ** under Pixel Records. The disk image includes a [user guide](Guide.md) and third-party notices.

## First listen

[Listen to Mirror Patch](https://tomislavrupic.github.io/PXL-Alloy-EQ/#bass-core) with the same four bars dry, through Bass Core and through Full. The examples are matched to within 0.01 LUFS. All enabled sends share one circuit. Bass saturation can generate harmonics above the selected range. Older sessions open in Full mode. Save a copy before upgrading.

Load **Split Focus** on a drum loop. Solo the transient layer, then the tonal layer. Switch Solo off before bouncing. Try **Soften Attack** for the initial edge or **Tame the Ring** for a resonant decay near 246 Hz.

In **Masking**, route a second track to the analysis sidechain. The dashed curve estimates competition before processing. Orange shows the estimate after processing. Check both tracks together by ear.

Low and high cuts reach 96 dB/oct. The Iron, Diode and Bus circuits precede both cuts. Fixed latency is 1,117 samples, about 23.3 ms at 48 kHz.

Pixel Records · Šibenik, Croatia
