import express from "express";
type Request = express.Request;
type Response = express.Response;
type NextFunction = express.NextFunction;

type AsyncExpressHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<unknown | void>;

export const asyncHandler =
  (fn: AsyncExpressHandler) =>
    (req: Request, res: Response, next: NextFunction) => {
      Promise.resolve(fn(req, res, next)).catch(next);
    };
