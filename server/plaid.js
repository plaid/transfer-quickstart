const PLAID_ENV = (process.env.PLAID_ENV || "sandbox").toLowerCase();
const { PlaidClient, PlaidEnvironment } = require("plaid");

/**
 * Set up the Plaid Client Library. The client includes our CLIENT_ID and
 * SECRET in every request to the Plaid API.
 */
const plaidClient = new PlaidClient({
  clientId: process.env.PLAID_CLIENT_ID,
  secret: process.env.PLAID_SECRET,
  version: "2020-09-14",
  environment:
    PLAID_ENV === "production"
      ? PlaidEnvironment.Production
      : PlaidEnvironment.Sandbox,
});

module.exports = { plaidClient };
