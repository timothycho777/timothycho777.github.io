# Quadrotor bring-up log

Dated record of bringing up the real 250 mm quadrotor (props off, bench supply, then LiPo). Nothing here is flight data. A first short manual flight was filmed on 2026-12-19 (entry at the bottom); its flight log has not been analysed.

## Files

- `quadrotor_2026-12-15.param`: full ArduPilot parameter backup (1,079 parameters, ArduCopter V4.7.3) saved at the end of the 2026-12-15 bench bring-up.
- `rpm_unloaded_2026-12-15.csv`: unloaded ESC RPM readings at fixed throttle, all four motors, with the bench-supply current limit and a validity flag.

## 2026-12-15: bench bring-up (props off, Wanptek supply at 14.8 V)

| Step | Result |
|---|---|
| First power-up, 1 A limit | No smoke, sparks or heat. Idle draw 0.08 A. |
| Motors beeping | `FRAME_CLASS` was 0 and all `SERVOn_FUNCTION` were 0, so no motor signal. Set `FRAME_CLASS` 1, `MOT_PWM_TYPE` 6 (DShot600). |
| Motor order | Mission Planner motor test letters follow ArduPilot test order, not motor numbers. Remapped in software: `SERVO1..4_FUNCTION` = 36, 33, 35, 34. |
| Calibrations | Six-position accelerometer and level calibration done. Compass disabled (no compass on this board). |
| Radio | RP2 V2 ELRS receiver soldered and bound. Sticks 988 to 2011. SA arms, SB flight modes, SD emergency motor stop. |
| Motor directions | All four spun counter-clockwise at first. `SERVO_BLH_RVMASK` did not change them, so two phase wires were swapped on the back-right and front-left motors. Directions now match Quad X. |
| Failsafe tests | Radio failsafe disarmed and armed, and emergency stop, all behaved as expected. |
| Telemetry | CRSF link 100 Hz, telemetry about 220 Hz. |

## 2026-12-15: unloaded RPM comparison

ESC telemetry RPM for each motor at fixed throttle, no props. Valid levels only (the bench supply stayed out of current limit):

| Throttle | Mean RPM | Spread, slowest to fastest | Supply limit |
|---|---|---|---|
| 5% | 2229 | 1.1% | 3 A |
| 10% | 3988 | 1.8% | 3 A |
| 25% | 9153 | 1.3% | 3 A |
| 50% | 17316 | 1.7% | 5 A |
| 75% | 26263 | 2.1% | 8 A |

- All four motors matched within about 2.1% at every valid level, and no single motor was consistently the slowest.
- Two readings (50% at 3 A, 75% at 5 A) are in the CSV marked invalid: the supply hit its current limit, the ESC voltage collapsed (5.4 V and 8.3 V), and RPM fell below lower-throttle readings. They are excluded from the table.
- ESC-reported current stayed flat at about 66 to 74 from 5% to 75%, so it is a sensor offset, not motor current. Not used.
- ESC voltage read about 0.5 V below the flight controller's reading; to be checked against a multimeter during the battery smoke test.

## Known open items before the first props-on test

- Battery-powered smoke test with a real LiPo (props off).
- Set `BATT_CAPACITY` to 1500 (file shows the 3300 default) and check `BATT_AMP_PERVLT` and `BATT_VOLT_MULT` against measurements.
- LiPo bag, straps.
- Height sensing: see the 2026-12-17 entry below (external barometer removed).
- Re-check the faint crackle heard on motor B during an early motor test at the first props-on test.

## 2026-12-17: external barometer removed, MTF-01 planned

- A HiLetgo GY-63 (MS5611) barometer was wired to the flight controller's SDA and SCL pads (3.3 V, GND). Continuity on all four wires, 3.3 V at the module and at the pads, and the module LED all checked out. `BARO_PROBE_EXT` = 4 and then 8191, with `BARO_PRIMARY` = 1 and full power cycles, still left `press_abs` and `press_abs2` at 0, so ArduPilot never detected it. The root cause was not found (the module alone was not tested on a Raspberry Pi). It was removed from the drone on 2026-12-17.
- Decision: use a MicoAir MTF-01 (optical flow plus 8 m rangefinder) for height and position sensing instead. It is not needed until the indoor-hover gate. It would use UART3. Whether ArduPilot arms and runs AltHold with a rangefinder as the only height source and no barometer is not yet verified.
- First flights need no height sensor: Stabilize mode only, tethered, guards on, short hops of about 10 cm.

## 2026-12-17 (night): first LiPo connection, props off

- A CNHL 1500 mAh 4S pack (15.26 V on the multimeter, about storage level) was connected to the drone for a few seconds in a LiPo bag, props off. No smoke, smell or heat. 15.25 V at the ESC battery pads. The ISDT 608PD would not charge the pack (it did not detect the balance lead), so the pack was used as received; charging is unresolved.
- Mission Planner first showed `Bat1` 0.00 V and no ESC telemetry. `BATT_MONITOR` 4, `BATT_VOLT_PIN` 11, `BATT_VOLT_MULT` 11 and `BATT_CURR_PIN` 13 were unchanged, the ESC-to-FC VBAT wire beeped, and 15.2 V reached the FC's VCC pin. `BARO_PROBE_EXT` was still 8191 from the barometer debugging, and the HUD showed "Config Error: Baro: unable to calibrate". After setting it back to its default and power cycling, the readings returned. The mechanism is not known; lesson: revert debug parameters when a debug attempt ends.
- After the fix: HUD 15.2874 V against 15.25 V on the multimeter, so `BATT_VOLT_MULT` stays 11. ESC voltages 14.79, 14.86, 14.86 and 14.86 V (about 0.4 V below the HUD), idle ESC temperatures 32, 29, 25 and 37 C. ESC current stayed a flat offset (72.2 to 72.4) and is not real motor current. `BATT_CAPACITY` set to 1500.
- Brief motor spin on the pack, props off (user-reported): little voltage sag, ESCs, motors and XT60 stayed cool. RPM was not recorded.
- Still open: charge the pack properly, weigh the build, write the pre-flight checklist, choose and tether a flight space. Props stay off until those are done.
- Video (sound removed): `videos/quadrotor-arm-test-2026-12-17.mp4`, the quadrotor armed from the SA switch on a LiPo with propellers fitted and guards on, held in the hand. Not a flight. The controller disarmed itself after roughly 10 s with the throttle at zero, most likely the default auto-disarm (`DISARM_DELAY`), to be confirmed in the log. The user also reported the left (throttle) stick seemed not to respond; under investigation, props off.

## 2026-12-19: landing legs fitted and first short manual flight (video)

- The four landing legs (designed 2026-12-18, 47 mm tall, leaned 15 degrees from vertical, 13.8 g total slicer estimate, printed in PLA) are fitted, and the battery hangs under the frame (photo: `images/quadrotor-on-landing-legs-2026-12-18.jpg`). Printed clearance and leg mass have not been measured yet.
- Video (sound removed): `videos/quadrotor-first-flight-2026-12-19.mp4`. A few seconds, flown by hand from the transmitter in a room. It rose off the floor and crossed the room, and was landed early because it was not clear where it would go. Filmed low and handheld, so it shows no usable height, drift or vibration data. This is a first brief flight, not a hover test; no altitude or position hold was used.
- Not yet done: review the DataFlash log from the flight (vibration, drift direction), redo the level calibration if it drifts, confirm the pack was charged, weigh the build.

