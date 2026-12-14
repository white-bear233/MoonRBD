///|
/// Five progressively rich benchmark robot & manipulation models authored for MoonRBD
/// (Apache-2.0, using standard public kinematic parameters and physically valid inertias):
/// 1. planar_2link_urdf (2-DOF analytical planar manipulator)
/// 2. ur5_urdf (6-DOF industrial serial manipulator)
/// 3. franka_panda_urdf (7-DOF arm + 2-DOF parallel prismatic gripper = 9-DOF)
/// 4. push_cube_mjcf (3-DOF pusher arm + FreeFlyer cube + table plane, nq=10, nv=9)
/// 5. peg_in_hole_mjcf (6-DOF peg manipulator + 4-wall insertion slot fixture, nq=6, nv=6)
pub let planar_2link_urdf : String =
  #|<?xml version="1.0"?>
  #|<robot name="planar_2link">
  #|  <link name="base_link"/>
  #|  <link name="upper_link">
  #|    <inertial>
  #|      <origin xyz="0.5 0 0" rpy="0 0 0"/>
  #|      <mass value="1.0"/>
  #|      <inertia ixx="0.02" ixy="0" ixz="0" iyy="0.10" iyz="0" izz="0.10"/>
  #|    </inertial>
  #|    <collision name="upper_col">
  #|      <origin xyz="0.5 0 0" rpy="0 1.5707963267948966 0"/>
  #|      <geometry><cylinder radius="0.04" length="1.0"/></geometry>
  #|    </collision>
  #|  </link>
  #|  <link name="fore_link">
  #|    <inertial>
  #|      <origin xyz="0.4 0 0" rpy="0 0 0"/>
  #|      <mass value="2.0"/>
  #|      <inertia ixx="0.04" ixy="0" ixz="0" iyy="0.20" iyz="0" izz="0.20"/>
  #|    </inertial>
  #|    <collision name="fore_col">
  #|      <origin xyz="0.4 0 0" rpy="0 1.5707963267948966 0"/>
  #|      <geometry><cylinder radius="0.035" length="0.8"/></geometry>
  #|    </collision>
  #|  </link>
  #|  <link name="tip"/>
  #|  <joint name="shoulder" type="revolute">
  #|    <parent link="base_link"/><child link="upper_link"/>
  #|    <axis xyz="0 0 1"/>
  #|    <limit lower="-3.14159" upper="3.14159" effort="50" velocity="4"/>
  #|    <dynamics damping="0.1" friction="0.02"/>
  #|  </joint>
  #|  <joint name="elbow" type="revolute">
  #|    <parent link="upper_link"/><child link="fore_link"/>
  #|    <origin xyz="1.0 0 0" rpy="0 0 0"/>
  #|    <axis xyz="0 0 1"/>
  #|    <limit lower="-2.8" upper="2.8" effort="30" velocity="5"/>
  #|    <dynamics damping="0.08" friction="0.01"/>
  #|  </joint>
  #|  <joint name="tool" type="fixed">
  #|    <parent link="fore_link"/><child link="tip"/>
  #|    <origin xyz="0.8 0 0" rpy="0 0 0"/>
  #|  </joint>
  #|</robot>

