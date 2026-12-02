import 'server-only';
import type { KeyValueStore } from './types';

/**
 * Upstash Redis over its REST API (plain fetch, no SDK). Free tier is sufficient for this
 * site's volume. Configure RATE_LIMIT_STORE_URL + RATE_LIMIT_STORE_TOKEN (docs/deployment-runbook.md).
 */
export function createUpstashStore(url: string, token: string): KeyValueStore {
  async function pipeline(commands: (string | number)[][]): Promise<unknown[]> {
    const res = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(commands),
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`store_http_${res.status}`);
    const body = (await res.json()) as { result?: unknown; error?: string }[];
    return body.map((r) => {
      if (r.error) throw new Error('store_command_error');
      return r.result;
    });
  }
  return {
    async increment(key, ttl) {
      const [count] = await pipeline([['INCR', key], ['EXPIRE', key, ttl, 'NX']]);
      return Number(count);
    },
    async setIfAbsent(key, value, ttl) {
      const [r] = await pipeline([['SET', key, value, 'NX', 'EX', ttl]]);
      return r === 'OK';
    },
    async set(key, value, ttl) {
      await pipeline([['SET', key, value, 'EX', ttl]]);
    },
    async get(key) {
      const [r] = await pipeline([['GET', key]]);
      return typeof r === 'string' ? r : null;
    },
    async delete(key) {
      await pipeline([['DEL', key]]);
    },
  };
}
