import { Wallet } from "../../../domain/entities/wallet";

export interface GetWalletRepositoryPort {
    getWallet(userId: string): Promise<Wallet | null>
}
