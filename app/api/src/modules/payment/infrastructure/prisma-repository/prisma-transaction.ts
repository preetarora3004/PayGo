import { prisma } from "@workspace/db";
import { Prisma } from "@workspace/db/client";

export async function runTransaction<T>(
    fn: (tx: Prisma.TransactionClient) => Promise<T>,
) {
    return await prisma.$transaction(fn, {
        isolationLevel: "RepeatableRead",
        timeout: 10_000,
        maxWait: 5_000,
    });
}