///|
/// 6-DOF industrial manipulator modeled after standard UR5 geometry & link masses.
pub let ur5_urdf : String =
  #|<?xml version="1.0"?>
  #|<robot name="ur5">
  #|  <material name="ur_blue"><color rgba="0.15 0.45 0.72 1.0"/></material>
  #|  <material name="ur_grey"><color rgba="0.72 0.74 0.78 1.0"/></material>
  #|  <link name="base_link">
  #|    <inertial><origin xyz="0 0 0"/><mass value="4.0"/><inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/></inertial>
  #|    <collision><geometry><cylinder radius="0.075" length="0.08"/></geometry></collision>
  #|  </link>
  #|  <link name="shoulder_link">
  #|    <inertial><origin xyz="0 0 0"/><mass value="3.7"/><inertia ixx="0.01027" ixy="0" ixz="0" iyy="0.01027" iyz="0" izz="0.00666"/></inertial>
  #|    <collision><geometry><cylinder radius="0.06" length="0.12"/></geometry></collision>
  #|    <visual><geometry><cylinder radius="0.06" length="0.12"/></geometry><material name="ur_blue"/></visual>
  #|  </link>
  #|  <link name="upper_arm_link">
  #|    <inertial><origin xyz="0 0 0.2125"/><mass value="8.393"/><inertia ixx="0.13389" ixy="0" ixz="0" iyy="0.13389" iyz="0" izz="0.01511"/></inertial>
  #|    <collision><origin xyz="0 0 0.2125"/><geometry><cylinder radius="0.05" length="0.425"/></geometry></collision>
  #|    <visual><origin xyz="0 0 0.2125"/><geometry><cylinder radius="0.05" length="0.425"/></geometry><material name="ur_grey"/></visual>
  #|  </link>
  #|  <link name="forearm_link">
  #|    <inertial><origin xyz="0 0 0.196125"/><mass value="2.275"/><inertia ixx="0.03121" ixy="0" ixz="0" iyy="0.03121" iyz="0" izz="0.004095"/></inertial>
  #|    <collision><origin xyz="0 0 0.196125"/><geometry><cylinder radius="0.042" length="0.39225"/></geometry></collision>
  #|    <visual><origin xyz="0 0 0.196125"/><geometry><cylinder radius="0.042" length="0.39225"/></geometry><material name="ur_grey"/></visual>
  #|  </link>
  #|  <link name="wrist_1_link">
  #|    <inertial><origin xyz="0 0 0"/><mass value="1.219"/><inertia ixx="0.00256" ixy="0" ixz="0" iyy="0.00256" iyz="0" izz="0.00219"/></inertial>
  #|    <collision><geometry><cylinder radius="0.038" length="0.09"/></geometry></collision>
  #|  </link>
  #|  <link name="wrist_2_link">
  #|    <inertial><origin xyz="0 0 0"/><mass value="1.219"/><inertia ixx="0.00256" ixy="0" ixz="0" iyy="0.00256" iyz="0" izz="0.00219"/></inertial>
  #|    <collision><geometry><cylinder radius="0.038" length="0.09"/></geometry></collision>
  #|  </link>
  #|  <link name="wrist_3_link">
  #|    <inertial><origin xyz="0 0 0"/><mass value="0.1879"/><inertia ixx="0.000132" ixy="0" ixz="0" iyy="0.000132" iyz="0" izz="0.000132"/></inertial>
  #|    <collision><geometry><cylinder radius="0.035" length="0.06"/></geometry></collision>
  #|  </link>
  #|  <link name="ee_link"/>
  #|  <joint name="shoulder_pan_joint" type="revolute">
  #|    <parent link="base_link"/><child link="shoulder_link"/>
  #|    <origin xyz="0 0 0.089159" rpy="0 0 0"/><axis xyz="0 0 1"/>
  #|    <limit lower="-6.283185" upper="6.283185" effort="150" velocity="3.15"/>
  #|    <dynamics damping="0.2" friction="0.05"/>
  #|  </joint>
  #|  <joint name="shoulder_lift_joint" type="revolute">
  #|    <parent link="shoulder_link"/><child link="upper_arm_link"/>
  #|    <origin xyz="0 0.13585 0" rpy="0 1.5707963267948966 0"/><axis xyz="0 1 0"/>
  #|    <limit lower="-6.283185" upper="6.283185" effort="150" velocity="3.15"/>
  #|    <dynamics damping="0.2" friction="0.05"/>
  #|  </joint>
  #|  <joint name="elbow_joint" type="revolute">
  #|    <parent link="upper_arm_link"/><child link="forearm_link"/>
  #|    <origin xyz="0 -0.1197 0.425" rpy="0 0 0"/><axis xyz="0 1 0"/>
  #|    <limit lower="-3.141593" upper="3.141593" effort="150" velocity="3.15"/>
  #|    <dynamics damping="0.15" friction="0.04"/>
  #|  </joint>
  #|  <joint name="wrist_1_joint" type="revolute">
  #|    <parent link="forearm_link"/><child link="wrist_1_link"/>
  #|    <origin xyz="0 0 0.39225" rpy="0 1.5707963267948966 0"/><axis xyz="0 1 0"/>
  #|    <limit lower="-6.283185" upper="6.283185" effort="28" velocity="3.2"/>
  #|    <dynamics damping="0.05" friction="0.01"/>
  #|  </joint>
  #|  <joint name="wrist_2_joint" type="revolute">
  #|    <parent link="wrist_1_link"/><child link="wrist_2_link"/>
  #|    <origin xyz="0 0.093 0" rpy="0 0 0"/><axis xyz="0 0 1"/>
  #|    <limit lower="-6.283185" upper="6.283185" effort="28" velocity="3.2"/>
  #|    <dynamics damping="0.05" friction="0.01"/>
  #|  </joint>
  #|  <joint name="wrist_3_joint" type="revolute">
  #|    <parent link="wrist_2_link"/><child link="wrist_3_link"/>
  #|    <origin xyz="0 0 0.09465" rpy="0 0 0"/><axis xyz="0 1 0"/>
  #|    <limit lower="-6.283185" upper="6.283185" effort="28" velocity="3.2"/>
  #|    <dynamics damping="0.05" friction="0.01"/>
  #|  </joint>
  #|  <joint name="ee_fixed_joint" type="fixed">
  #|    <parent link="wrist_3_link"/><child link="ee_link"/>
  #|    <origin xyz="0 0.0823 0" rpy="0 0 1.5707963267948966"/>
  #|  </joint>
  #|</robot>

