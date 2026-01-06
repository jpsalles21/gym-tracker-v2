import { router, publicProcedure } from "../trpc";
import { string, z } from "zod";

export const equipmentRouter = router({
    list: publicProcedure
        .query(async ({ ctx }) => {
            return ctx.gymDO.listEquipment();
        }),

    create: publicProcedure
        .input(
            z.object({
                name: z.string(),
                category: z.string(),
                notes: z.string().nullable(),
            })
        )
        .mutation(async ({ctx, input }) => {
            const res = await ctx.gymDO.createEquipment(input);
            return res;
        }),

    delete: publicProcedure
    .input(
        z.object({
            id: z.string(),
        })
    )
    .mutation(async ({ ctx, input}) => {
        const res = ctx.gymDO.deleteEquipment(input.id);
        return res;
    })


})