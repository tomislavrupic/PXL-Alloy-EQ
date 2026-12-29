# PXL Alloy EQ 0.3.0

A six-band dynamic EQ for Apple Silicon Macs running macOS 12 or later. This release includes AUv2 and VST3 plug-ins with PXL Analog Core 0.11.0.

## Put Analog Core on the bass

1. Load **Bass Core**. Band 1 is a 160 Hz low shelf at 0 dB. It sends low frequencies to Iron at +14 dB Drive, 65% Memory and 55% Colour. Listen with Colour at zero and bring it back up. The flat EQ line lets you hear the circuit without a separate bass boost.
2. Move band 1 horizontally to change how much of the low end goes through Iron. The coloured strip above the graph shows the selected spectral regions even at zero EQ gain. The upper half shows transients, the lower half shows tonal material. Fading edges indicate the transition. Choose **Tonal** to keep more of a kick's attack clean, or **Transient** to drive just the hit.
3. On any preset, click a number under **Analog Core** to send that band. This switches to **Bands**, selects and enables the band and brings Colour up to 35% if it was at zero. Click a lit number again to disconnect just that send. Other EQ bands keep working. If no enabled band is routed, Bands leaves the EQ output clean.
4. **Full** sends the entire EQ output through the circuit. Return to **Bands** to recall the assignments. Outlined numbers show saved, inactive sends. Powering a band off preserves its assignment. Removing it with × or drawing a new band in its slot clears the assignment.

All six sends share one circuit, Drive, Texture and Colour. Bells use frequency and Q to select a region. Shelves take one side of the corner and Q adjusts the transition. Overlapping regions feed the circuit once per layer. Different regions can interact in the circuit. New bass harmonics can extend into the mids or highs.

## Try it on a drum bus

1. Load **Split Focus** and open **Split**. Orange shows the attack and blue shows the tonal body on the same full-height grid. Move over the plot to compare both spectral levels at one frequency.
2. Click **History** to overlay two seconds of activity behind the curves. The top is newest. Hover for elapsed time. Click **Hold** to freeze both layers, then **Pre** or **Post** to compare the same moment before and after the six bands. Audio and Core lighting continue while held.
3. Double-click the orange spectrum to soften an attack or the blue spectrum to reduce a ring. A bright history spot can also target the dominant layer. Hover to check the target first. Alloy adds an Auto bell with zero static gain and up to 6 dB of reduction. Empty space adds a band for Both, with the vertical position setting gain. Release Hold to see subsequent changes.
4. Click **Transient** or **Tonal** under **Solo Layer** to listen to what you are shaping. Click it again to return to the mix. Solo still passes through the common colour, cuts and output stage. Solo clears on preset change or closing the editor. It is excluded from session recall and host-declared offline renders.
5. For a simpler starting point, **Soften Attack** targets the transient highs above 3.8 kHz. **Tame the Ring** works on tonal energy around 246 Hz. **Six Band Lift** uses all six bands. **Clean Slate**, the default, starts flat with Colour at zero.

## Hear it before installing

