import https from "https";
import fs from "fs";
const url = "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/RobotExpressive/RobotExpressive.glb";
https.get(url, (res) => {
  res.pipe(fs.createWriteStream("public/avatar.glb"));
});
