import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { user, role } = await request.json();

    // Buscar usuario
    const foundUser = users.find(
      (u) => u.user === user && u.password === password,
    );

    if (!foundUser) {
      return NextResponse.json(
        { error: "Usuario o contraseña incorrectos" },
        { status: 401 },
      );
    }

    // Crear respuesta con cookies
    const response = NextResponse.json(
      {
        success: true,
        user: {
          name: foundUser.name,
          role: foundUser.rol,
        },
      },
      { status: 200 },
    );

    // Establecer cookies (válidas por 24 horas)
    response.cookies.set("name", foundUser.name, {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 horas
    });

    response.cookies.set("role", foundUser.rol, {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 horas
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { error: "Error en el servidor" },
      { status: 500 },
    );
  }
}
