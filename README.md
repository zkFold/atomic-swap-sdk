# zkFold Atomic Swap SDK

A TypeScript client for the Bitcoin ↔ Cardano atomic swap REST API. It works in Node.js 18+ and modern browsers using native `fetch`. The hosted testnet pairs Bitcoin Testnet3 with Cardano preprod.

## Install v0.1.0

```sh
npm install https://github.com/zkFold/atomic-swap-sdk/archive/refs/tags/v0.1.0.tar.gz
```

## Get a testnet quote

Contact zkFold at info@zkfold.io for hosted testnet API access. Set `ATOMIC_SWAP_API_KEY` in your environment. Save the following as `quote.mjs` and run `node quote.mjs`. Getting a quote requires no wallet or test funds.

```js
import { createAtomicSwapClient } from '@zkfold/atomic-swap-sdk';

const apiKey = process.env.ATOMIC_SWAP_API_KEY;
if (!apiKey) throw new Error('Set ATOMIC_SWAP_API_KEY before running this example');

const client = createAtomicSwapClient('https://btc-swap-api.zkfold.io', apiKey);
const { network } = await client.getSettings();
if (network !== 'preprod') throw new Error(`Unexpected Cardano network: ${network}`);

const { from, to } = await client.getQuote('bitcoin', '10000');
console.log(`Send ${from} satoshis on Bitcoin to receive ${to} wrapped satoshis on Cardano.`);
```

Use `'cardano'` to quote the reverse direction. Quote amounts are decimal strings in satoshis. Order history returns amounts as JSON integers. The client sends the supplied key in the `api-key` header. Browser access to the hosted service requires an approved origin. Keep private integration keys on your server.

## API coverage

| Operation | Client methods |
| --- | --- |
| Settings, quotes and balances | `getSettings`, `getQuote`, `getWbtcBalance`, `getBitcoinBlockHeight` |
| Cardano orders | `initCardano`, `getCardanoOrders`, `rejectCardano`, `refundCardano`, `revealCardano`, `addWitnessAndSubmitCardano` |
| Bitcoin orders | `initBitcoin`, `getBitcoinOrders`, `rejectBitcoin`, `unsignedRefundBitcoin`, `signedRefundBitcoin`, `unsignedRevealBitcoin`, `signedRevealBitcoin` |

Applications connect wallets, manage swap secrets, and obtain signatures. Pass the signed data to the appropriate SDK method when you intend to submit a transaction. HTTP failures raise `AtomicSwapApiError`, which exposes `status` and, when the server supplies it, `errorCode`.

For the swap lifecycle and wallet responsibilities, see the [testnet guide](https://docs.zkfold.io/bitcoin-bridge-guide/testnet).

## Development

```sh
npm ci
npm test
npm run build
```
