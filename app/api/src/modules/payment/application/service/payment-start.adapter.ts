import { Payment } from "../../domain/entities/payment";
import { PaymentStartRepository } from "../../infrastructure/prisma-repository/prisma-payment-start.repository.adapter";
import { Retry } from "../utility/retry";

export class PaymentStartService {
    constructor(
        private readonly paymentStartRepository: PaymentStartRepository,
        private readonly retry: Retry,
    ) { }

    async startPayment(arg: Payment) {
        const payment = await this.retry.retrySerializable<Payment>(
            arg,
            this.paymentStartRepository.startPayment,
        );

        return payment ? payment as Payment : null;
    }
}
