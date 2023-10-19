import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { z } from 'zod'
import bcrypt from 'bcrypt'

const registerUserSchema = z.object({
    name: z.string().min(3, { "message": "Name should not be less than 3 characters" }),
    email: z.string().email({ "message": "Please enter a valid email" }),
    password: z.string().min(5, { "message": "Password should not be less than 5 characters" }),
    verifyPassword: z.string().min(5, { "message": "Verify Password should not be less than 5 characters" })
}).refine((data) => data.password === data.verifyPassword, {
    message: "Passwords don't match",
    path: ["missmatch_passwords"]
})

export async function POST(request: NextRequest) {
    const body = await request.json()
    const validation = registerUserSchema.safeParse(body)
    if (!validation.success) {
        return NextResponse.json(validation.error.errors, { status: 400 })
    }
    const user = await prisma.user.findUnique({
        where: { email: body.email }
    })
    if (user) {
        return NextResponse.json([{ message: "User with the email already exist", path: ["user_found"] }], { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(body.password, 10)
    await prisma.user.create({
        data: {
            name: body.name,
            email: body.email,
            password: hashedPassword
        }
    })

    return NextResponse.json("success")

}   