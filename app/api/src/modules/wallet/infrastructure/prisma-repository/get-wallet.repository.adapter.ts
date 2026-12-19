import { GetWalletRepositoryPort } from "../../application/interface/outbound/get-wallet.repository.port";
import { Wallet } from "../../domain/entities/wallet";
import { PrismaClient } from "@workspace/db/client";

export class GetWalletRepositoryAdapter implements GetWalletRepositoryPort {
    constructor(private readonly client: PrismaClient) { }

    async getWallet(userId: string): Promise<Wallet | null> {
        const wallet = await this.client.wallet.findUnique({
            where: {
                userId: userId,
            },
            select: {
                id: true,
                funds: true,
                userId: true,
                createdAt: true,
            },
        });


        return wallet ? new Wallet(wallet) : null;
    }
}
