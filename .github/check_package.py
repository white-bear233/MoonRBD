"""Check the published guide against the local archive without registry access."""
from pathlib import Path
import re
import subprocess
import tempfile
from zipfile import ZipFile


def main():
    manifest = Path("moon.mod").read_text(encoding="utf-8")
    version = re.search(r'^version\s*=\s*"([^"]+)"', manifest, re.M)[1]
    module = f"white-bear233/moonrbd@{version}"
    archive = Path(f"_build/publish/white-bear233-moonrbd-{version}.zip")
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        lib = root / "library"
        client = root / "client"
        example = client / "cmd/gravity"
        example.mkdir(parents=True)
        with ZipFile(archive) as package:
            for required in ["LICENSE", "NOTICE", "moon.mod", "MOONCAKES.md"]:
                package.getinfo(required)
            package.extractall(lib)

        guide = (lib / "MOONCAKES.md").read_text(encoding="utf-8")
        if f"moon add {module}" not in guide:
            raise ValueError("Update the install command in MOONCAKES.md")
        imports, source = re.findall(r"```moonbit\n(.*?)```", guide, re.S)
        (example / "moon.pkg").write_text(imports, encoding="utf-8")
        (example / "main.mbt").write_text(source, encoding="utf-8")
        (client / "moon.mod").write_text(
            f'name = "local/example"\nversion = "0.1.0"\nimport {{ "{module}", }}\n',
            encoding="utf-8",
        )
        subprocess.run(["moon", "work", "init", "library", "client"], cwd=root, check=True)
        output = subprocess.check_output(
            ["moon", "run", "cmd/gravity", "--target", "wasm-gc"],
            cwd=client, encoding="utf-8",
        )
        torque, acceleration = map(float, re.findall(r"^\w+ = (\S+)", output, re.M))
        print(f"J2 = {torque} N m, a2 = {acceleration} rad/s^2")
        if not (-47.17 < torque < -47.15 and abs(acceleration) < 1e-10):
            raise ValueError("Unexpected gravity compensation result")


if __name__ == "__main__":
    main()
