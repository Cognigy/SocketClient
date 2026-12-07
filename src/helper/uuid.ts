import { v4 } from "uuid";

// Internet Explorer 11 exposes the Web Crypto API as `msCrypto` instead of `crypto`
declare const msCrypto: Pick<Crypto, "getRandomValues"> | undefined;

/**
 * Generates a v4 uuid.
 *
 * uuid 11 only reads `crypto.getRandomValues` and throws when it is missing,
 * which is the case in Internet Explorer 11. There we hand uuid the random
 * bytes from `msCrypto`, so the ids stay cryptographically random.
 */
export const generateUuid = (): string => {
    const hasCrypto = typeof crypto !== "undefined" && !!crypto.getRandomValues;

    if (!hasCrypto && typeof msCrypto !== "undefined" && msCrypto.getRandomValues) {
        return v4({
            rng: () => msCrypto.getRandomValues(new Uint8Array(16)),
        });
    }

    return v4();
};
