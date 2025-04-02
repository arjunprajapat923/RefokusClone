import { db } from "@/lib/db";
import { hash } from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";

const registerationSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .email({ message: "Invalid email" }),
  password: z
    .string({ required_error: "Password is required" })
    .min(8, "Password length should be at least 8 characters"),
  firstName: z.string({ required_error: "firstName is required" }),
  lastName: z.string({ required_error: "lastName is required" }),
});

export async function POST(req: Request): Promise<Response> {
  try {
    const body = await req.json();
    // validating the req body
    const { success, data, error } = registerationSchema.safeParse(body);
    if (!success) {
      return NextResponse.json(
        {
          error: error.flatten().fieldErrors,
        },
        {
          status: 400,
        },
      );
    }
    const { email, firstName, lastName, password } = data;

    // check for existing user
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { user: null, message: "User with same email already exists" },
        {
          status: 409,
        },
      );
    }

    console.log("hii");
    const hashedPassword = await hash(password, 10); // 10 is the salt
    const newUser = await db.user.create({
      data: {
        email,
        firstName,
        lastName,
        password: hashedPassword,
      },
    });

    const { password: newUserPassword, ...rest } = newUser;

    return NextResponse.json(
      {
        message: "User created successfully",
        user: rest,
      },
      {
        status: 201,
      },
    );
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      {
        message: "Internal server error while creating user",
      },
      {
        status: 400,
      },
    );
  }
}
