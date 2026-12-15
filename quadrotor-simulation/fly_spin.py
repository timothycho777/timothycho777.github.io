#!/usr/bin/env python3
"""Arm, take off to 2 m, spin 360 degrees slowly, land. Simulator only."""
import threading, time
from pymavlink import mavutil

CONN = "udpin:127.0.0.1:14551"   # the spare MAVProxy output port
ALT = 2.0                        # metres
YAW_RATE = 20                    # deg/s
GCS = mavutil.mavlink.MAV_TYPE_GCS
ARMED = mavutil.mavlink.MAV_MODE_FLAG_SAFETY_ARMED

m = mavutil.mavlink_connection(CONN)
print("Waiting for the vehicle...")
while m.wait_heartbeat().type == GCS:
    pass
sysid, compid = m.target_system, m.target_component
print(f"Connected to system {sysid}")
m.mav.request_data_stream_send(sysid, compid,
                               mavutil.mavlink.MAV_DATA_STREAM_ALL, 4, 1)

state = {"armed": False, "alt": 0.0}

def reader():
    while True:
        msg = m.recv_match(blocking=True, timeout=1)
        if msg is None:
            continue
        t = msg.get_type()
        if t == "HEARTBEAT" and msg.get_srcSystem() == sysid and msg.type != GCS:
            state["armed"] = bool(msg.base_mode & ARMED)
        elif t == "GLOBAL_POSITION_INT":
            state["alt"] = msg.relative_alt / 1000.0
        elif t == "STATUSTEXT":
            print("  AP:", msg.text)

def rc_keepalive():
    # Same job MAVProxy's "rc" command did: neutral sticks, throttle low.
    while True:
        m.mav.rc_channels_override_send(sysid, compid, 1500, 1500, 1000, 1500,
                                        0, 0, 0, 0)
        time.sleep(0.2)

threading.Thread(target=reader, daemon=True).start()
threading.Thread(target=rc_keepalive, daemon=True).start()

def set_mode(name):
    m.set_mode(m.mode_mapping()[name])

m.param_set_send("DISARM_DELAY", 0)
time.sleep(1)
set_mode("GUIDED")
time.sleep(1)

print("Arming...")
while not state["armed"]:
    m.mav.command_long_send(sysid, compid,
        mavutil.mavlink.MAV_CMD_COMPONENT_ARM_DISARM, 0, 1, 0, 0, 0, 0, 0, 0)
    time.sleep(2)
print("Armed. Taking off.")
m.mav.command_long_send(sysid, compid,
    mavutil.mavlink.MAV_CMD_NAV_TAKEOFF, 0, 0, 0, 0, 0, 0, 0, ALT)

t0 = time.time()
while state["alt"] < ALT * 0.95 and time.time() - t0 < 40:
    time.sleep(0.5)
print(f"Altitude {state['alt']:.1f} m")

for i in range(4):               # 4 x 90 degrees = one slow full turn
    print(f"Yaw step {i+1}/4")
    m.mav.command_long_send(sysid, compid,
        mavutil.mavlink.MAV_CMD_CONDITION_YAW, 0, 90, YAW_RATE, 1, 1, 0, 0, 0)
    time.sleep(90 / YAW_RATE + 1.5)

print("Landing.")
set_mode("LAND")
t0 = time.time()
while state["armed"] and time.time() - t0 < 60:
    time.sleep(0.5)
print("Done.")
