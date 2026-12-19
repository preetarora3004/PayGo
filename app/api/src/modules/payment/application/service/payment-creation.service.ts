import { Wallet } from "@workspace/api/modules/wallet/domain/entities/wallet";
import { Payment } from "../../domain/entities/payment";
import { PaymentCreationServicePort } from "../interface/inbound/payment-creation.service.port";
import { PaymentCreationRepositoryPort } from "../interface/outbound/payment-creation.port";
import { ApiError } from "@workspace/api/utils/error";

export class PaymentCreationAdapter implements PaymentCreationServicePort {
    constructor(
        private readonly paymentCreationRepository: PaymentCreationRepositoryPort,
    ) { }

    async createPayment(
        senderWallet: Wallet,
        receiverWallet: Wallet,
        amount: number,
        idempotentKey: string,
    ): Promise<Payment> {
        const payment = await this.paymentCreationRepository.createPayment(
            senderWallet,
            receiverWallet,
            amount,
            idempotentKey,
        );

        if (!payment)
            throw new ApiError(400, "Unable to create payment at this moment");

        return payment;
    }
}
