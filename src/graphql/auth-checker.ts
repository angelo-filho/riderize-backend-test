import { AuthChecker } from "type-graphql";
import jwt from "jsonwebtoken";
import { Context } from "../shared/Context";

const SECRET_KEY = process.env.JWT_SECRET || "minha-chave-super-secreta";

export const JWTAuthChecker: AuthChecker<Context> = ({ context }) => {
  const authHeader = context.req.headers.authorization;
  if (!authHeader) {
    return false;
  }

  const token = authHeader.split("Bearer ")[1];

  if (!token) {
    return false;
  }

  try {
    const decodedToken = jwt.verify(token, SECRET_KEY) as {
      userId: string;
      email: string;
      name: string;
    };

    context.user = decodedToken;

    return true;
  } catch (error) {
    return false;
  }
};
