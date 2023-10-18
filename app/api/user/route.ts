import prisma from "@/prisma/client"
import { NextRequest, NextResponse } from "next/server"
import {z} from 'zod'

const userSchema = z.object({
    name : z.string().min(3, { "message": "Name should not be less than 3 characters" }).max(255),
})

export async function PUT(request: NextRequest ) {
    const body = await request.json()
    const validation = userSchema.safeParse(body)
    if(!validation.success){
        return NextResponse.json(validation.error.errors , {status : 400})
    }
    const user = await prisma.user.findUnique({
        where : {id :body.id}
    })
    if(!user) return NextResponse.json({
        error : 'User not found',
        status : 404
    })

    const updatedUser = await prisma.user.update({
        where : {id : user.id},
        data : {
            name : body.name,
        }
    })
    return NextResponse.json(updatedUser)

}