import { defineMiddleware } from "astro:middleware";

const NBSP = "\u00a0";
const SKIP = /<(script|style|template|svg|textarea)\b[\s\S]*?<\/\1>/;
const TEXT = />([^<]+)/;
const pattern = new RegExp(`${SKIP.source}|${TEXT.source}`, "g");

/** French typography: keeps "?", "!", ":", ";", "»", "€" and digit groups on the same line as the word before. */
const typeset = (text: string) =>
  text
    .replace(/ (?=[?!:;»€])/g, NBSP)
    .replace(/(«|n°) /g, `$1${NBSP}`)
    .replace(/(\d) (?=\d{3}\b)/g, `$1${NBSP}`);

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get("content-type")?.includes("text/html")) return response;
  const html = await response.text();
  return new Response(
    html.replace(pattern, (match, skipped) => (skipped ? match : typeset(match))),
    response,
  );
});
