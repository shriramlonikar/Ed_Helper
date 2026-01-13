import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

interface JwtPayload {
  id: string;      // MongoDB user _id
  email: string;
}

export async function getUserFromToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const decoded = jwt.verify(
      token,
      process.env.PASSWORD_SALT!
    ) as JwtPayload;

    return {
      id: decoded.id,
      // email: decoded.email
    };
  } catch {
    return null;
  }
}
