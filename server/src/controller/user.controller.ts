

import { Context } from "hono";
import { loginSchema, registerSchema } from "../model/user.model";
import { getPrismaClient } from "../utils/prisma";


export class userController {
    static async register( c:Context){
            try {
            const body = await c.req.json()
            const isvalid  = registerSchema.safeParse(body)
            if (!isvalid.success){
                return c.json({
                    message : 'Invalid inputs'
                })
            }
            const prisma  =  getPrismaClient("prisma://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza19Qbkp0RmpnbFZlLWVoc3h5WjlFd1kiLCJhcGlfa2V5IjoiMDFLM0VKRFRKWFZHUFhOQUNZSDlZUzJaWEIiLCJ0ZW5hbnRfaWQiOiI2ODI1MzU5ODc5ODcyZGJhZTZhNzBiMDY1Y2I5MWMwMjEwYjUzOWM2NmViMjZkNTgyMmFjYmFjZTM1ZjRmNWI4IiwiaW50ZXJuYWxfc2VjcmV0IjoiMjY0YjBiMTItMzJhZi00MTU0LThhMTMtOWM1N2JhN2UyNGZmIn0.KZBV2WZrk4DcGgTzSbNYg2Ae9pnpyCYWXNcRPvM_GRs")
            // console.log("prisma client created")
            const userFound = await prisma.user.findFirst({
                where : {
                    Email: body.email,
                }
            })
            // console.log('test 1')
            if (!userFound){
                const user = await prisma.user.create({
                    data:{
                        Email: body.email,
                        Password: body.password,
                        // Username: body.username,
                        // Std: body.std
                    }
                })
                return c.json({
                    ID : user.id,
                    userDetails : user,
                    message : 'registration Successfull',
                    success : true
                },201)
            }
            return c.json({
            message : 'registration Unsuccessfull',
            success : false
            },400)
        }
        catch(e){
            return c.json({
                error : true,
                message : e instanceof Error ? e.message : "Unknown error",
                success : false
            },500)
        }
        }
    
    
    static async login( c:Context ){
        try{
            const body = await c.req.json()
            const isvalid  = loginSchema.safeParse(body)
            if (!isvalid.success){
                return c.json({
                    message : 'Invalid inputs'
                })
            }
            const prisma  =  getPrismaClient("prisma://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza19Qbkp0RmpnbFZlLWVoc3h5WjlFd1kiLCJhcGlfa2V5IjoiMDFLM0VKRFRKWFZHUFhOQUNZSDlZUzJaWEIiLCJ0ZW5hbnRfaWQiOiI2ODI1MzU5ODc5ODcyZGJhZTZhNzBiMDY1Y2I5MWMwMjEwYjUzOWM2NmViMjZkNTgyMmFjYmFjZTM1ZjRmNWI4IiwiaW50ZXJuYWxfc2VjcmV0IjoiMjY0YjBiMTItMzJhZi00MTU0LThhMTMtOWM1N2JhN2UyNGZmIn0.KZBV2WZrk4DcGgTzSbNYg2Ae9pnpyCYWXNcRPvM_GRs")
            // console.log("prisma client created")
            const userFound = await prisma.user.findFirst({
                where : {
                    Email: body.email,
                    Password : body.password
                }
            })
            // console.log('test 1')
            if (!userFound){
                return c.json({
                message : 'Login Unsuccessfull',
                success : false
                },400)
            }
            return c.json({
                ID : userFound.id,
                userDetails : userFound,
                message : 'Login Successfull',
                success : true
            },201)
        }
        catch(e){
            return c.json({
                error : true,
                message : e instanceof Error ? e.message : "Unknown error",
                success : false
            },500)
        }
    }

    static async getUserById(c:Context){
        try{
            const {id} = c.req.query()
            if (!id){
                return c.json({
                    message: "ID not given",
                    success : false,
                }, 500)
            }
            const prisma = getPrismaClient(c.env.DATABASE_URL)
            // console.log("prisma ckient creatred")
            const data = await prisma.user.findUnique({
                where:{
                    id : 1
                }
            })
            if (!data) throw new Error("User not found")
            // await redisSingleton.Set(c, cacheKey, data)
            return c.json({
                    message: "User details fetched successfully",
                    data : data,
                    success : true,
                    method : "Database hit"
                }, 200)
        }
        catch(e){
            // console.error(e)
            return c.json({
                error : true,
                message : e instanceof Error ? e.message : "Unknown error",
                success : false
            },500)
        }
    }
}