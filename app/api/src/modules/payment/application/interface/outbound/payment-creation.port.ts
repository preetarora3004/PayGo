import { Payment } from "../../../domain/entities/payment";
import { Wallet } from "@workspace/api/modules/wallet/domain/entities/wallet";

export interface PaymentCreationRepositoryPort {
    createPayment(
        senderWallet: Wallet,
        receiverWallet: Wallet,
        amount: number,
        idempotentKey: string,
    ): Promise<Payment | null>;
}
