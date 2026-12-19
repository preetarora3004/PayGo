
export interface WalletProps {
    id: string;
    funds: number;
    userId: string;
    createdAt: Date;
}

export class Wallet {
    #props: WalletProps;

    constructor(args: WalletProps) {
        this.#props = args;
    }

    get id(): string {
        return this.#props.id;
    }

    get balance(): number {
        return this.#props.funds;
    }

    get userId(): string {
        return this.#props.userId;
    }

    get createdAt() {
        return this.#props.createdAt;
    }

    validateBalance(fund: number): boolean {
        return this.#props.funds >= fund;
    }
}
