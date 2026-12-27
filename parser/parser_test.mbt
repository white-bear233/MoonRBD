///|
test "automatic XML import handles BOM, comments and both document types" {
  let (arm, kind) = @parser.parse_model(
    "\u{FEFF}<!-- <mujoco/> -->" + @examples.arm,
  )
  assert_true(arm.nv == 2 && kind == "URDF")
  let (cube, kind2) = @parser.parse_model(
    "<?xml version=\"1.0\"?>" + @examples.cube,
  )
  assert_true(cube.nv == 6 && kind2 == "MJCF")
  for
    bad in [
      "", "<html/>", "<robot>", "<mujoco><include file=\"robot.xml\"/><worldbody/></mujoco>",
    ] {
    let result = Some(@parser.parse_model(bad)) catch { _ => None }
    assert_true(result is None)
  }
}

///|
test "URDF arm and MJCF box compile" {
  let arm = @parser.parse_urdf(@examples.arm)
  assert_true(arm.nq == 2 && arm.nv == 2 && arm.joints[3].body.parent == 2)
  assert_true(arm.find_frame("shoulder") is Some(_))
  assert_true(arm.find_frame("tool") is Some(_))
  let cube = @parser.parse_mjcf(@examples.cube)
  assert_true(cube.nq == 7 && cube.nv == 6)
  let i = cube.joints[0].body.inertia
  assert_true(i.mass == 2 && (i.central.row0.x - 0.04 / 3).abs() < 1.0e-14)
}

///|
test "URDF 1.0 full joints, limits, dynamics, geometries, entities and CDATA" {
  let xml =
    #|<?xml version="1.0"?>
    #|<!DOCTYPE robot [ <!ENTITY note "ignored"> ]>
    #|<robot name="full_urdf">
    #|  <material name="steel"><color rgba="0.5 0.6 0.7 1.0"/></material>
    #|  <link name="world_link">
    #|    <!-- comment with &lt;tags&gt; -->
    #|    <description><![CDATA[Text & <raw> content]]></description>
    #|  </link>
    #|  <link name="slider">
    #|    <inertial><origin xyz="0 0 0"/><mass value="1.5"/><inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/></inertial>
    #|    <collision name="slider_col"><origin xyz="0 0 0.05"/><geometry><box size="0.4 0.2 0.1"/></geometry></collision>
    #|    <visual><geometry><cylinder radius="0.05" length="0.3"/></geometry><material name="steel"/></visual>
    #|  </link>
    #|  <link name="plate">
    #|    <inertial><mass value="2.0"/><inertia ixx="0.2" ixy="0" ixz="0" iyy="0.2" iyz="0" izz="0.3"/></inertial>
    #|    <collision><geometry><sphere radius="0.08"/></geometry></collision>
    #|  </link>
    #|  <link name="floater">
    #|    <inertial><mass value="0.5"/><inertia ixx="0.05" ixy="0" ixz="0" iyy="0.05" iyz="0" izz="0.05"/></inertial>
    #|    <visual><geometry><mesh filename="package://demo/a&amp;b.stl" scale="1 1 1"/></geometry></visual>
    #|  </link>
    #|  <joint name="slide_j" type="prismatic">
    #|    <parent link="world_link"/><child link="slider"/>
    #|    <axis xyz="1 0 0"/>
    #|    <limit lower="-0.5" upper="0.5" effort="20" velocity="2"/>
    #|    <dynamics damping="0.3" friction="0.1"/>
    #|  </joint>
    #|  <joint name="planar_j" type="planar">
    #|    <parent link="slider"/><child link="plate"/>
    #|    <axis xyz="0 0 1"/>
    #|  </joint>
    #|  <joint name="float_j" type="floating">
    #|    <parent link="world_link"/><child link="floater"/>
    #|  </joint>
    #|</robot>
  let m = @parser.parse_urdf(xml)
  // nq = 0 + 1 + 4 + 7 = 12, nv = 0 + 1 + 3 + 6 = 10
  assert_true(m.nq == 12 && m.nv == 10)
  let si = m.find_joint("slider").unwrap()
  assert_true(
    m.limits[si].lower == Some(-0.5) && m.limits[si].upper == Some(0.5),
  )
  assert_true(
    m.limits[si].effort == Some(20.0) && m.dynamics[si].damping == 0.3,
  )
  assert_true(m.geoms.length() == 4)
  // Box full size (0.4, 0.2, 0.1) -> half-extents (0.2, 0.1, 0.05).
  let mut found_box = false
  let mut found_mesh = false
  for g in m.geoms {
    match g.shape {
      Box(h) =>
        if (h.x - 0.2).abs() < 1.0e-12 &&
          (h.y - 0.1).abs() < 1.0e-12 &&
          (h.z - 0.05).abs() < 1.0e-12 {
          found_box = true
        }
      Mesh(file, _) => if file == "package://demo/a&b.stl" { found_mesh = true }
      _ => ()
    }
  }
  assert_true(found_box && found_mesh)
  // Optional free_flyer root promotes base link from Fixed to FreeFlyer.
  let m_ff = @parser.parse_urdf(@examples.arm, free_flyer=true)
  assert_true(m_ff.nq == 9 && m_ff.nv == 8)
}

