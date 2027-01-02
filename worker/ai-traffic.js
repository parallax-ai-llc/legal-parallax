/**
 * AI 출처 추적 — 웹 요청 하나를 보고 Workers Analytics Engine 에 한 줄을 남긴다.
 *
 * 모두 서버(Cloudflare Worker)에서 요청 헤더만 읽는다. 브라우저 JS 가 필요 없어 JS 를 실행하지 않는 봇도 잡힌다.
 *   - read  : AI·검색 회사의 봇이 페이지를 읽었다(User-Agent).
 *   - visit : 사람이 AI 답변의 링크를 눌러 들어왔다(Referer 또는 utm_source).
 * IP·쿠키·쿼리 문자열·User-Agent 원문은 저장하지 않는다.
 *
 * 정본은 parallax-ai/packages/ai-traffic 이고, PAN·historical·truth·legal 저장소의 파일은 `pnpm --filter ai-traffic sync`
 * 로 만든 사본이다. 설계: static/docs/architecture/ai-traffic.md
 */
import { AI_IP_RANGES } from './ip-ranges.generated.js';

/** wrangler.jsonc 의 analytics_engine_datasets 바인딩 이름. */
export const AI_TRAFFIC_BINDING = 'AI_TRAFFIC';

/**
 * 위에서부터 먼저 맞는 것을 쓴다. purpose:
 *   answer   사용자가 AI 에 물은 순간 읽으러 왔다
 *   search   검색·답변 색인
 *   training 학습용 수집
 *   preview  링크 미리보기
 *   other    용도를 공개하지 않았다
 * ips 는 ip-ranges.generated.js 의 키, asns 는 회사 자체 네트워크. 둘 다 없으면 진위를 확인할 수 없다.
 */
