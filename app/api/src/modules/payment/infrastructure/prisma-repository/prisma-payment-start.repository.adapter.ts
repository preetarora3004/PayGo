import { Approval, Prisma, PrismaClient } from "@workspace/db/client";
import { Payment, PaymentProps } from "../../domain/entities/payment";
import { runTransaction } from "./prisma-transaction";
import { ApiError } from "@workspace/api/utils/error";
import { WalletProps } from "@workspace/api/modules/wallet/domain/entities/wallet";

export class PaymentStartRepository {
    constructor(private readonly client: PrismaClient) {}

    async startPayment(arg: Payment): Promise<Payment> {
        return runTransaction<Payment>(
            async (tx: Prisma.TransactionClient) => {
                if (arg.senderWalletId === arg.receiverWalletId) {
                    throw new ApiError(400, "Cannot transfer to the same wallet");
                }

                const wallets = await tx.$queryRaw<WalletProps[]>`
                    SELECT id, funds, "userId", "createdAt"
                    FROM "Wallet"
                    WHERE id IN (${arg.senderWalletId}, ${arg.receiverWalletId})
                    ORDER BY id
                    FOR UPDATE
                `;

                const senderWallet = wallets.find(
                    wallet => wallet.id === arg.senderWalletId
                );

                const receiverWallet = wallets.find(
                    wallet => wallet.id === arg.receiverWalletId
                );

                if (!senderWallet || !receiverWallet) {
                    throw new ApiError(404, "Wallet not found");
                }

                if (senderWallet.funds < arg.amount) {
                    throw new ApiError(400, "Insufficient balance");
                }

                const debited = await tx.$executeRaw`
                    UPDATE "Wallet"
                    SET funds = funds - ${arg.amount}
                    WHERE id = ${arg.senderWalletId}
                      AND funds >= ${arg.amount}
                `;

                if (debited !== 1) {
                    throw new ApiError(400, "Insufficient balance");
                }

                const credited = await tx.$executeRaw`
                    UPDATE "Wallet"
                    SET funds = funds + ${arg.amount}
                    WHERE id = ${arg.receiverWalletId}
                `;

                if (credited !== 1) {
                    throw new ApiError(404, "Receiver wallet not found");
                }

                const payments = await tx.$queryRaw<PaymentProps[]>`
                    UPDATE "Transaction"
                    SET status = ${Approval.APPROVED}
                    WHERE id = ${arg.id}
                    RETURNING
                        id,
                        amount,
                        "idempotentKey",
                        "senderWalletId",
                        "receiverWalletId",
                        "createdAt",
                        status
                `;

                if (payments.length !== 1) {
                    throw new ApiError(404, "Payment not found");
                }

                return new Payment(payments[0] as PaymentProps);
            }
        );
    }
}
