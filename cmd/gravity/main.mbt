///|
fn main raise {
  let (robot, _) = @parser.parse_model(@fixtures.franka_panda_urdf)
  let data = robot.data()
  let q = [0.0, 0.65, 0.0, -0.9, 0.0, 1.65, 0.78, 0.038, 0.038]
  let zero = Array::make(robot.nv, 0.0)
  let tau = @algo.rnea(robot, data, q, zero, zero, g=robot.gravity)
  let acc = @algo.aba(robot, data, q, zero, tau, g=robot.gravity)
  println("J2 = \{tau[1]} N·m")
  println("a2 = \{acc[1]} rad/s²")
}
