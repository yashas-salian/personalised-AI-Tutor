import { Context } from "hono";
import { getPrismaClient } from "../utils/prisma";

export class getTopicController{
    static async getTopic(c:Context){
        try {
            const prisma = getPrismaClient("prisma://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza19Qbkp0RmpnbFZlLWVoc3h5WjlFd1kiLCJhcGlfa2V5IjoiMDFLM0VKRFRKWFZHUFhOQUNZSDlZUzJaWEIiLCJ0ZW5hbnRfaWQiOiI2ODI1MzU5ODc5ODcyZGJhZTZhNzBiMDY1Y2I5MWMwMjEwYjUzOWM2NmViMjZkNTgyMmFjYmFjZTM1ZjRmNWI4IiwiaW50ZXJuYWxfc2VjcmV0IjoiMjY0YjBiMTItMzJhZi00MTU0LThhMTMtOWM1N2JhN2UyNGZmIn0.KZBV2WZrk4DcGgTzSbNYg2Ae9pnpyCYWXNcRPvM_GRs")
            const topics = await prisma.topic.findMany({
                select: {
                    Name: true,
                },
            })
            return c.json({
                topics: topics
            })
        } catch (error) {
            
        }
    }
}