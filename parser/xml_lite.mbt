///|
priv struct Node {
  name : String
  line : Int32
  path : String
  attrs : Map[String, String]
  children : Array[Node]
  mut text : String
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
  for _ in 0..<end.to_array().length() {
    ignore(r.take())
  }
}

///|
fn Reader::skip_doctype(r : Reader) -> Unit raise {
  let mut bracket_depth = 0
  while true {
    let c = r.take()
    if c == '[' {
      bracket_depth += 1
    } else if c == ']' && bracket_depth > 0 {
      bracket_depth -= 1
    } else if c == '>' && bracket_depth == 0 {
      break
    }
  }
}

///|
fn unescape_xml(raw : String, line : Int32) -> String raise {
  let chars = raw.to_array()
  let out = StringBuilder()
  let mut i = 0
  while i < chars.length() {
    if chars[i] != '&' {
      out.write_char(chars[i])
      i += 1
      continue
    }
    let mut j = i + 1
    while j < chars.length() && chars[j] != ';' {
      j += 1
    }
    guard j < chars.length() else {
      fail("unterminated XML entity at line " + line.to_string())
    }
    let ent = StringBuilder()
    for k in (i + 1)..<j {
      ent.write_char(chars[k])
    }
    let name = ent.to_string()
    match name {
      "lt" => out.write_char('<')
      "gt" => out.write_char('>')
      "amp" => out.write_char('&')
      "quot" => out.write_char('"')
      "apos" => out.write_char('\'')
      _ => {
        // Support numeric character references &#NNN; and &#xHHH;.
        let ec = name.to_array()
        if ec.length() >= 2 && ec[0] == '#' {
          let mut code = 0
          if ec.length() >= 3 && (ec[1] == 'x' || ec[1] == 'X') {
            for k in 2..<ec.length() {
              let ch = ec[k]
              let d = if ch is ('0'..<='9') {
                ch.to_int() - '0'.to_int()
              } else if ch is ('a'..<='f') {
                10 + ch.to_int() - 'a'.to_int()
              } else if ch is ('A'..<='F') {
                10 + ch.to_int() - 'A'.to_int()
              } else {
                fail(
                  "invalid hex XML entity &" +
                  name +
                  "; at line " +
                  line.to_string(),
                )
              }
              code = code * 16 + d
            }
          } else {
            for k in 1..<ec.length() {
              let ch = ec[k]
              guard ch is ('0'..<='9') else {
                fail(
                  "invalid numeric XML entity &" +
                  name +
                  "; at line " +
                  line.to_string(),
                )
              }
              code = code * 10 + (ch.to_int() - '0'.to_int())
            }
          }
          match Int32::to_char(code) {
            Some(ch) => out.write_char(ch)
            None =>
              fail(
                "invalid XML char code &" +
                name +
                "; at line " +
                line.to_string(),
              )
          }
        } else {
          fail("unknown XML entity &" + name + "; at line " + line.to_string())
        }
      }
    }
    i = j + 1
  }
  out.to_string()
}

