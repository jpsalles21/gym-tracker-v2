import { DurableObject, env } from "cloudflare:workers";
import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { createContext } from './context';
import { appRouter } from "./routers/_app";
import { migrate } from "drizzle-orm/durable-sqlite/migrator";
import { drizzle, type DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite"
import { equipmentTable } from "./db/schema";
import migrations from "../drizzle/migrations";
import { eq } from "drizzle-orm";

export class GymDurableObject extends DurableObject<Env> {

	storage: DurableObjectStorage;
	db: DrizzleSqliteDODatabase;

	constructor(ctx: DurableObjectState, env: Env) {
		super(ctx, env);
		this.storage = ctx.storage;
		this.db = drizzle(this.storage, { logger: false })

		ctx.blockConcurrencyWhile(async () => {
			await this._migrate();
		});
	}

	async _migrate() {
		migrate(this.db, migrations);
	}

	async listEquipment() {
		return this.db.select().from(equipmentTable);
	}

	async createEquipment(input: {
		name: string,
		category: string,
		notes?: string | null;
	}) {
		const id = crypto.randomUUID();
		const createdAt = new Date().toISOString();

		await this.db.insert(equipmentTable).values({
			id,
			name: input.name,
			category: input.category,
			status: "active",
			notes: input.notes ?? null,
			createdAt,
		});
		return { id };
	}	

	async deleteEquipment(id: string) {
		return await this.db.delete(equipmentTable).where(eq(equipmentTable.id, id))
	}

}

export default {
  async fetch(request: Request, env: Env) {
    return fetchRequestHandler({
      endpoint: '/trpc',
      req: request,
      router: appRouter,
      createContext: (opts) => createContext({ ...opts, env }),
    });
  },
};