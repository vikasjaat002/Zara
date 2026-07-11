const urls = [
  "https://models.readyplayer.me/646dff2caed8c8f00db1c5ae.glb",
  "https://models.readyplayer.me/658b0933f88ce14dc4670dc4.glb", // a common one?
  "https://models.readyplayer.me/63b8cddbcf1297e59c5cb2ed.glb",
];
async function check() {
  for (let u of urls) {
    const res = await fetch(u);
    console.log(u, res.status);
  }
}
check();