///|
test "unknown parent, invalid inertia and bad limit carry XML location" {
  let arm = @examples.arm.replace(
    old="parent link=\"upper\"",
    new="parent link=\"missing\"",
  )
  let err = try {
    ignore(@parser.parse_urdf(arm))
    ""
  } catch {
    e => e.to_string()
  }
  assert_true(
    err.contains("line ") &&
    err.contains("/robot/joint/") &&
    err.contains("@link"),
  )
  let xml = @examples.arm.replace(old="iyy=\"0.1\"", new="iyy=\"-1\"")
  let inertia = try {
    ignore(@parser.parse_urdf(xml))
    ""
  } catch {
    e => e.to_string()
  }
  assert_true(inertia.contains("/robot/link/inertial/inertia"))
  let bad_lim =
    #|<robot name="bad"><link name="a"/><link name="b"/>
    #|  <joint name="j" type="revolute"><parent link="a"/><child link="b"/>
    #|    <limit lower="2" upper="1"/>
    #|  </joint>
    #|</robot>
  let lim_err = try {
    ignore(@parser.parse_urdf(bad_lim))
    ""
  } catch {
    e => e.to_string()
  }
  assert_true(lim_err.contains("/robot/joint/limit@upper"))
}

///|
test "MJCF compiler: defaults, multi-joint offset, composite inertia, contacts and actuators" {
  let xml =
    #|<mujoco model="rich_scene">
    #|  <compiler angle="degree" coordinate="local" autolimits="true"/>
    #|  <option gravity="0 0 -9.81" timestep="0.001"/>
    #|  <default>
    #|    <joint damping="0.2" armature="0.01"/>
    #|    <geom friction="0.6 0.01 0.001" condim="3"/>
    #|    <default class="arm">
    #|      <joint range="-90 90"/>
    #|      <motor ctrlrange="-10 10"/>
    #|    </default>
    #|  </default>
    #|  <worldbody>
    #|    <geom name="floor" type="plane" size="2 2 0.1" friction="0.8 0.01 0.001"/>
    #|    <body name="base" pos="0 0 0.5" childclass="arm">
    #|      <joint name="slide_x" type="slide" axis="1 0 0" pos="0.1 0 0" range="-0.5 0.5"/>
    #|      <joint name="hinge_z" type="hinge" axis="0 0 1" pos="0.2 0 0"/>
    #|      <geom name="link_cap" type="capsule" fromto="0 0 0 0 0 0.4" size="0.05" mass="1.0"/>
    #|      <geom name="tip_ball" type="sphere" pos="0 0 0.4" size="0.06" mass="0.5"/>
    #|      <site name="ee_site" pos="0 0 0.45"/>
    #|      <body name="wrist" pos="0 0 0.4" euler="0 90 0">
    #|        <joint name="ball_j" type="ball"/>
    #|        <inertial pos="0 0 0.1" mass="0.8" fullinertia="0.02 0.02 0.01 0 0 0"/>
    #|      </body>
    #|    </body>
    #|  </worldbody>
    #|  <actuator>
    #|    <motor name="m_x" joint="slide_x" class="arm" gear="2"/>
    #|    <position name="p_z" joint="hinge_z" kp="50" kv="5"/>
    #|  </actuator>
    #|</mujoco>
  let m = @parser.parse_mjcf(xml)
  // 2 joints on base (slide_x + hinge_z -> 1 virtual + 1 real) + wrist (ball: nq=4, nv=3)
  // nq = 1 + 1 + 4 = 6, nv = 1 + 1 + 3 = 5
  assert_true(m.nq == 6 && m.nv == 5)
  assert_true((m.timestep - 0.001).abs() < 1.0e-12)
  // Composite inertia of base: mass = 1.0 + 0.5 = 1.5
  let base_i = m.find_joint("base").unwrap()
  assert_true((m.joints[base_i].body.inertia.mass - 1.5).abs() < 1.0e-12)
  // Angle=degree -> hinge range [-90, 90] deg == [-pi/2, pi/2] rad; slide range stays [-0.5, 0.5] m.
  assert_true(m.limits[0].lower == Some(-0.5) && m.limits[0].upper == Some(0.5))
  let hi = m.limits[base_i].upper.unwrap()
  assert_true((hi - 1.5707963267948966).abs() < 1.0e-12)
  assert_true((m.dynamics[0].damping - 0.2).abs() < 1.0e-12)
  // World floor + 2 body geoms = 3 geoms; floor has parent_joint = -1 and friction.x = 0.8.
  assert_true(m.geoms.length() == 3)
  assert_true(
    m.geoms[0].parent_joint == -1 &&
    (m.geoms[0].material.friction.x - 0.8).abs() < 1.0e-12,
  )
  // Site frame and actuators present.
  assert_true(m.find_frame("ee_site") is Some(_))
  assert_true(m.actuators.length() == 2)
  assert_true(
    m.actuators[0].gear == 2.0 &&
    m.actuators[0].ctrl_range == Some((-10.0, 10.0)),
  )
  // Unsupported MJCF section raises a diagnostic rather than silently ignoring.
  let bad = "<mujoco><tendon/><worldbody><body name=\"b\"/></worldbody></mujoco>"
  let err = try {
    ignore(@parser.parse_mjcf(bad))
    ""
  } catch {
    e => e.to_string()
  }
  assert_true(err.contains("/mujoco/tendon"))
}
