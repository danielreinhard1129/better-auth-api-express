import type { Request, Response, NextFunction } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth";
import { ApiError } from "../utils/api-error";

export async function requireSession(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });

  if (!session) {
    throw new ApiError("No Session", 401);
  }

  res.locals.session = session;

  next();
}

export function verifyRole(roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const session = res.locals.session;

    if (!session || !roles.includes(session.user.role)) {
      throw new ApiError(`Unauthorized, only ${roles.join(", ")} allowed`, 401);
    }

    next();
  };
}
