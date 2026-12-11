export class AtomicSwapApiError extends Error {
    status;
    errorCode;
    constructor(status, message, errorCode) {
        super(message);
        this.name = 'AtomicSwapApiError';
        this.status = status;
        this.errorCode = errorCode;
    }
}
export function createAtomicSwapClient(baseUrl, apiKey) {
    baseUrl = baseUrl.replace(/\/+$/, '');
    const headers = {
        'api-key': apiKey,
        'Content-Type': 'application/json;charset=utf-8',
        Accept: 'application/json;charset=utf-8',
    };
    async function handleResponse(response) {
        if (!response.ok) {
            const contentType = response.headers.get('content-type') ?? '';
            let errorPayload = null;
            if (contentType.includes('application/json')) {
                try {
                    errorPayload = (await response.json());
                }
                catch {
                    errorPayload = null;
                }
            }
            const message = errorPayload?.message ?? `HTTP error! status: ${response.status}`;
            throw new AtomicSwapApiError(response.status, message, errorPayload?.errorCode);
        }
        return response.json();
    }
    async function handleNoContent(response) {
        if (!response.ok) {
            await handleResponse(response);
        }
    }
    return {
        async getSettings() {
            const response = await fetch(`${baseUrl}/v0/settings`, { method: 'GET', headers });
            return handleResponse(response);
        },
        async getQuote(chain, sats, isTo) {
            const url = new URL(`${baseUrl}/v0/quote/${encodeURIComponent(chain)}/${encodeURIComponent(sats)}`);
            if (isTo) {
                url.searchParams.set('is_to', 'true');
            }
            const response = await fetch(url.toString(), { method: 'GET', headers });
            return handleResponse(response);
        },
        async getWbtcBalance(address) {
            const response = await fetch(`${baseUrl}/v0/cardano/wbtc-balance/${encodeURIComponent(address)}`, { method: 'GET', headers });
            return handleResponse(response);
        },
        async getBitcoinBlockHeight() {
            const response = await fetch(`${baseUrl}/v0/bitcoin/block-height`, {
                method: 'GET',
                headers,
            });
            return handleResponse(response);
        },
        async initCardano(params) {
            const response = await fetch(`${baseUrl}/v0/cardano/init`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleResponse(response);
        },
        async refundCardano(params) {
            const response = await fetch(`${baseUrl}/v0/cardano/refund`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleResponse(response);
        },
        async revealCardano(params) {
            const response = await fetch(`${baseUrl}/v0/cardano/reveal`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleResponse(response);
        },
        async addWitnessAndSubmitCardano(params) {
            const response = await fetch(`${baseUrl}/v0/cardano/add-wit-and-submit`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleResponse(response);
        },
        async rejectCardano(params) {
            const response = await fetch(`${baseUrl}/v0/cardano/reject`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleNoContent(response);
        },
        async initBitcoin(params) {
            const response = await fetch(`${baseUrl}/v0/bitcoin/init`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleResponse(response);
        },
        async unsignedRefundBitcoin(params) {
            const response = await fetch(`${baseUrl}/v0/bitcoin/unsigned-refund`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleResponse(response);
        },
        async unsignedRevealBitcoin(params) {
            const response = await fetch(`${baseUrl}/v0/bitcoin/unsigned-reveal`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleResponse(response);
        },
        async signedRefundBitcoin(params) {
            const response = await fetch(`${baseUrl}/v0/bitcoin/signed-refund`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleResponse(response);
        },
        async rejectBitcoin(params) {
            const response = await fetch(`${baseUrl}/v0/bitcoin/reject`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleNoContent(response);
        },
        async signedRevealBitcoin(params) {
            const response = await fetch(`${baseUrl}/v0/bitcoin/signed-reveal`, {
                method: 'POST',
                headers,
                body: JSON.stringify(params),
            });
            return handleResponse(response);
        },
        async getBitcoinOrders(user) {
            const response = await fetch(`${baseUrl}/v0/bitcoin/orders/${encodeURIComponent(user)}`, { method: 'GET', headers });
            return handleResponse(response);
        },
        async getCardanoOrders(user) {
            const response = await fetch(`${baseUrl}/v0/cardano/orders/${encodeURIComponent(user)}`, { method: 'GET', headers });
            return handleResponse(response);
        },
    };
}
