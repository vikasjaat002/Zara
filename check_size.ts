import fs from "fs";
const stats = fs.statSync("public/avatar.glb");
console.log(stats.size);
