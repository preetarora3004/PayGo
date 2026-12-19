import { Wallet } from "../../../domain/entities/wallet";

export interface WalletServicePort {
    getWallet(userId: string): Promise<Wallet>;
}
