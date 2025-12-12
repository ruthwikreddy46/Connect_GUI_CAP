const cds = require('@sap/cds');

module.exports = async (srv) => {
  // Using CDS API      
  const Z301646_SAMPLE_SRV = await cds.connect.to("Z301646_SAMPLE_SRV");
  srv.on('READ', 'ZVBRKSet', req => Z301646_SAMPLE_SRV.run(req.query));
  srv.on('READ', 'ZVBRPSet', req => Z301646_SAMPLE_SRV.run(req.query));
}