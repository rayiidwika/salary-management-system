// src/app/api/login/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // --- LOGIKA SIMULASI LOGIN ---
    // Di sini biasanya Anda mengecek email & password ke database (Prisma/Drizzle/MySQL)
    
    // CONTOH: Jika email admin, beri role ADMIN. Jika lainnya, beri role USER.
    const role = email === "admin@gmail.com" ? "ADMIN" : "USER";

    // Data user yang akan dikirim balik ke Frontend
    const userData = {
      id: "1",
      name: "User NusaPay",
      email: email,
      role: role // DATA INI YANG SANGAT PENTING UNTUK REDIRECT
    };

    return NextResponse.json({
      message: "Login Berhasil",
      token: "dummy_token_123", // Token untuk session
      user: userData 
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}