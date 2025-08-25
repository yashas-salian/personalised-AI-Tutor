import { Context } from "hono";
import { getPrismaClient } from "../utils/prisma";

export class getSubTopicController{
    static async getsubTopic(c:Context){
        try {
            const body = await c.req.json()
            const prisma = getPrismaClient("prisma://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza19Qbkp0RmpnbFZlLWVoc3h5WjlFd1kiLCJhcGlfa2V5IjoiMDFLM0VKRFRKWFZHUFhOQUNZSDlZUzJaWEIiLCJ0ZW5hbnRfaWQiOiI2ODI1MzU5ODc5ODcyZGJhZTZhNzBiMDY1Y2I5MWMwMjEwYjUzOWM2NmViMjZkNTgyMmFjYmFjZTM1ZjRmNWI4IiwiaW50ZXJuYWxfc2VjcmV0IjoiMjY0YjBiMTItMzJhZi00MTU0LThhMTMtOWM1N2JhN2UyNGZmIn0.KZBV2WZrk4DcGgTzSbNYg2Ae9pnpyCYWXNcRPvM_GRs")
            const subTopic = await prisma.subTopic.findMany({
                where:{
                    topicName: body.topic
                },
                select: {
                    Name: true,
                    score: true
                },
            })
            const enriched = subTopic.map(s => ({
                ...s,
                isUnlocked: s.score >= 50
                }));
            return c.json({
                success: true,
                data: enriched,
            })
        } catch (error) {
            
        }
    }
}