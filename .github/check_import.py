"""Exercise the real CLI, including filesystem access on every backend."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile


def cli(command, *args, error=False):
    proc = subprocess.run(
        ["moon", "run", "cmd/moonrbd", "--target", sys.argv[1], "--",
         command, *map(str, args), "--json"],
        capture_output=True, encoding="utf-8",
    )
    if bool(proc.returncode) != error:
        raise RuntimeError(f"{proc.args}: {proc.stdout}\n{proc.stderr}")
    data = json.loads(proc.stdout)
    if error:
        assert data["error"]
    return data


with tempfile.TemporaryDirectory() as folder:
    arm = Path(folder) / "双关节 arm.xml"
    arm.write_bytes(b"\xef\xbb\xbf" + Path("demo/models/arm.urdf").read_bytes())
    info = cli("inspect", "--file", arm)
    assert info["format"] == "URDF" and info["nv"] == 2 and info["movable_mass"] == 2.3
    assert cli("dynamics", "--model", arm)["aba_rnea_err"] < 1e-10
    ball = "demo/models/drop.xml"
    assert cli("inspect", "--file", ball)["format"] == "MJCF"
    sim = cli("sim", "--file", ball, "--steps", 90)
    assert sim["dt"] == 0.003 and sim["events"][0]["kind"] == "MakeContact"
    cli("inspect", "--file", arm, "--model", "ur5", error=True)
    cli("inspect", "--file", Path(folder) / "missing.xml", error=True)
    arm.write_text("<robot><link></robot>", encoding="utf-8")
    cli("inspect", "--file", arm, error=True)
