import { router } from "../trpc";
import { z } from "zod";
import { equipmentRouter } from "./equipment";

export const appRouter = router({
    equipment: equipmentRouter,
});