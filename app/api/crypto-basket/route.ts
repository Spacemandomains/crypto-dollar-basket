import { paidRoute } from "@/lib/x402";
import { cryptoBasketHandler } from "@/lib/services/crypto-basket";
export const { POST, GET } = paidRoute("crypto-basket", cryptoBasketHandler);
