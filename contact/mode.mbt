///|
pub(all) enum ContactMode {
  Separate
  Stick
  Slip
}

///|
pub fn ContactMode::label(self : ContactMode) -> String {
  match self {
    Separate => "Separate"
    Stick => "Stick"
    Slip => "Slip"
  }
}

///|
/// At the static-friction limit, zero relative tangential speed counts as sticking.
pub fn classify(
  normal_impulse : Double,
  slip_speed : Double,
  tolerance~ : Double = 1.0e-12,
) -> ContactMode {
  if normal_impulse <= tolerance {
    Separate
  } else if slip_speed <= tolerance {
    Stick
  } else {
    Slip
  }
}
