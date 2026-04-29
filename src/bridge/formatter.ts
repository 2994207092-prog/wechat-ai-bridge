export interface ResponseMeta {
  tool?: string;
  duration?: number;
  error?: boolean;
}

export function formatResponse(text: string, meta?: ResponseMeta): string {
  const parts: string[] = [];
  if (meta?.error) parts.push('[错误]');
  parts.push(text);

  return parts.join('\n');
}
