import { ApiError } from "@workspace/api/utils/error";
import { Wallet } from "../../domain/entities/wallet";
import type { WalletServicePort } from "../interface/inbound/get-wallet.service.port";
import { GetWalletRepositoryPort } from "../interface/outbound/get-wallet.repository.port";

export class WalletServiceAdapter implements WalletServicePort {
    constructor(private readonly getWalletRepository: GetWalletRepositoryPort) { }

    public async getWallet(userId: string): Promise<Wallet> {
        const wallet = await this.getWalletRepository.getWallet(userId);

        if (!wallet) throw new ApiError(404, "Wallet not found");

        return wallet;
    }
}
