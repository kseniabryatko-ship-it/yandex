import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    visits: defineTable({
        ip: v.string(),
        time: v.string(),
        ua: v.string(),
    }),
});