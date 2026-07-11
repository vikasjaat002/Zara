import dns from 'dns';
dns.resolve4('models.readyplayer.me', (err, addresses) => {
  if (err) console.error(err);
  else console.log('addresses:', addresses);
});