///|
/// 7-DOF manipulator + 2-DOF parallel prismatic gripper modeled after Franka Panda.
pub let franka_panda_urdf : String =
  #|<?xml version="1.0"?>
  #|<robot name="franka_panda">
  #|  <link name="panda_link0">
  #|    <inertial><origin xyz="0 0 0.05"/><mass value="2.9"/><inertia ixx="0.015" ixy="0" ixz="0" iyy="0.015" iyz="0" izz="0.018"/></inertial>
  #|    <collision><origin xyz="0 0 0.07"/><geometry><cylinder radius="0.065" length="0.14"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_link1">
  #|    <inertial><origin xyz="0 0 -0.07"/><mass value="2.7"/><inertia ixx="0.025" ixy="0" ixz="0" iyy="0.024" iyz="0" izz="0.012"/></inertial>
  #|    <collision><origin xyz="0 0 -0.07"/><geometry><cylinder radius="0.06" length="0.18"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_link2">
  #|    <inertial><origin xyz="0 -0.08 0"/><mass value="2.7"/><inertia ixx="0.026" ixy="0" ixz="0" iyy="0.012" iyz="0" izz="0.024"/></inertial>
  #|    <collision><origin xyz="0 -0.08 0" rpy="1.5707963267948966 0 0"/><geometry><cylinder radius="0.055" length="0.20"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_link3">
  #|    <inertial><origin xyz="0.03 0 -0.06"/><mass value="2.4"/><inertia ixx="0.019" ixy="0" ixz="0" iyy="0.018" iyz="0" izz="0.011"/></inertial>
  #|    <collision><origin xyz="0 0 -0.06"/><geometry><cylinder radius="0.052" length="0.18"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_link4">
  #|    <inertial><origin xyz="-0.03 0.06 0"/><mass value="2.4"/><inertia ixx="0.018" ixy="0" ixz="0" iyy="0.011" iyz="0" izz="0.017"/></inertial>
  #|    <collision><origin xyz="0 0.06 0" rpy="1.5707963267948966 0 0"/><geometry><cylinder radius="0.05" length="0.18"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_link5">
  #|    <inertial><origin xyz="0 0 -0.12"/><mass value="2.6"/><inertia ixx="0.032" ixy="0" ixz="0" iyy="0.030" iyz="0" izz="0.010"/></inertial>
  #|    <collision><origin xyz="0 0 -0.14"/><geometry><cylinder radius="0.045" length="0.28"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_link6">
  #|    <inertial><origin xyz="0.05 0 0"/><mass value="1.5"/><inertia ixx="0.006" ixy="0" ixz="0" iyy="0.007" iyz="0" izz="0.006"/></inertial>
  #|    <collision><geometry><cylinder radius="0.042" length="0.10"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_link7">
  #|    <inertial><origin xyz="0 0 0.05"/><mass value="0.65"/><inertia ixx="0.0022" ixy="0" ixz="0" iyy="0.0022" iyz="0" izz="0.0018"/></inertial>
  #|    <collision><origin xyz="0 0 0.05"/><geometry><cylinder radius="0.038" length="0.10"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_hand">
  #|    <inertial><origin xyz="0 0 0.03"/><mass value="0.73"/><inertia ixx="0.0020" ixy="0" ixz="0" iyy="0.0032" iyz="0" izz="0.0026"/></inertial>
  #|    <collision><origin xyz="0 0 0.03"/><geometry><box size="0.04 0.20 0.06"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_leftfinger">
  #|    <inertial><origin xyz="0 0.01 0.025"/><mass value="0.06"/><inertia ixx="0.00004" ixy="0" ixz="0" iyy="0.00004" iyz="0" izz="0.00002"/></inertial>
  #|    <collision><origin xyz="0 0.008 0.025"/><geometry><box size="0.02 0.016 0.05"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_rightfinger">
  #|    <inertial><origin xyz="0 -0.01 0.025"/><mass value="0.06"/><inertia ixx="0.00004" ixy="0" ixz="0" iyy="0.00004" iyz="0" izz="0.00002"/></inertial>
  #|    <collision><origin xyz="0 -0.008 0.025"/><geometry><box size="0.02 0.016 0.05"/></geometry></collision>
  #|  </link>
  #|  <link name="panda_tcp"/>
  #|  <joint name="panda_joint1" type="revolute">
  #|    <parent link="panda_link0"/><child link="panda_link1"/>
  #|    <origin xyz="0 0 0.333" rpy="0 0 0"/><axis xyz="0 0 1"/>
  #|    <limit lower="-2.8973" upper="2.8973" effort="87" velocity="2.175"/>
  #|    <dynamics damping="0.1"/>
  #|  </joint>
  #|  <joint name="panda_joint2" type="revolute">
  #|    <parent link="panda_link1"/><child link="panda_link2"/>
  #|    <origin xyz="0 0 0" rpy="-1.5707963267948966 0 0"/><axis xyz="0 0 1"/>
  #|    <limit lower="-1.7628" upper="1.7628" effort="87" velocity="2.175"/>
  #|    <dynamics damping="0.1"/>
  #|  </joint>
  #|  <joint name="panda_joint3" type="revolute">
  #|    <parent link="panda_link2"/><child link="panda_link3"/>
  #|    <origin xyz="0 -0.316 0" rpy="1.5707963267948966 0 0"/><axis xyz="0 0 1"/>
  #|    <limit lower="-2.8973" upper="2.8973" effort="87" velocity="2.175"/>
  #|    <dynamics damping="0.1"/>
  #|  </joint>
  #|  <joint name="panda_joint4" type="revolute">
  #|    <parent link="panda_link3"/><child link="panda_link4"/>
  #|    <origin xyz="0.0825 0 0" rpy="1.5707963267948966 0 0"/><axis xyz="0 0 1"/>
  #|    <limit lower="-3.0718" upper="-0.0698" effort="87" velocity="2.175"/>
  #|    <dynamics damping="0.1"/>
  #|  </joint>
  #|  <joint name="panda_joint5" type="revolute">
  #|    <parent link="panda_link4"/><child link="panda_link5"/>
  #|    <origin xyz="-0.0825 0.384 0" rpy="-1.5707963267948966 0 0"/><axis xyz="0 0 1"/>
  #|    <limit lower="-2.8973" upper="2.8973" effort="12" velocity="2.61"/>
  #|    <dynamics damping="0.05"/>
  #|  </joint>
  #|  <joint name="panda_joint6" type="revolute">
  #|    <parent link="panda_link5"/><child link="panda_link6"/>
  #|    <origin xyz="0 0 0" rpy="1.5707963267948966 0 0"/><axis xyz="0 0 1"/>
  #|    <limit lower="-0.0175" upper="3.7525" effort="12" velocity="2.61"/>
  #|    <dynamics damping="0.05"/>
  #|  </joint>
  #|  <joint name="panda_joint7" type="revolute">
  #|    <parent link="panda_link6"/><child link="panda_link7"/>
  #|    <origin xyz="0.088 0 0" rpy="1.5707963267948966 0 0"/><axis xyz="0 0 1"/>
  #|    <limit lower="-2.8973" upper="2.8973" effort="12" velocity="2.61"/>
  #|    <dynamics damping="0.05"/>
  #|  </joint>
  #|  <joint name="panda_hand_joint" type="fixed">
  #|    <parent link="panda_link7"/><child link="panda_hand"/>
  #|    <origin xyz="0 0 0.107" rpy="0 0 -0.7853981633974483"/>
  #|  </joint>
  #|  <joint name="panda_finger_joint1" type="prismatic">
  #|    <parent link="panda_hand"/><child link="panda_leftfinger"/>
  #|    <origin xyz="0 0 0.0584" rpy="0 0 0"/><axis xyz="0 1 0"/>
  #|    <limit lower="0.0" upper="0.04" effort="20" velocity="0.2"/>
  #|  </joint>
  #|  <joint name="panda_finger_joint2" type="prismatic">
  #|    <parent link="panda_hand"/><child link="panda_rightfinger"/>
  #|    <origin xyz="0 0 0.0584" rpy="0 0 0"/><axis xyz="0 -1 0"/>
  #|    <limit lower="0.0" upper="0.04" effort="20" velocity="0.2"/>
  #|  </joint>
  #|  <joint name="panda_tcp_joint" type="fixed">
  #|    <parent link="panda_hand"/><child link="panda_tcp"/>
  #|    <origin xyz="0 0 0.1034" rpy="0 0 0"/>
  #|  </joint>
  #|</robot>

