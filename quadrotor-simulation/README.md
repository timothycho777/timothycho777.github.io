# Quadrotor simulation (software only)

Scripts and results from the ArduPilot SITL + ROS 2 Humble + Gazebo Harmonic + Cartographer simulation used to develop the mapping side of the GPS-denied indoor quadrotor. None of this is flight of the real quadrotor, and the simulated drone still uses simulated GPS.

- `fly_spin.py`: take off to 2 m, turn 4 x 90 degrees slowly, land.
- `fly_maze.py test|exit|tour`: fly a planned route through the 20 m maze (route legs keep at least 0.75 m from walls). Connects to MAVProxy on `udpin:127.0.0.1:14551`.
- `robot_launch_fix.patch`: fixes a `package://` model URI that robot_state_publisher could not resolve in `robot.launch.py`.
- `maze_map.png` / `maze_map.yaml`: occupancy map saved with `nav2_map_server` (0.05 m per cell).

Map accuracy against the true maze walls: median 9 cm, 94% of mapped wall cells within 20 cm, but only about 25% of the true wall length is mapped.
