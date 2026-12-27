///|
/// Read a standalone URDF or MJCF document. Dispatch on the parsed root, not
/// the extension: both formats are commonly distributed as .xml files.
pub fn parse_model(source : String) -> (@model.Model, String) raise {
  let root = parse_xml(source)
  let stack = [root]
  while !stack.is_empty() {
    guard stack.pop() is Some(node) else { break }
    if node.name == "include" || node.name == "xacro:include" {
      node.bad(
        "", "external includes are not resolved; supply one expanded XML document",
      )
    }
    for child in node.children {
      stack.push(child)
    }
  }
  match root.name {
    "robot" => (compile_urdf(root, false), "URDF")
    "mujoco" => (compile_mjcf(root), "MJCF")
    _ => root.bad("", "expected <robot> (URDF) or <mujoco> (MJCF)")
  }
}
