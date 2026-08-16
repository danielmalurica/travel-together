import express from "express";
type Response = express.Response;

export class ApiResponse<T> {
  constructor(
    public statusCode: number,
    public data: T,
    public message?: string,
    public meta?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    }
  ) { }
}

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  data: T,
  message?: string,
  meta?: { page: number; limit: number; total: number; totalPages: number; } | undefined
) => {
  const response = new ApiResponse(statusCode, data, message, meta);

  res.status(statusCode).json(response);
};
