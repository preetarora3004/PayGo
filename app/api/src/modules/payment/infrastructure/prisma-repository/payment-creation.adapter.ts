import { PrismaClient } from "@workspace/db/client";
import { PaymentCreationRepositoryPort } from "../../application/interface/outbound/payment-creation.port";
import { Wallet } from "@workspace/api/modules/wallet/domain/entities/wallet";
import { Payment } from "../../domain/entities/payment";

export class PaymentCreationRepositoryAdapter implements PaymentCreationRepositoryPort {
    constructor(private readonly client: PrismaClient) { }

    async createPayment(
        senderWallet: Wallet,
        receiverWallet: Wallet,
        amount: number,
        idempotentKey: string,
    ): Promise<Payment | null> {
        const payment = await this.client.transaction.create({
            data: {
                senderWalletId: senderWallet.id,
                receiverWalletId: receiverWallet.id,
                amount: amount,
                idempotentKey: idempotentKey,
            },
            select: {
                id: true,
                amount: true,
                senderWalletId: true,
                receiverWalletId: true,
                createdAt: true,
                status: true,
                idempotentKey: true,
            },
        });

        return payment ? new Payment(payment) : null;
    }
}
