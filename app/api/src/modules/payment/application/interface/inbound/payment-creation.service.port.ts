import { Wallet } from "@workspace/api/modules/wallet/domain/entities/wallet";
import { Payment } from "../../../domain/entities/payment";

export interface PaymentCreationServicePort {
    createPayment(
        senderWallet: Wallet,
        receiverWallet: Wallet,
        amount: number,
        idempotentKey: string,
    ): Promise<Payment>;
}