///|
fn parse_xml(source : String) -> Node raise {
  let r = { chars: source.to_array(), i: 0, line: 1, }
  if !r.chars.is_empty() && r.chars[0] == '\u{FEFF}' {
    r.i = 1
  }
  let stack : Array[Node] = []
  let mut root : Node? = None
  while r.i < r.chars.length() {
    if stack.is_empty() {
      r.spaces()
      if r.i == r.chars.length() {
        break
      }
    }
    if r.starts("<!--") {
      r.skip_to("-->")
      continue
    }
    if r.starts("<?") {
      r.skip_to("?>")
      continue
    }
    if r.starts("<![CDATA[") {
      for _ in 0..<9 {
        ignore(r.take())
      }
      let buf = StringBuilder()
      while !r.starts("]]>") {
        buf.write_char(r.take())
      }
      for _ in 0..<3 {
        ignore(r.take())
      }
      if stack.last() is Some(cur) {
        cur.text = cur.text + buf.to_string()
      }
      continue
    }
    if r.starts("<!DOCTYPE") || r.starts("<!doctype") {
      r.skip_doctype()
      continue
    }
    if r.starts("</") {
      ignore(r.take())
      ignore(r.take())
      let tag = r.token()
      r.spaces()
      guard r.take() == '>' && stack.pop() is Some(n) && n.name == tag else {
        fail("mismatched closing tag " + tag + " at line " + r.line.to_string())
      }
      continue
    }
    if r.chars[r.i] != '<' {
      guard stack.last() is Some(cur) else {
        fail("unexpected text outside root at line " + r.line.to_string())
      }
      let line = r.line
      let buf = StringBuilder()
      while r.i < r.chars.length() && r.chars[r.i] != '<' {
        buf.write_char(r.take())
      }
      let raw_text = buf.to_string()
      let mut has_non_space = false
      for ch in raw_text.to_array() {
        if !space(ch) {
          has_non_space = true
          break
        }
      }
      if has_non_space {
        cur.text = cur.text + unescape_xml(raw_text, line)
      }
      continue
    }
    let line = r.line
    ignore(r.take()) // consume '<'
    let name = r.token()
    let parent = stack.last()
    let path = (match parent {
        Some(p) => p.path
        None => ""
      }) +
      "/" +
      name
    let n : Node = { name, line, path, attrs: Map([]), children: [], text: "", }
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
      let attr_line = r.line
      let value = StringBuilder()
      while true {
        let c = r.take()
        if c == quote {
          break
        }
        value.write_char(c)
      }
      guard !n.attrs.contains(key) else { n.bad(key, "duplicate attribute") }
      n.attrs[key] = unescape_xml(value.to_string(), attr_line)
    }
    match parent {
      Some(p) => p.children.push(n)
      None => {
        guard root is None else { n.bad("", "multiple roots") }
        root = Some(n)
      }
    }
    if r.starts("/>") {
      ignore(r.take())
      ignore(r.take())
    } else {
      ignore(r.take())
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
fn parse_double_list(n : Node, k : String, raw : String) -> Array[Double] raise {
  let values : Array[Double] = []
  let s = StringBuilder()
  for c in (raw + " ").to_array() {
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
  values
}

///|
fn Node::numbers(n : Node, k : String, count : Int32) -> Array[Double] raise {
  let values = parse_double_list(n, k, n.attr(k))
  guard values.length() == count else {
    n.bad(k, "incorrect number of components")
  }
  values
}

///|
fn Node::any_numbers(n : Node, k : String) -> Array[Double] raise {
  parse_double_list(n, k, n.attr(k))
}

///|
fn Node::scalar(n : Node, k : String) -> Double raise {
  n.numbers(k, 1)[0]
}

///|
fn Node::optional_scalar(
  n : Node,
  k : String,
  fallback : Double,
) -> Double raise {
  if n.attrs.contains(k) {
    n.scalar(k)
  } else {
    fallback
  }
}

///|
fn parse_int_string(n : Node, k : String, raw : String) -> Int32 raise {
  let chars = raw.to_array()
  let mut i = 0
  while i < chars.length() && space(chars[i]) {
    i += 1
  }
  let mut end = chars.length()
  while end > i && space(chars[end - 1]) {
    end -= 1
  }
  guard i < end else { n.bad(k, "expected integer") }
  let mut sign = 1
  if chars[i] == '-' {
    sign = -1
    i += 1
  } else if chars[i] == '+' {
    i += 1
  }
  guard i < end else { n.bad(k, "expected integer") }
  let mut acc = 0
  for idx in i..<end {
    let c = chars[idx]
    guard c is ('0'..<='9') else { n.bad(k, "expected integer") }
    acc = acc * 10 + (c.to_int() - '0'.to_int())
  }
  sign * acc
}

///|
fn Node::optional_int(n : Node, k : String, fallback : Int32) -> Int32 raise {
  match n.attrs.get(k) {
    Some(s) => parse_int_string(n, k, s)
    None => fallback
  }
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
