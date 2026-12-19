import { Approval } from "@workspace/db/client";

export interface PaymentProps {
    id: string;
    amount: number;
    idempotentKey: string;
    receiverName?: string;
    senderName?: string;
    description?: string;
    senderWalletId: string;
    receiverWalletId: string;
    createdAt: Date;
    status: Approval;
}

export class Payment {
    #props: PaymentProps;

    constructor(args: PaymentProps) {
        this.#props = args;
    }

    get id(): string {
        return this.#props.id;
    }

    get amount(): number {
        return this.#props.amount;
    }

    get senderWalletId(): string {
        return this.#props.senderWalletId;
    }

    get receiverWalletId(): string {
        return this.#props.receiverWalletId;
    }

    get senderName(): string | undefined {
        return this.#props.senderName;
    }

    get receiverName(): string | undefined {
        return this.#props.receiverName;
    }

    get createdAt(): Date {
        return this.#props.createdAt;
    }

    get status(): Approval {
        return this.#props.status;
    }

    get idempotentKey() {
        return this.#props.idempotentKey;
    }

    set status(status: Approval) {
        this.#props.status = status;
    }
}