[Compare Dry, Bass Core and Full on Mirror Patch](https://tomislavrupic.github.io/PXL-Alloy-EQ/#bass-core). The same four bars repeat three times at matched loudness. Listen to the weight of the bass, then follow the top of the percussion as the circuit switches to Full.

| Start | Routing |
| --- | --- |
| 0 s | Dry recording |
| 7.56 s | Bass Core with a 160 Hz shelf, Iron, +14 dB Drive and 55% Colour |
| 15.11 s | Full range with the same circuit settings |

In the [Split listening demo](https://tomislavrupic.github.io/PXL-Alloy-EQ/#listen), play all five examples. Each pass uses the same three synthetic metal strikes and the same playback gain. Compare the sharp edge of the first hit with the pitched tail.

| Start | Pass | What to listen for |
| --- | --- | --- |
| 0 s | Bypass | Original strikes |
| 2 s | Transient solo | Initial tick and rattling edge |
| 4 s | Tonal solo | Body and ringing decay |
| 6 s | Soften Attack | The high attack drops 9.25 dB while the measured ring stays within 0.01 dB of dry |
| 8 s | Tame the Ring | The ring drops 8.77 dB while the measured high attack stays within 0.01 dB of dry |

These measurements apply to the test signal. Attack is measured from 6–14 kHz in the first 20 ms, and the ring at 246 Hz from 100–300 ms. The WAV uses 48 kHz mono 24-bit PCM with the plug-in delay removed.

## Edit from the plot

- Double-click empty space on the EQ plot to create an Auto bell for **Both** layers. The vertical position sets static gain. Above zero it starts with +6 dB of dynamic range, otherwise −6 dB. The first free slot is used. Double-click a node to disable it and free its slot.
- Drag a numbered node to change frequency and gain. Use the wheel over it to adjust Q. Hold Shift for finer moves. Select one of the six tabs to edit a band. The power button toggles it while retaining settings. The × button resets its slot.
- Drag controls or click an editable value to type. Frequencies accept 8200, 8.2k or 8.2 kHz. Press Return to commit, Escape to cancel. Double-click a dial to reset it. Keyboard controls include Tab, arrows, Shift for finer steps, Home for the default and Return for entry.
- Each band can be a bell, low shelf or high shelf, from 20 Hz to 20 kHz with Q from 0.25 to 16. **Both** applies one gain change to the two layers. **Transient** and **Tonal** isolate the selected layer for both detection and filtering. Static gain is ±15 dB. The total requested gain per band is capped at ±24 dB. High shelf Q can create strong resonances. Watch the output peaks as there is no limiter.
- The left axis reads EQ gain. The solid response includes the cuts and current band movement, excluding colour and output trim. When the two layers have different settings, orange and blue show their individual responses. The dashed line shows the selected band's full dynamic reach in isolation. Nodes stay at the static gain.
- The right axis reads spectral level in dBFS. **EQ** compares the input in grey with final output in blue. **Split** compares the separated layer signals either side of the bands, before the common circuit, cuts and output. **Analysis** toggles the live display.

## Dynamics

**Static** uses gain alone. **Manual** lets you set threshold (−72 to 0 dBFS), ratio (1:1 to 20:1), attack (0.1–200 ms) and release (5–2,000 ms). The horizontal meter shows the detector level with a white threshold line. **Move** shows the current dynamic gain in dB.

Each detector listens to the original selected material through a band-pass, low-pass or high-pass filter according to shape. It takes the higher channel peak with a 10 ms decay. Above threshold, a 4:1 ratio requests 3 dB of movement for every 4 dB over threshold. **Dyn Range** sets the direction and maximum, from −18 dB for attenuation to +18 dB for boost. A ratio of 1:1 or range of zero gives no dynamic movement.

**Auto** uses the following factory settings. You still control the range. Returning to Manual restores your manual values.

| Target | Threshold | Ratio | Attack / release at 180 Hz and above | Attack / release below 180 Hz |
| --- | --- | --- | --- | --- |
| Both | −30 dBFS | 2.5:1 | 5 / 95 ms | 12 / 160 ms |
| Transient | −36 dBFS | 4:1 | 0.4 / 35 ms | 1.5 / 65 ms |
| Tonal | −34 dBFS | 3:1 | 16 / 180 ms | 28 / 270 ms |

## Find masking between tracks

1. Insert Alloy on the track you want to change. In the host, route one other track or group to its optional mono or stereo sidechain input. Play both together and open **Masking**. Keep the reference at a representative mix level. The sidechain feeds analysis only. The six dynamic detectors follow the main track.
2. The EQ, reference (purple), input (grey) and output (blue) share one full-height frequency grid. A dashed cream line shows estimated masking before processing. The orange shading shows masking after processing. Higher contours mean more competition. Hover to read both scores on a 0–1 scale in the legend. Move off the plot to see the frequency with the highest post-processing risk.
3. **Reference masks Alloy** highlights where the main track might be obscured. Double-click the shaded area to start a +5 dB Auto bell. Switch to **Alloy masks reference** to find where the main track might cover the reference. Double-click the shading for a −6 dB Auto bell. Both start at zero static gain with Q 2. Select **Tonal** to make room in a sustain or **Transient** to address a competing attack. Double-click outside the shading to set the gain yourself. With no reference, the entire grid remains available for regular EQ edits.
4. Match playback levels, return to the mix and compare with **Active**. Changing the output trim also changes masking estimates. A lower score can simply mean a sound got quieter.

The model estimates simultaneous masking on a Bark frequency scale with a hearing threshold, level-dependent asymmetric spread and an allowance for components already obscured within the same track. It assumes 0 dBFS corresponds to 96 dB SPL. The 0–1 score is a relative indicator. It cannot measure audibility for your speakers, ears or room. No reference signal means no risk curve.

## Sound-reactive Core

The copper highlights follow transient peaks. Sustained energy feeds the slower inner glow. The shape inside the ring responds to the output waveform. Drive and Colour influence the movement. Clean and Iron use ice blue, Diode uses amber and Bus uses violet. The lights are an interpretation of the signal, so use the IN and OUT meters for levels.

Click the coil to toggle motion independently of the spectrum. Motion stops in bypass and fades out in silence. Sessions remember both the motion and History switches. In the Analog Core video on the website, the same three metal strikes run through Iron, Diode and Bus for two seconds each. The preview uses native editor frames at 30 fps, +10 dB drive and 65% Colour.

## Colour, cuts and latency

The stereo split uses 1,024-sample Hann windows with a 256-sample hop and a shared time-frequency mask. The tonal layer is the delayed original minus the estimated transient. The unprocessed layers sum back to the original. Fast tonal onsets, dense percussion and overlapping sounds can leak between layers. Use Solo to check the particular source. Live spectra use 8,192-point transforms and the history uses 2,048-point transforms.

The six bands feed the two layers back into one signal. **Colour** blends the common Analog Core circuit with the time-aligned EQ signal. **Drive** sets circuit input. **Iron** uses transformer hysteresis controlled by Memory. **Diode** uses Bias for asymmetry. **Bus** adds stereo-linked supply sag and transformer memory. **4× / 8×** changes circuit oversampling. The coil illustration and reduced circuit models are interpretive.

**Bands** reuses the same 1,024-sample analysis window to isolate the chosen frequencies on each layer. The selected signal follows the same EQ coefficients as the full mix. Only the difference between the processed and time-aligned clean send is added to the mix. Full and Bands crossfade over 8 ms. Band switching also follows the overlapping analysis windows. Width is limited by the analysis resolution, about 47 Hz per bin at 48 kHz. Expect some overlap near a boundary, especially for very narrow bass bells. The strip shows the intended input weighting. It does not measure harmonic output.

Both cuts follow Colour to catch harmonics generated by the circuit. Click **Low Cut** or **High Cut** to enable it. Drag a red diamond to set its corner, double-click to turn it off. Low Cut spans 12–1,200 Hz and High Cut 1,000–24,000 Hz. An asterisk marks a frequency limited to 49% of the sample rate. Each minimum-phase Butterworth filter offers 12, 24, 48 or 96 dB/oct with an isolated corner of −3.01 dB. The steepest settings can rotate phase and ring. High-frequency slopes steepen near Nyquist.

**Output** trims the final signal. **Active** switches to latency-matched bypass. The fixed delay at either quality is **1,117 samples**, including 1,024 for separation and 93 for the circuit. At 48 kHz this is 23.27 ms. Allow for this when monitoring live.

## Install and recall

Quit the host first. Open the disk image and copy one or both plug-ins in Finder. See Install.txt for instructions.

- VST3 goes in `~/Library/Audio/Plug-Ins/VST3/PXL Alloy EQ.vst3`.
- AU goes in `~/Library/Audio/Plug-Ins/Components/PXL Alloy EQ.component`.

Reopen the host, rescan if necessary and search for **PXL Alloy EQ** under Pixel Records. Both bundles are Developer ID signed. No network service or external artwork files are needed.

Version 0.3.0 keeps the plug-in IDs and all 85 existing parameters from 0.2.2. It appends **Band Core Routing** and **B1 Core** through **B6 Core** for host automation. Older presets and 0.1 and 0.2 session states load in Full mode with all sends off. Saved 0.1.0 parameter chunks also migrate with dynamics off. The first four bands retain legacy host names. Their frequency ranges and the shelf Q ranges are wider than in 0.1.0, so check existing normalized host automation before resaving a session. Keep the old bundles outside the plug-in folders and save a copy of the session before upgrading. Older builds cannot read the new state format. The standalone Analog Core insert is separate.

See Licenses for the JUCE, VST3 and Unbounded notices.
