import assert from 'node:assert/strict';
import test from 'node:test';
import { AtomicSwapApiError, createAtomicSwapClient } from '@zkfold/atomic-swap-sdk';

const baseUrl = 'https://swaps.example';
const client = createAtomicSwapClient(baseUrl + '/', 'example-key');
const btcOrder = {
  btc_order_details_swap_in: 10000,
  btc_order_details_swap_out: 9900,
  btc_order_details_refund_tx_hash: null,
};
const cardanoOrder = {
  cardano_order_details_swap_in: 20000,
  cardano_order_details_swap_out: 19940,
  cardano_order_details_refund_tx_hash: 'abcd',
};

// No network requests are made. The fixtures exercise the distinct JSON formats and empty responses.
const htlc = { htlc_address: 'test-address', htlc_script: '00', locktime: 10 };
const output = { address: htlc.htlc_address, outpoint: { index: 0, txid: 'ab'.repeat(32) }, value: 10000 };
const unsignedRequest = { htlc, output, wallet_address: 'test-wallet' };
const unsignedTx = { tx: '00', sig_hash: 'ef'.repeat(32) };
const signedRefund = { htlc, signature: '00', tx: unsignedTx.tx, to_submit: false };
const signedReveal = { htlc, signature: '00', tx: '00', secret: 'aa'.repeat(32), cardano_init_tx_hash: 'cd'.repeat(32) };
const cardanoTx = { tx: '00', tx_id: 'ab'.repeat(32), tx_fee: '150000' };
const swap = { nonce: 1, digest: 'ab'.repeat(32), owner: 'test-owner', swap_in: '10000', swap_out: '9900' };
const initBtc = { ...swap, cardano_address: 'test-owner', original_owner: 'test-wallet', till: 10 };
const initCardano = { ...swap, btc_intermediate_wallet: '02', btc_address: 'test-wallet', till: '2026-01-01T00:00:00Z' };

const reads = [
  ['getSettings', [], 'settings', { network: 'preprod', version: '0.1.0.0' }],
  ['getQuote', ['bitcoin', '10000'], 'quote/bitcoin/10000', { from: '10000', to: '9900' }],
  ['getQuote', ['cardano', '10000', true], 'quote/cardano/10000?is_to=true', { from: '10031', to: '10000' }],
  ['getWbtcBalance', ['wallet/test'], 'cardano/wbtc-balance/wallet%2Ftest', '10000'],
  ['getBitcoinBlockHeight', [], 'bitcoin/block-height', 12345],
  ['getBitcoinOrders', ['wallet/test'], 'bitcoin/orders/wallet%2Ftest', { orders: [btcOrder] }],
  ['getCardanoOrders', ['wallet/test'], 'cardano/orders/wallet%2Ftest', [cardanoOrder]],
];

const writes = [
  ['initCardano', initCardano, 'cardano/init', { ...cardanoTx, output_ref: cardanoTx.tx_id + '#0' }],
  ['refundCardano', { oref: 'abc#0', user: 'test-owner' }, 'cardano/refund', cardanoTx],
  ['revealCardano', { oref: 'abc#0', preimage: signedReveal.secret }, 'cardano/reveal', { tx_id: cardanoTx.tx_id, tx_fee: '150000' }],
  ['addWitnessAndSubmitCardano', { tx: '00', witness: '00' }, 'cardano/add-wit-and-submit', cardanoTx.tx_id],
  ['rejectCardano', { init_tx_hash: cardanoTx.tx_id }, 'cardano/reject', undefined],
  ['initBitcoin', initBtc, 'bitcoin/init', htlc],
  ['unsignedRefundBitcoin', unsignedRequest, 'bitcoin/unsigned-refund', unsignedTx],
  ['unsignedRevealBitcoin', unsignedRequest, 'bitcoin/unsigned-reveal', unsignedTx],
  ['signedRefundBitcoin', signedRefund, 'bitcoin/signed-refund', { tx: '00', tx_id: null }],
  ['signedRefundBitcoin', { ...signedRefund, to_submit: true }, 'bitcoin/signed-refund', { tx: '00', tx_id: 'ab'.repeat(32) }],
  ['signedRevealBitcoin', signedReveal, 'bitcoin/signed-reveal', { tx_id: 'ab'.repeat(32) }],
  ['rejectBitcoin', { htlc_address: htlc.htlc_address }, 'bitcoin/reject', undefined],
];

for (const [method, args, path, result] of reads) {
  test('GET /v0/' + path, async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch', async (url, init) => {
      assert.equal(url, baseUrl + '/v0/' + path);
      assert.equal(init.method, 'GET');
      assert.equal(init.headers['api-key'], 'example-key');
      assert.equal(init.body, undefined);
      return Response.json(result);
    });
    assert.deepEqual(await client[method](...args), result);
    assert.equal(fetch.mock.callCount(), 1);
  });
}

for (const [method, body, path, result] of writes) {
  test('POST /v0/' + path + (method === 'signedRefundBitcoin' ? ' submit=' + body.to_submit : ''), async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch', async (url, init) => {
      assert.equal(url, baseUrl + '/v0/' + path);
      assert.equal(init.method, 'POST');
      assert.equal(init.headers['api-key'], 'example-key');
      assert.match(init.headers['Content-Type'], /^application\/json/);
      assert.deepEqual(JSON.parse(init.body), body);
      return result === undefined ? new Response(null, { status: 200 }) : Response.json(result);
    });
    assert.deepEqual(await client[method](body), result);
    assert.equal(fetch.mock.callCount(), 1);
  });
}

test('HTTP errors retain the status and structured API error', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json(
    { errorCode: 'EXAMPLE_CODE', message: 'Example error' }, { status: 400 },
  ));
  await assert.rejects(client.getSettings(), (error) => {
    assert.ok(error instanceof AtomicSwapApiError);
    assert.equal(error.status, 400);
    assert.equal(error.errorCode, 'EXAMPLE_CODE');
    assert.equal(error.message, 'Example error');
    return true;
  });
});
