import { isAxiosError } from "axios";

// The backend explains these in words meant for the person.
const explained = [400, 403, 409, 429];

export const statusOf = (err: unknown) =>
  isAxiosError(err) ? err.response?.status : undefined;

export function messageFrom(err: unknown, fallback: string): string {
  const message = isAxiosError(err) ? err.response?.data?.message : undefined;
  return explained.includes(statusOf(err) ?? 0) && typeof message === "string"
    ? message
    : fallback;
}
