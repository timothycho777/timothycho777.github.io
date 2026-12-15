#!/usr/bin/env python3
"""Fly a planned route through the maze. Simulator only.
Usage: python3 ~/fly_maze.py test|exit|tour"""
import sys, math, threading, time
from pymavlink import mavutil

SPAWN_X, SPAWN_Y = 0.0, 0.0      # where the drone starts in the Gazebo world (m)
ALT = 2.0                        # cruise altitude (m)
SPEED_CM_S = 100                 # 1 m/s
ROUTES = {                       # Gazebo world coordinates (x, y) in metres
    "test": [(1.5, 0.0), (1.5, 1.5), (0.0, 1.5), (0.0, 0.0)],
    "exit": [(2.6, 4.8), (0.6, 7.4), (3.0, 8.5), (11.6, 8.6)],
    "tour": [(2.6, 4.8), (0.6, 7.4), (1.6, 8.6), (-2.4, 8.6),
             (-2.4, 2.1), (-2.4, 8.6), (11.6, 8.6)],
}
name = sys.argv[1] if len(sys.argv) > 1 else "test"
if name not in ROUTES:
    sys.exit("Route must be one of: " + ", ".join(ROUTES))
route = ROUTES[name]

GCS = mavutil.mavlink.MAV_TYPE_GCS
ARMED = mavutil.mavlink.MAV_MODE_FLAG_SAFETY_ARMED
m = mavutil.mavlink_connection("udpin:127.0.0.1:14551")
print("Waiting for the vehicle...")
while m.wait_heartbeat().type == GCS:
    pass
sysid, compid = m.target_system, m.target_component
m.mav.request_data_stream_send(sysid, compid,
                               mavutil.mavlink.MAV_DATA_STREAM_ALL, 10, 1)
st = {"armed": False, "n": 0.0, "e": 0.0, "alt": 0.0}

def reader():
    while True:
        msg = m.recv_match(blocking=True, timeout=1)
        if msg is None:
            continue
        t = msg.get_type()
        if t == "HEARTBEAT" and msg.get_srcSystem() == sysid and msg.type != GCS:
            st["armed"] = bool(msg.base_mode & ARMED)
        elif t == "LOCAL_POSITION_NED":
            st["n"], st["e"], st["alt"] = msg.x, msg.y, -msg.z
        elif t == "STATUSTEXT":
            print("  AP:", msg.text)

def keepalive():
    while True:
        m.mav.rc_channels_override_send(sysid, compid, 1500, 1500, 1000, 1500,
                                        0, 0, 0, 0)
        time.sleep(0.2)

threading.Thread(target=reader, daemon=True).start()
threading.Thread(target=keepalive, daemon=True).start()

def set_mode(mode):
    m.set_mode(m.mode_mapping()[mode])

def goto(wx, wy):
    n, e = wy - SPAWN_Y, wx - SPAWN_X   # world (x east, y north) -> local NED
    t0 = time.time()
    while time.time() - t0 < 60:
        m.mav.set_position_target_local_ned_send(
            0, sysid, compid, mavutil.mavlink.MAV_FRAME_LOCAL_NED,
            3576, n, e, -ALT, 0, 0, 0, 0, 0, 0, 0, 0)   # position only
        if math.hypot(st["n"] - n, st["e"] - e) < 0.5:
            return True
        time.sleep(0.5)
    return False

m.param_set_send("DISARM_DELAY", 0)
m.param_set_send("WPNAV_SPEED", SPEED_CM_S)
time.sleep(1)
set_mode("GUIDED")
time.sleep(1)

print("Arming...")
while not st["armed"]:
    m.mav.command_long_send(sysid, compid,
        mavutil.mavlink.MAV_CMD_COMPONENT_ARM_DISARM, 0, 1, 0, 0, 0, 0, 0, 0)
    time.sleep(2)
print("Armed. Taking off.")
m.mav.command_long_send(sysid, compid,
    mavutil.mavlink.MAV_CMD_NAV_TAKEOFF, 0, 0, 0, 0, 0, 0, 0, ALT)
t0 = time.time()
while st["alt"] < ALT * 0.95 and time.time() - t0 < 40:
    time.sleep(0.5)
print(f"Altitude {st['alt']:.1f} m. Flying route '{name}'.")

for i, (wx, wy) in enumerate(route, 1):
    print(f"Waypoint {i}/{len(route)}: world ({wx}, {wy})")
    if not goto(wx, wy):
        print("Did not arrive in time. Landing.")
        break

print("Landing.")
set_mode("LAND")
t0 = time.time()
while st["armed"] and time.time() - t0 < 60:
    time.sleep(0.5)
print("Done.")
