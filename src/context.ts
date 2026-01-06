import { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch';

export function createContext(
    opts: FetchCreateContextFnOptions & { env: Env }
) {
    const { req, resHeaders, env } = opts;

    const id = env.GymDurableObjects.idFromName("default");
    const gymDO = env.GymDurableObjects.get(id);

    return {
        req,
        resHeaders,
        gymDO,
    };
}

export type Context = Awaited<ReturnType<typeof createContext>>;