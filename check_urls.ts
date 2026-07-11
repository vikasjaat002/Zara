import https from "https";
function check(url) {
  const req = https.get(url, (res) => {
    console.log(res.statusCode, url);
  });
  req.on('error', e => {});
}
check("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/Xbot.glb");
check("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/Ybot.glb");
check("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/Soldier.glb");
check("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/RobotExpressive/RobotExpressive.glb");
check("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/LeePerrySmith/LeePerrySmith.glb");
check("https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Fox/glTF-Binary/Fox.glb");
check("https://models.readyplayer.me/64f026dbb4458f4a36f45511.glb");
check("https://d1a370nemizbjq.cloudfront.net/5e954a10-2f95-4aa8-b194-eaceecff6453.glb"); // RPM example?