export const AI_BOTS = [
  { bot: 'ChatGPT-User', company: 'openai', purpose: 'answer', ua: /ChatGPT-User/i, ips: 'openai' },
  { bot: 'OAI-SearchBot', company: 'openai', purpose: 'search', ua: /OAI-SearchBot/i, ips: 'openai' },
  { bot: 'GPTBot', company: 'openai', purpose: 'training', ua: /GPTBot/i, ips: 'openai' },
  { bot: 'Claude-User', company: 'anthropic', purpose: 'answer', ua: /Claude-User/i, ips: 'anthropic' },
  { bot: 'Claude-SearchBot', company: 'anthropic', purpose: 'search', ua: /Claude-SearchBot/i, ips: 'anthropic' },
  { bot: 'ClaudeBot', company: 'anthropic', purpose: 'training', ua: /ClaudeBot|anthropic-ai/i, ips: 'anthropic' },
  { bot: 'Perplexity-User', company: 'perplexity', purpose: 'answer', ua: /Perplexity-User/i, ips: 'perplexity' },
  { bot: 'PerplexityBot', company: 'perplexity', purpose: 'search', ua: /PerplexityBot/i, ips: 'perplexity' },
  { bot: 'Gemini-Deep-Research', company: 'google', purpose: 'answer', ua: /Gemini-Deep-Research/i, ips: 'google' },
  { bot: 'Google-NotebookLM', company: 'google', purpose: 'answer', ua: /Google-NotebookLM/i, ips: 'google' },
  { bot: 'GoogleOther', company: 'google', purpose: 'other', ua: /GoogleOther/i, ips: 'google' },
  { bot: 'Googlebot', company: 'google', purpose: 'search', ua: /Googlebot/i, ips: 'google' },
  { bot: 'Bingbot', company: 'microsoft', purpose: 'search', ua: /bingbot/i, ips: 'microsoft' },
  { bot: 'Applebot', company: 'apple', purpose: 'search', ua: /Applebot/i, ips: 'apple' },
  { bot: 'Meta-ExternalFetcher', company: 'meta', purpose: 'answer', ua: /meta-externalfetcher/i, asns: [32934] },
  { bot: 'Meta-ExternalAgent', company: 'meta', purpose: 'training', ua: /meta-externalagent/i, asns: [32934] },
  { bot: 'Meta-WebIndexer', company: 'meta', purpose: 'search', ua: /meta-webindexer/i, asns: [32934] },
  { bot: 'HatchFeed', company: 'meta', purpose: 'preview', ua: /HatchFeed/i, asns: [32934] },
  { bot: 'FacebookExternalHit', company: 'meta', purpose: 'preview', ua: /facebookexternalhit/i, asns: [32934] },
  { bot: 'DuckAssistBot', company: 'duckduckgo', purpose: 'answer', ua: /DuckAssistBot/i, ips: 'duckduckgo' },
  { bot: 'DuckDuckBot', company: 'duckduckgo', purpose: 'search', ua: /DuckDuckBot/i },
  { bot: 'MistralAI-User', company: 'mistral', purpose: 'answer', ua: /MistralAI-User/i },
  { bot: 'Amzn-User', company: 'amazon', purpose: 'answer', ua: /Amzn-User/i },
  { bot: 'Amazonbot', company: 'amazon', purpose: 'other', ua: /Amazonbot|Amzn-SearchBot/i },
  { bot: 'ExaSearchBot', company: 'exa', purpose: 'search', ua: /ExaSearchBot|ExaBot/i },
  { bot: 'YouBot', company: 'you', purpose: 'search', ua: /YouBot/i },
  { bot: 'KeenableBot', company: 'keenable', purpose: 'other', ua: /KeenableBot/i },
  { bot: 'ContextDevBot', company: 'contextdev', purpose: 'other', ua: /ContextDevBot/i },
  { bot: 'MirendilBot', company: 'mirendil', purpose: 'other', ua: /MirendilBot/i },
  { bot: 'Epochal-Search', company: 'epochal', purpose: 'other', ua: /Epochal/i },
  { bot: 'Bytespider', company: 'bytedance', purpose: 'training', ua: /Bytespider/i },
  { bot: 'CCBot', company: 'commoncrawl', purpose: 'training', ua: /CCBot/i },
  { bot: 'cohere-ai', company: 'cohere', purpose: 'other', ua: /cohere-(?:ai|training)/i },
  { bot: 'Baiduspider', company: 'baidu', purpose: 'search', ua: /Baiduspider/i },
  { bot: 'YandexBot', company: 'yandex', purpose: 'search', ua: /YandexBot/i },
  { bot: 'Yeti', company: 'naver', purpose: 'search', ua: /\bYeti\//i },
];

/** AI 서비스 호스트 → 회사. 하위 도메인도 같은 회사로 본다. utm_source 에도 같은 값이 온다(`utm_source=chatgpt.com`). */
export const AI_SOURCE_HOSTS = {
  'chatgpt.com': 'openai',
  'chat.openai.com': 'openai',
  'claude.ai': 'anthropic',
  'perplexity.ai': 'perplexity',
  'gemini.google.com': 'google',
  'notebooklm.google.com': 'google',
  'copilot.microsoft.com': 'microsoft',
  'copilot.cloud.microsoft': 'microsoft',
  'meta.ai': 'meta',
  'grok.com': 'xai',
  'chat.mistral.ai': 'mistral',
  'chat.deepseek.com': 'deepseek',
  'duck.ai': 'duckduckgo',
  'you.com': 'you',
  'poe.com': 'poe',
};

/** 호스트 없이 이름만 오는 utm_source 값. */
export const AI_SOURCE_NAMES = {
  chatgpt: 'openai',
  openai: 'openai',
  claude: 'anthropic',
  perplexity: 'perplexity',
  gemini: 'google',
  copilot: 'microsoft',
  grok: 'xai',
};

export function aiBotOf(userAgent) {
  if (!userAgent) return null;
  return AI_BOTS.find((b) => b.ua.test(userAgent)) ?? null;
}

function companyOfHost(host) {
  let rest = host.toLowerCase();
  while (rest) {
    if (Object.hasOwn(AI_SOURCE_HOSTS, rest)) return AI_SOURCE_HOSTS[rest];
    const dot = rest.indexOf('.');
    if (dot < 0) return null;
    rest = rest.slice(dot + 1);
  }
  return null;
}

/** Referer 를 먼저, 없으면 utm_source 를 본다. AI 가 아니면 null. */
export function aiSourceOf(url, referer) {
  if (referer) {
    try {
      const company = companyOfHost(new URL(referer).hostname);
      if (company) return company;
    } catch {
      // 깨진 Referer 는 없는 것으로 본다.
    }
  }
  const utm = url.searchParams.get('utm_source')?.trim().toLowerCase();
  if (!utm) return null;
  return companyOfHost(utm) ?? (Object.hasOwn(AI_SOURCE_NAMES, utm) ? AI_SOURCE_NAMES[utm] : null);
}

/** IPv4·IPv6 문자열 → { bits, value }. 못 읽으면 null. */
function parseIp(text) {
  if (text.includes('.') && !text.includes(':')) {
    const parts = text.split('.');
    if (parts.length !== 4) return null;
    let value = 0n;
    for (const p of parts) {
      if (!/^\d{1,3}$/.test(p) || Number(p) > 255) return null;
      value = (value << 8n) | BigInt(p);
    }
    return { bits: 32, value };
  }
  const halves = text.split('::');
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(':') : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
  const missing = 8 - head.length - tail.length;
  if (halves.length === 2 ? missing < 1 : missing !== 0) return null;
  let value = 0n;
  for (const g of [...head, ...Array(halves.length === 2 ? missing : 0).fill('0'), ...tail]) {
    if (!/^[0-9a-f]{1,4}$/i.test(g)) return null;
    value = (value << 16n) | BigInt(`0x${g}`);
  }
  return { bits: 128, value };
}

const parsedRanges = new Map();

function rangesOf(key) {
  let list = parsedRanges.get(key);
  if (!list) {
    list = (AI_IP_RANGES[key] ?? []).flatMap((cidr) => {
      const [addr, prefix] = cidr.split('/');
      const ip = parseIp(addr);
      if (!ip) return [];
      const shift = BigInt(ip.bits - Number(prefix ?? ip.bits));
      return [{ bits: ip.bits, shift, net: ip.value >> shift }];
    });
    parsedRanges.set(key, list);
  }
  return list;
}

/** 회사가 공개한 네트워크에서 온 요청인가. 'yes' | 'no' | 'unknown'(공개 정보가 없다). */
export function verifyBot(bot, ip, asn) {
  if (bot.asns) return asn ? (bot.asns.includes(Number(asn)) ? 'yes' : 'no') : 'unknown';
  if (!bot.ips || !ip) return 'unknown';
  const parsed = parseIp(ip);
  const ranges = rangesOf(bot.ips);
  if (!parsed || ranges.length === 0) return 'unknown';
  return ranges.some((r) => r.bits === parsed.bits && parsed.value >> r.shift === r.net) ? 'yes' : 'no';
}

/** 글·화면 주소인가. 빌드 파일·이미지·API·피드 같은 부속 요청은 세지 않는다. */
export function isPagePath(pathname) {
  if (/^\/(?:api|_next|cdn-cgi|monitoring|\.well-known)(?:\/|$)/.test(pathname)) return false;
  if (pathname === '/llms.txt' || pathname === '/llms-full.txt') return true;
  const ext = /\.([a-z0-9]{1,8})$/i.exec(pathname)?.[1]?.toLowerCase();
  return !ext || ext === 'html' || ext === 'htm' || ext === 'md' || /^\d+$/.test(ext);
}

function clipPath(pathname) {
  let path = pathname.length > 1 ? pathname.replace(/\/+$/, '') || '/' : pathname;
  path = path.replace(/\.html$/, '');
  return path.slice(0, 300);
}

/**
 * 기록할 내용을 정한다. 기록할 것이 없으면 null.
 * @param {Request} request 원래 요청(헤더를 바꾸기 전)
 * @param {number} status 돌려준 응답 상태
 */
export function classifyAiTraffic(request, status) {
  if (request.method !== 'GET') return null;
  const url = new URL(request.url);
  if (!isPagePath(url.pathname)) return null;
  const headers = request.headers;
  // 화면 안 이동·미리 받기(Next RSC)는 새 방문이 아니다.
  if (headers.get('rsc') || headers.get('next-router-prefetch') || url.searchParams.has('_rsc')) return null;

  const base = { host: url.hostname.toLowerCase(), path: clipPath(url.pathname), status };
  const bot = aiBotOf(headers.get('user-agent'));
  if (bot) {
    return {
      ...base,
      kind: 'read',
      company: bot.company,
      bot: bot.bot,
      purpose: bot.purpose,
      verified: verifyBot(bot, headers.get('cf-connecting-ip'), request.cf?.asn),
    };
  }

  const dest = headers.get('sec-fetch-dest');
  if (dest ? dest !== 'document' : !(headers.get('accept') ?? '').includes('text/html')) return null;
  if (/prefetch|prerender/i.test(headers.get('sec-purpose') ?? headers.get('purpose') ?? '')) return null;
  // 리다이렉트는 같은 Referer 로 다음 주소를 한 번 더 부르므로 도착한 화면만 센다.
  if (!(status === 304 || (status >= 200 && status < 300))) return null;
  const company = aiSourceOf(url, headers.get('referer'));
  if (!company) return null;
  return { ...base, kind: 'visit', company, bot: '', purpose: '', verified: '' };
}

/** 한 줄을 남긴다. 어떤 오류도 응답을 막지 않는다. */
export function recordAiTraffic(request, status, env) {
  try {
    const dataset = env?.[AI_TRAFFIC_BINDING];
    if (!dataset) return;
    const hit = classifyAiTraffic(request, status);
    if (!hit) return;
    dataset.writeDataPoint({
      indexes: [`${hit.host}:${hit.company}`.slice(0, 96)],
      blobs: [
        hit.kind,
        hit.host,
        hit.path,
        hit.company,
        hit.bot,
        hit.purpose,
        hit.verified,
        // 읽기가 실제로 내용을 받았는가(304 는 이미 가진 내용을 확인한 것).
        status === 304 || (status >= 200 && status < 300) ? 'ok' : status >= 300 && status < 400 ? 'redirect' : 'refused',
      ],
      doubles: [1],
    });
  } catch {
    // 집계 실패로 페이지가 깨지면 안 된다.
  }
}

/** 기존 Worker 핸들러를 감싼다. 응답은 그대로 두고 상태 코드만 읽는다. */
export function withAiTraffic(handler) {
  return {
    ...handler,
    async fetch(request, env, ctx) {
      const response = await handler.fetch(request, env, ctx);
      recordAiTraffic(request, response.status, env);
      return response;
    },
  };
}
