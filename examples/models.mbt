///|
pub let arm : String =
  #|<robot name="planar">
  #|  <link name="base"/>
  #|  <link name="upper"><inertial><origin xyz="0.5 0 0"/><mass value="1"/><inertia ixx="0.02" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/></inertial></link>
  #|  <link name="fore"><inertial><origin xyz="0.4 0 0"/><mass value="2"/><inertia ixx="0.04" ixy="0" ixz="0" iyy="0.2" iyz="0" izz="0.2"/></inertial></link>
  #|  <link name="tip"/>
  #|  <joint name="shoulder" type="revolute"><parent link="base"/><child link="upper"/><axis xyz="0 0 1"/></joint>
  #|  <joint name="elbow" type="revolute"><parent link="upper"/><child link="fore"/><origin xyz="1 0 0"/><axis xyz="0 0 1"/></joint>
  #|  <joint name="tool" type="fixed"><parent link="fore"/><child link="tip"/><origin xyz="0.8 0 0"/></joint>
  #|</robot>

///|
pub let cube : String =
  #|<mujoco model="cube"><worldbody>
  #|  <body name="cube" pos="0 0 1"><freejoint/><geom type="box" size="0.1 0.1 0.1" mass="2"/></body>
  #|</worldbody></mujoco>
