///|
priv struct Node {
  name : String
  line : Int32
  path : String
  attrs : Map[String, String]
  children : Array[Node]
}

///|
priv struct Reader {
  chars : Array[Char]
  mut i : Int32
  mut line : Int32
}

///|
fn Reader::starts(r : Reader, s : String) -> Bool {
  let v = s.to_array()
  for k in 0..<v.length() {
    if r.i + k >= r.chars.length() || r.chars[r.i + k] != v[k] {
      return false
    }
  }
  true
}

///|
fn Reader::take(r : Reader) -> Char raise {
  guard r.i < r.chars.length() else {
    fail("unexpected XML end at line " + r.line.to_string())
  }
  let c = r.chars[r.i]
  r.i += 1
  if c == '\n' {
    r.line += 1
  }
  c
}

///|
fn space(c : Char) -> Bool {
  c == ' ' || c == '\n' || c == '\t' || c == '\r'
}

///|
fn Reader::spaces(r : Reader) -> Unit raise {
  while r.i < r.chars.length() && space(r.chars[r.i]) {
    ignore(r.take())
  }
}

///|
fn Reader::token(r : Reader) -> String raise {
  let s = StringBuilder()
  while r.i < r.chars.length() {
    let c = r.chars[r.i]
    if !(c is ('a'..<='z') ||
      c is ('A'..<='Z') ||
      c is ('0'..<='9') ||
      c == '_' ||
      c == '-' ||
      c == ':' ||
      c == '.') {
      break
    }
    s.write_char(r.take())
  }
  let name = s.to_string()
  guard name != "" else {
    fail("expected XML name at line " + r.line.to_string())
  }
  name
}

///|
fn Reader::skip_to(r : Reader, end : String) -> Unit raise {
  while !r.starts(end) {
    ignore(r.take())
  }
  r.i += end.length()
}

///|
fn parse_xml(source : String) -> Node raise {
  let r = { chars: source.to_array(), i: 0, line: 1, }
  let stack : Array[Node] = []
  let mut root : Node? = None
  while r.i < r.chars.length() {
    r.spaces()
    if r.i == r.chars.length() {
      break
    }
    if r.starts("<!--") {
      r.i += 4
      r.skip_to("-->")
      continue
    }
    if r.starts("<?") {
      r.i += 2
      r.skip_to("?>")
      continue
    }
    if r.starts("</") {
      r.i += 2
      let tag = r.token()
      r.spaces()
      guard r.take() == '>' && stack.pop() is Some(n) && n.name == tag else {
        fail("mismatched closing tag " + tag + " at line " + r.line.to_string())
      }
      continue
    }
    let line = r.line
    guard r.take() == '<' else {
      fail("expected element at line " + line.to_string())
    }
    let name = r.token()
    let parent = stack.last()
    let path = (match parent {
        Some(p) => p.path
        None => ""
      }) +
      "/" +
      name
    let n : Node = { name, line, path, attrs: Map([]), children: [], }
    while true {
      r.spaces()
      if r.starts("/>") || r.starts(">") {
        break
      }
      let key = r.token()
      r.spaces()
      guard r.take() == '=' else { n.bad(key, "expected =") }
      r.spaces()
      let quote = r.take()
      guard quote == '"' || quote == '\'' else {
        n.bad(key, "expected quoted value")
      }
      let value = StringBuilder()
      while true {
        let c = r.take()
        if c == quote {
          break
        }
        value.write_char(c)
      }
      guard !n.attrs.contains(key) else { n.bad(key, "duplicate attribute") }
      n.attrs[key] = value.to_string()
    }
    match parent {
      Some(p) => p.children.push(n)
      None => {
        guard root is None else { n.bad("", "multiple roots") }
        root = Some(n)
      }
    }
    if r.starts("/>") {
      r.i += 2
    } else {
      r.i += 1
      stack.push(n)
    }
  }
  guard stack.is_empty() else {
    fail("unclosed element " + stack[stack.length() - 1].path)
  }
  match root {
    Some(n) => n
    None => fail("empty XML")
  }
}

///|
fn[T] Node::bad(n : Node, field : String, msg : String) -> T raise {
  fail("line " + n.line.to_string() + " " + n.path + "@" + field + ": " + msg)
}

///|
fn Node::attr(n : Node, k : String) -> String raise {
  match n.attrs.get(k) {
    Some(s) => s
    None => n.bad(k, "missing field")
  }
}

///|
fn Node::child(n : Node, k : String) -> Node? {
  n.children.iter().find_first(fn(c) { c.name == k })
}

///|
fn Node::need(n : Node, k : String) -> Node raise {
  match n.child(k) {
    Some(c) => c
    None => n.bad(k, "missing element")
  }
}

///|
fn Node::numbers(n : Node, k : String, count : Int32) -> Array[Double] raise {
  let values : Array[Double] = []
  let s = StringBuilder()
  for c in (n.attr(k) + " ").to_array() {
    if space(c) {
      if s.to_string() != "" {
        let x = @string.parse_double(s.to_string()) catch {
          _ => n.bad(k, "expected number")
        }
        guard x.is_finite() else { n.bad(k, "expected finite number") }
        values.push(x)
        s.reset()
      }
    } else {
      s.write_char(c)
    }
  }
  guard values.length() == count else {
    n.bad(k, "incorrect number of components")
  }
  values
}

///|
fn Node::scalar(n : Node, k : String) -> Double raise {
  n.numbers(k, 1)[0]
}

///|
fn Node::vec(n : Node, k : String) -> @math.Vec3 raise {
  @model.triplet(n.numbers(k, 3), 0)
}

///|
fn Node::optional_vec(
  n : Node,
  k : String,
  fallback : @math.Vec3,
) -> @math.Vec3 raise {
  if n.attrs.contains(k) {
    n.vec(k)
  } else {
    fallback
  }
}