///|
/// Tabletop Push-Cube manipulation benchmark in MJCF:
/// 3-DOF planar pusher arm + FreeFlyer cube + static table plane (nq=10, nv=9).
pub let push_cube_mjcf : String =
  #|<mujoco model="push_cube">
  #|  <compiler angle="radian" coordinate="local" autolimits="true"/>
  #|  <option gravity="0 0 -9.81" timestep="0.002"/>
  #|  <default>
  #|    <joint damping="0.15" armature="0.01"/>
  #|    <geom friction="0.5 0.005 0.0001" condim="3" solref="0.01 1.0"/>
  #|    <default class="pusher">
  #|      <geom rgba="0.25 0.55 0.85 1.0"/>
  #|      <motor ctrlrange="-30 30"/>
  #|    </default>
  #|  </default>
  #|  <worldbody>
  #|    <geom name="table_plane" type="plane" pos="0 0 0" size="2 2 0.1" friction="0.45 0.005 0.0001" rgba="0.88 0.90 0.92 1.0"/>
  #|    <site name="goal_site" pos="0.55 0.15 0.05"/>
  #|    <body name="pusher_link1" pos="0 0 0.05" childclass="pusher">
  #|      <joint name="j1" type="hinge" axis="0 0 1" range="-2.5 2.5"/>
  #|      <geom name="arm1_cap" type="capsule" fromto="0 0 0 0.30 0 0" size="0.025" mass="1.0"/>
  #|      <body name="pusher_link2" pos="0.30 0 0">
  #|        <joint name="j2" type="hinge" axis="0 0 1" range="-2.5 2.5"/>
  #|        <geom name="arm2_cap" type="capsule" fromto="0 0 0 0.25 0 0" size="0.022" mass="0.8"/>
  #|        <body name="pusher_tip" pos="0.25 0 0">
  #|          <joint name="j3" type="hinge" axis="0 0 1" range="-2.5 2.5"/>
  #|          <geom name="tip_cyl" type="cylinder" pos="0.04 0 0" size="0.025 0.035" mass="0.25" friction="0.35 0.005 0.0001"/>
  #|          <site name="pusher_site" pos="0.065 0 0"/>
  #|        </body>
  #|      </body>
  #|    </body>
  #|    <body name="cube" pos="0.42 0.0 0.05">
  #|      <freejoint name="cube_free"/>
  #|      <geom name="cube_geom" type="box" size="0.05 0.05 0.05" mass="0.5" friction="0.5 0.005 0.0001" rgba="0.90 0.38 0.22 1.0"/>
  #|      <site name="cube_center" pos="0 0 0"/>
  #|    </body>
  #|  </worldbody>
  #|  <actuator>
  #|    <motor name="act_j1" joint="j1" class="pusher" gear="1"/>
  #|    <motor name="act_j2" joint="j2" class="pusher" gear="1"/>
  #|    <motor name="act_j3" joint="j3" class="pusher" gear="1"/>
  #|  </actuator>
  #|</mujoco>

