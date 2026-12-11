export type AddressText = string;
export type GYAddressBech32 = string;
export type GYAssetClass = string;
export type GYNatural = string;
export type GYTx = string;
export type GYTxId = string;
export type GYTxOutRef = string;
export type GYTxWitness = string;
export type SigFromHex = string;
export type HexByteStringWithLength_64 = string;
export type HexPublicKey = string;
export type Locktime = number;
export type Script = string;
export type TxFromHex = string;
export type TxHash = string;
export type OrderState = 'initiated' | 'initiator_rejected' | 'initiator_funded' | 'initiator_funded_confirmed' | 'counterparty_funded' | 'counterparty_funded_confirmed' | 'initiator_consumed_counterparty' | 'initiator_consumed_counterparty_confirmed' | 'counterparty_consumed_initiator' | 'counterparty_consumed_initiator_confirmed' | 'refunded' | 'refund_confirmed';
export interface OutPoint {
    index: number;
    txid: HexByteStringWithLength_64;
}
export interface SimpleUTxO {
    address: AddressText;
    outpoint: OutPoint;
    value: number;
}
export interface Settings {
    network: string;
    version: string;
}
export interface Quote {
    from: GYNatural;
    to: GYNatural;
}
export interface ApiErrorResponse {
    errorCode: string;
    message: string;
}
export declare class AtomicSwapApiError extends Error {
    status: number;
    errorCode?: string;
    constructor(status: number, message: string, errorCode?: string);
}
export interface InitAtomicSwapParameters {
    swap_in: GYNatural;
    swap_out: GYNatural;
    nonce: number;
    digest: HexByteStringWithLength_64;
    owner: GYAddressBech32;
    btc_address: AddressText;
    btc_intermediate_wallet: HexPublicKey;
    till: string;
}
export interface InitAtomicSwapResponse {
    output_ref: GYTxOutRef;
    tx: GYTx;
    tx_fee: GYNatural;
    tx_id: GYTxId;
}
export interface InitBitcoinAtomicSwapParameters {
    digest: HexByteStringWithLength_64;
    owner: HexPublicKey;
    till: Locktime;
    cardano_address: GYAddressBech32;
    original_owner: AddressText;
    nonce: number;
    swap_in: GYNatural;
    swap_out: GYNatural;
}
export interface InitBitcoinAtomicSwapResponse {
    htlc_address: AddressText;
    htlc_script: Script;
    locktime: Locktime;
}
export interface RefundAtomicSwapParameters {
    oref: GYTxOutRef;
    user: GYAddressBech32;
}
export interface RefundAtomicSwapResponse {
    tx: GYTx;
    tx_fee: GYNatural;
    tx_id: GYTxId;
}
export interface RevealAtomicSwapParameters {
    oref: GYTxOutRef;
    preimage: HexByteStringWithLength_64;
}
export interface RevealAtomicSwapResponse {
    tx_fee: GYNatural;
    tx_id: GYTxId;
}
export interface AddWitnessAndSubmitParameters {
    tx: GYTx;
    witness: GYTxWitness;
}
export interface RejectCardanoAtomicSwapParameters {
    init_tx_hash: GYTxId;
}
export interface UnsignedRefundBitcoinAtomicSwapParameters {
    htlc: InitBitcoinAtomicSwapResponse;
    output: SimpleUTxO;
    wallet_address: AddressText;
}
export interface UnsignedRefundBitcoinAtomicSwapResponse {
    sig_hash: HexByteStringWithLength_64;
    tx: TxFromHex;
}
export interface UnsignedRevealBitcoinAtomicSwapParameters {
    htlc: InitBitcoinAtomicSwapResponse;
    output: SimpleUTxO;
    wallet_address: AddressText;
}
export interface UnsignedRevealBitcoinAtomicSwapResponse {
    sig_hash: HexByteStringWithLength_64;
    tx: TxFromHex;
}
export interface SignedRefundBitcoinAtomicSwapParameters {
    htlc: InitBitcoinAtomicSwapResponse;
    signature: SigFromHex;
    tx: TxFromHex;
    to_submit: boolean;
}
export interface RejectBitcoinAtomicSwapParameters {
    htlc_address: AddressText;
}
export interface SignedRefundBitcoinAtomicSwapResponse {
    tx_id?: TxHash | null;
    tx: TxFromHex;
}
export interface SignedRevealBitcoinAtomicSwapParameters {
    htlc: InitBitcoinAtomicSwapResponse;
    secret: HexByteStringWithLength_64;
    signature: SigFromHex;
    tx: TxFromHex;
    cardano_init_tx_hash: GYTxId;
}
export interface SignedRevealBitcoinAtomicSwapResponse {
    tx_id: TxHash;
}
export interface BtcOrderDetails {
    btc_order_details_cardano_address: GYAddressBech32;
    btc_order_details_consume_btc_tx_hash?: TxHash | null;
    btc_order_details_consume_cardano_tx_hash?: GYTxId | null;
    btc_order_details_fund_cardano_tx_hash?: GYTxId | null;
    btc_order_details_fund_cardano_tx?: GYTx | null;
    btc_order_details_htlc_address: AddressText;
    btc_order_details_htlc_script: Script;
    btc_order_details_init_tx_hash?: TxHash | null;
    btc_order_details_locktime: Locktime;
    btc_order_details_nonce: number;
    btc_order_details_original_owner: AddressText;
    btc_order_details_owner: HexPublicKey;
    btc_order_details_recipient: HexPublicKey;
    btc_order_details_refund_tx?: TxFromHex | null;
    btc_order_details_refund_tx_hash?: TxHash | null;
    btc_order_details_secret?: HexByteStringWithLength_64 | null;
    btc_order_details_secret_hash: HexByteStringWithLength_64;
    btc_order_details_state: OrderState;
    btc_order_details_swap_in: number;
    btc_order_details_swap_out: number;
}
export interface UserOrdersResponse {
    orders: BtcOrderDetails[];
}
export interface CardanoOrderDetails {
    cardano_order_details_bitcoin_address: AddressText;
    cardano_order_details_bitcoin_intermediate_wallet: HexPublicKey;
    cardano_order_details_consume_btc_tx_hash?: TxHash | null;
    cardano_order_details_consume_cardano_tx_hash?: GYTxId | null;
    cardano_order_details_fund_btc_tx_hash?: TxHash | null;
    cardano_order_details_htlc_address?: AddressText | null;
    cardano_order_details_htlc_script?: Script | null;
    cardano_order_details_init_tx_hash: GYTxId;
    cardano_order_details_locktime?: Locktime | null;
    cardano_order_details_nonce: number;
    cardano_order_details_owner: GYAddressBech32;
    cardano_order_details_recipient: GYAddressBech32;
    cardano_order_details_refund_tx_hash?: GYTxId | null;
    cardano_order_details_secret?: HexByteStringWithLength_64 | null;
    cardano_order_details_secret_hash: HexByteStringWithLength_64;
    cardano_order_details_state: OrderState;
    cardano_order_details_swap_in: number;
    cardano_order_details_swap_out: number;
    cardano_order_details_till: string;
}
export declare function createAtomicSwapClient(baseUrl: string, apiKey: string): {
    getSettings(): Promise<Settings>;
    getQuote(chain: "cardano" | "bitcoin", sats: GYNatural, isTo?: boolean): Promise<Quote>;
    getWbtcBalance(address: GYAddressBech32): Promise<GYNatural>;
    getBitcoinBlockHeight(): Promise<number>;
    initCardano(params: InitAtomicSwapParameters): Promise<InitAtomicSwapResponse>;
    refundCardano(params: RefundAtomicSwapParameters): Promise<RefundAtomicSwapResponse>;
    revealCardano(params: RevealAtomicSwapParameters): Promise<RevealAtomicSwapResponse>;
    addWitnessAndSubmitCardano(params: AddWitnessAndSubmitParameters): Promise<GYTxId>;
    rejectCardano(params: RejectCardanoAtomicSwapParameters): Promise<void>;
    initBitcoin(params: InitBitcoinAtomicSwapParameters): Promise<InitBitcoinAtomicSwapResponse>;
    unsignedRefundBitcoin(params: UnsignedRefundBitcoinAtomicSwapParameters): Promise<UnsignedRefundBitcoinAtomicSwapResponse>;
    unsignedRevealBitcoin(params: UnsignedRevealBitcoinAtomicSwapParameters): Promise<UnsignedRevealBitcoinAtomicSwapResponse>;
    signedRefundBitcoin(params: SignedRefundBitcoinAtomicSwapParameters): Promise<SignedRefundBitcoinAtomicSwapResponse>;
    rejectBitcoin(params: RejectBitcoinAtomicSwapParameters): Promise<void>;
    signedRevealBitcoin(params: SignedRevealBitcoinAtomicSwapParameters): Promise<SignedRevealBitcoinAtomicSwapResponse>;
    getBitcoinOrders(user: AddressText): Promise<UserOrdersResponse>;
    getCardanoOrders(user: GYAddressBech32): Promise<CardanoOrderDetails[]>;
};
export type AtomicSwapClient = ReturnType<typeof createAtomicSwapClient>;
