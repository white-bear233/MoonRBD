// Shared by the PowerShell and shell builds. Serve demo/ and Pages with the
// same layout so the browser artifact never needs to walk up a directory.
import { readFileSync, writeFileSync } from "node:fs";

const here = name => new URL(name, import.meta.url);
const read = name => readFileSync(here(name), "utf8").replace(/\r\n/g, "\n");
const write = (name, text) => writeFileSync(here(name), text, "utf8");

const license = read("../LICENSE");
const notice = read("../NOTICE");
const references = read("../THIRD_PARTY_NOTICES.md");
const three = read("vendor/THREE-LICENSE.txt");
const body = read("../_build/js/release/build/demo_bridge/demo_bridge.js");

const thirdParty = `MoonRBD Browser Workbench — Third-Party Software Notices
========================================================

Distribution files relative to this document
  ./LICENSE                  Apache License, Version 2.0
  ./NOTICE                   MoonRBD and upstream attributions
  ./THIRD_PARTY_NOTICES.md   References and source links
  ./vendor/THREE-LICENSE.txt Three.js MIT license

1. MoonRBD browser core (moonrbd_core.mjs)
------------------------------------------
${notice}
2. Three.js and OrbitControls (three@0.170.0)
---------------------------------------------
The viewer loads these modules separately from the MoonBit core.

${three}`;

// Preserve the complete license texts, including their original line breaks.
const contents = `MoonRBD Browser Core — ./THIRD_PARTY_NOTICES.txt
Licensed under the Apache License, Version 2.0 (./LICENSE).

${thirdParty}
${license}`;
if (contents.includes("*/")) throw new Error("Unexpected comment terminator in notices");
const header = "/*!\n" + contents + "\n*/\n";

write("LICENSE", license);
write("NOTICE", notice);
write("THIRD_PARTY_NOTICES.md", references);
write("THIRD_PARTY_NOTICES.txt", thirdParty);
write("moonrbd_core.header.txt", header);
write("moonrbd_core.mjs", header + "\n" + body);
console.log("Built demo/moonrbd_core.mjs with the complete browser notices and license.");