///|
/// Peg-in-Hole multi-contact insertion benchmark in MJCF:
/// 6-DOF gantry+wrist peg carrier + 4-wall fixed slot fixture (nq=6, nv=6).
pub let peg_in_hole_mjcf : String =
  #|<mujoco model="peg_in_hole">
  #|  <compiler angle="radian" coordinate="local" autolimits="true"/>
  #|  <option gravity="0 0 -9.81" timestep="0.001"/>
  #|  <default>
  #|    <joint damping="0.25" armature="0.02"/>
  #|    <geom friction="0.6 0.01 0.001" condim="3"/>
  #|    <default class="slot_wall">
  #|      <geom type="box" rgba="0.35 0.38 0.42 1.0"/>
  #|    </default>
  #|  </default>
  #|  <worldbody>
  #|    <geom name="workbench" type="plane" pos="0 0 0" size="1 1 0.1"/>
  #|    <body name="hole_fixture" pos="0 0 0.05" childclass="slot_wall">
  #|      <geom name="wall_px" pos="0.052 0 0" size="0.02 0.072 0.05"/>
  #|      <geom name="wall_nx" pos="-0.052 0 0" size="0.02 0.072 0.05"/>
  #|      <geom name="wall_py" pos="0 0.052 0" size="0.032 0.02 0.05"/>
  #|      <geom name="wall_ny" pos="0 -0.052 0" size="0.032 0.02 0.05"/>
  #|      <site name="hole_bottom" pos="0 0 -0.048"/>
  #|    </body>
  #|    <body name="peg_carrier" pos="0 0 0.22">
  #|      <joint name="peg_tx" type="slide" axis="1 0 0" range="-0.15 0.15"/>
  #|      <joint name="peg_ty" type="slide" axis="0 1 0" range="-0.15 0.15"/>
  #|      <joint name="peg_tz" type="slide" axis="0 0 1" range="-0.18 0.15"/>
  #|      <joint name="peg_rx" type="hinge" axis="1 0 0" range="-0.5 0.5"/>
  #|      <joint name="peg_ry" type="hinge" axis="0 1 0" range="-0.5 0.5"/>
  #|      <joint name="peg_rz" type="hinge" axis="0 0 1" range="-3.14159 3.14159"/>
  #|      <geom name="peg_shaft" type="capsule" fromto="0 0 0.06 0 0 -0.06" size="0.028" mass="0.6" friction="0.45 0.01 0.001" rgba="0.92 0.68 0.18 1.0"/>
  #|      <site name="peg_tip" pos="0 0 -0.088"/>
  #|    </body>
  #|  </worldbody>
  #|  <actuator>
  #|    <position name="ctrl_tx" joint="peg_tx" kp="400" kv="30" ctrlrange="-0.15 0.15"/>
  #|    <position name="ctrl_ty" joint="peg_ty" kp="400" kv="30" ctrlrange="-0.15 0.15"/>
  #|    <position name="ctrl_tz" joint="peg_tz" kp="400" kv="30" ctrlrange="-0.18 0.15"/>
  #|    <position name="ctrl_rx" joint="peg_rx" kp="60" kv="6" ctrlrange="-0.5 0.5"/>
  #|    <position name="ctrl_ry" joint="peg_ry" kp="60" kv="6" ctrlrange="-0.5 0.5"/>
  #|    <position name="ctrl_rz" joint="peg_rz" kp="40" kv="4" ctrlrange="-3.14 3.14"/>
  #|  </actuator>
  #|</mujoco>
