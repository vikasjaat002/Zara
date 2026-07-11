import dns from 'dns';
const resolver = new dns.Resolver();
resolver.setServers(['8.8.8.8']);
resolver.resolve4('models.readyplayer.me', (err, addresses) => {
  if (err) console.error(err);
  else console.log('addresses:', addresses);
});
