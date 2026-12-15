# Quadrotor design calculations

Pre-flight weight, center-of-gravity, thrust and flight-time model for the 250 mm GPS-denied indoor quadrotor (Emax ECO II 2306 2400KV, HQ R42 5.1x4.2x3 props, 4S 1500 mAh). These are predictions from datasheet masses and stated assumptions, not measurements. The measured columns are filled in as parts are weighed and the drone is tested.

- Phase 1: as built for manual flight.
- Phase 2: adds Raspberry Pi 4, LD19 lidar, UBEC and a printed mount.

## Predictions (2026-12-14)

| Quantity | Phase 1 | Phase 2 |
| --- | --- | --- |
| All-up weight | 498 g | 656 g |
| Thrust-to-weight | 8.8 | 6.7 |
| Hover motor output | 34% | 39% |
| Hover current | 6.6 A | 10.6 A |
| Hover flight time | 10.8 min | 6.8 min |
| CG offset (horizontal) | 1.1 mm | 1.8 mm |

The autonomy payload costs roughly 150 g and about 4 minutes of hover time.

## Biggest uncertainties

- Thrust coefficient CT = 0.15 is an assumption; max thrust (1,098 g per motor) needs a thrust-stand test.
- Motor KV uses a measured value for the original ECO 2306; the ECO II may differ.
- Only the motor, prop, ESC, flight controller and battery masses come from spec sheets. Everything else is an estimate until weighed.
- ArduPilot's thrust linearization (`MOT_THST_EXPO`) changes what a logged `MOT_THST_HOVER` means, so compare hover output with care.

## Files

- `weight_budget.csv`: per-component mass and position (fill `measured_g_each` as parts are weighed).
- `inputs.csv`: model inputs and where each came from (fill the measured max thrust once tested).
- `design_model.py`: reproduces the predictions; run `python3 design_model.py`.
- `predicted_vs_measured.csv`: the comparison table, filled in as measurements arrive.

## Update log

| Date | Change |
| --- | --- |
| 2026-12-14 | First version: predictions only, nothing measured yet. |
