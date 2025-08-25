import { Context } from "hono";
import { generateQuestions, generateYtLinks } from "../utils/gemini";
import { getPrismaClient } from "../utils/prisma";
import { da } from "zod/locales";

export class testController {
    static async initialTest(c: Context) {
        try {
            const grade = c.req.query('grade') ?? '';
            const subject = c.req.query('subject') ?? 'maths';
            const topic = c.req.query('topic') ?? '';

            if (!grade || !subject || !topic) {
                return c.json({ 
                    success: false,
                    error: "All parameters (grade, subject, topic) are required" 
                }, 400);
            }

            // Remove redundant check since we already check above
            const result = await generateQuestions({
                c,
                subject,
                topic,
                level: grade,
                questionCount: 5
            });

            if (!result) {
                return c.json({
                    success: false,
                    error: "Failed to generate questions",
                    // debug: result.debug
                }, 500);
            }

            return c.json({
                success: true,
                data: result,
                // debug: result.debug
            }, 200);
        } catch (e) {
            return c.json({
                error: true,
                message: e instanceof Error ? e.message : "unknown error",
                success: false,
            }, 500);
        }
    }

    static async Test(c: Context) {
        try {
            const grade = c.req.query('grade') ?? '';
            const subject = c.req.query('subject') ?? '';
            const topic = c.req.query('topic') ?? '';
            
            if (!subject) {
                return c.json({ 
                    success: false,
                    error: "Subject is required" 
                }, 400);
            }

            const response = await generateQuestions({
                c,
                subject,
                topic,
                level: grade,
                questionCount: 5
            });

            return c.json({
                success: true,
                data: response
            }, 200);
        } catch (error) {
            return c.json({
                error: true,
                message: error instanceof Error ? error.message : "unknown error",
                success: false,
            }, 500);
        }
    }   
    static async getYtLinks(c: Context){
        try {
            const grade = c.req.query('grade') ?? '';
            const subject = c.req.query('subject') ?? '';
            const topic = c.req.query('topic') ?? '';
            const subtopic = c.req.query('subtopic') ?? '';
            const level = c.req.query('level') ?? '';
            const response = await generateYtLinks({
                c,
                std:grade,
                subject,
                topic,
                subtopic,
                level,
            })
            return response
        } catch (error) {
            return c.json({
                error: true,
                message: error instanceof Error ? error.message : "unknown error",
                success: false,
            }, 500);
        }
    }
    static async updateScore(c: Context){
        try {
            const body = await c.req.json()
            const score  = body.score
            const name : string = body.name
            const prisma = getPrismaClient("prisma://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza19Qbkp0RmpnbFZlLWVoc3h5WjlFd1kiLCJhcGlfa2V5IjoiMDFLM0VKRFRKWFZHUFhOQUNZSDlZUzJaWEIiLCJ0ZW5hbnRfaWQiOiI2ODI1MzU5ODc5ODcyZGJhZTZhNzBiMDY1Y2I5MWMwMjEwYjUzOWM2NmViMjZkNTgyMmFjYmFjZTM1ZjRmNWI4IiwiaW50ZXJuYWxfc2VjcmV0IjoiMjY0YjBiMTItMzJhZi00MTU0LThhMTMtOWM1N2JhN2UyNGZmIn0.KZBV2WZrk4DcGgTzSbNYg2Ae9pnpyCYWXNcRPvM_GRs")  
            const updateScore = await prisma.subTopic.update({
                where:{
                    Name: name
                },
                data:{
                    score
                }
            })
            return c.json({
                updateScore
            })
        } catch (error) {
            return c.json({
                error: true,
                message: error instanceof Error ? error.message : "unknown error",
                success: false,
            }, 500);
        }

    }
    static async getScore(c: Context){
        try {
            const body = await c.req.json()
            // const score  = body.score
            const name : string = body.name
            const prisma = getPrismaClient("prisma://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza19Qbkp0RmpnbFZlLWVoc3h5WjlFd1kiLCJhcGlfa2V5IjoiMDFLM0VKRFRKWFZHUFhOQUNZSDlZUzJaWEIiLCJ0ZW5hbnRfaWQiOiI2ODI1MzU5ODc5ODcyZGJhZTZhNzBiMDY1Y2I5MWMwMjEwYjUzOWM2NmViMjZkNTgyMmFjYmFjZTM1ZjRmNWI4IiwiaW50ZXJuYWxfc2VjcmV0IjoiMjY0YjBiMTItMzJhZi00MTU0LThhMTMtOWM1N2JhN2UyNGZmIn0.KZBV2WZrk4DcGgTzSbNYg2Ae9pnpyCYWXNcRPvM_GRs")  
            const getScore = await prisma.subTopic.findFirst({
                where:{
                    Name: name
                }
            })
            return c.json({
                score: getScore?.score
            })
        } catch (error) {
            return c.json({
                error: true,
                message: error instanceof Error ? error.message : "unknown error",
                success: false,
            }, 500);
        }

    }
}

