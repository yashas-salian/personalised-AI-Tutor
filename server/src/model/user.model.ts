import { z } from 'zod'

export const loginSchema = z.object({
    email : z.string().email('Invalid email address'),
    password : z.string().min(6, 'Password must be atleast of 6 characters')
}) 

export const registerSchema = z.object({
    // username : z.string().nonempty('Provide username'),
    email : z.string().email('Invalid email address'),
    password : z.string().min(6, 'Password must be atleast of 6 characters'),
    // std : z.string().nonempty('Provide std'),
    // level : z.string().optional(),
})