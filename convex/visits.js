import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const logVisit = mutation({
    args: {
        ip: v.string(),
        time: v.string(),
        ua: v.string(),
    },
    handler: async (ctx, args) => {
        await ctx.db.insert("visits", {
            ip: args.ip,
            time: args.time,
            ua: args.ua,
        });
    },
});

export const getVisits = query({
    args: {},
    handler: async (ctx) => {
        const visits = await ctx.db
            .query("visits")
            .order("desc")
            .take(1000);
        return visits;
    },
});