import {z} from 'zod'

export function validation(data: unknown){
    const schema = z.object({
        name: z.string().min(2),
        email: z.email().min(1),
        password: z.string().min(8),
    })

    return schema.parse(data);
}