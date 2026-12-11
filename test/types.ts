// Check the public declarations, including distinctions JSON cannot express in runtime tests.
import type {
  AtomicSwapClient,
  BtcOrderDetails,
  CardanoOrderDetails,
  Quote,
  SignedRefundBitcoinAtomicSwapResponse,
} from '@zkfold/atomic-swap-sdk';

declare function expectType<T>(value: T): void;
declare const btc: BtcOrderDetails;
declare const cardano: CardanoOrderDetails;
declare const quote: Quote;
declare const refund: SignedRefundBitcoinAtomicSwapResponse;

expectType<number>(btc.btc_order_details_swap_in);
expectType<number>(btc.btc_order_details_swap_out);
expectType<number>(cardano.cardano_order_details_swap_in);
expectType<number>(cardano.cardano_order_details_swap_out);
expectType<string>(quote.from);
expectType<string>(quote.to);
expectType<string>(refund.tx);
expectType<string | null | undefined>(btc.btc_order_details_refund_tx_hash);

const unsubmitted: SignedRefundBitcoinAtomicSwapResponse = { tx: '00', tx_id: null };
const olderUnsubmitted: SignedRefundBitcoinAtomicSwapResponse = { tx: '00' };
// @ts-expect-error A signed refund always includes the transaction, even before broadcast.
const missingTransaction: SignedRefundBitcoinAtomicSwapResponse = {};

expectType<Pick<BtcOrderDetails, 'btc_order_details_refund_tx_hash'>>({
  btc_order_details_refund_tx_hash: null,
});
expectType<Pick<CardanoOrderDetails, 'cardano_order_details_locktime'>>({
  cardano_order_details_locktime: null,
});
expectType<Promise<SignedRefundBitcoinAtomicSwapResponse>>(
  ({} as AtomicSwapClient).signedRefundBitcoin({} as Parameters<AtomicSwapClient['signedRefundBitcoin']>[0]),
);
