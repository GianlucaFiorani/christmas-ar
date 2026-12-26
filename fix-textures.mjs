import { readFileSync, writeFileSync } from "node:fs";

const file = "public/assets/models/bestia3D.fbx";
const data = readFileSync(file);

for (const [from, to] of [
  [".fbm/Image_0", ".fbm/Img.jpg"],
  [".fbm/Image_2", ".fbm/Nrm.jpg"],
]) {
  let count = 0;
  for (let i = data.indexOf(from); i !== -1; i = data.indexOf(from, i + 1)) {
    data.write(to, i, "latin1");
    count++;
  }
  console.log(`${from} -> ${to}: ${count}`);
}

writeFileSync(file, data);