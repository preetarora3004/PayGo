import { Prisma } from "@workspace/db/client";

export class Retry {
    #retryAttempt: number = 3;

    async retrySerializable<T>(data: T, fn: (arg: T) => Promise<T>) {
        var attempt = 0;
        var payment: T;

        while (attempt < this.#retryAttempt) {
            try {
                payment = await fn(data);

                return payment;
            } catch (err) {
                if (err instanceof Prisma.PrismaClientKnownRequestError) {
                    if (err.code !== "P40001" || attempt === this.#retryAttempt - 1) {
                        throw err;
                    }
                }
                attempt++;
            }

            await this.#sleep(attempt);
        }
    }

    async #sleep(attempt: number) {
        const delay = this.#calculatedelay(attempt);
        return new Promise((resolve) => setTimeout(resolve, delay));
    }

    #calculatedelay(attempt: number) {
        const maxDelay = this.#calculateMaxDelay(attempt);
        return 100 + Math.random() * (maxDelay - 100);
    }

    #calculateMaxDelay(attempt: number) {
        return Math.min(8000, 2000 * 2 ** attempt);
    }
}
