const base = 'https://api.freeflightmap.com/v1';
const args = process.argv.slice(2);
const radar = args.length === 1 && args[0] === 'radar';
if (args.length && !radar) throw new Error('Usage: node airport.mjs [radar]');

const headers = { 'User-Agent': 'FreeFlightMap-API-Examples/1.0' };
if (radar) {
  const key = process.env.FFM_API_KEY;
  if (!key) throw new Error('Set FFM_API_KEY to run the radar example.');
  headers['X-API-Key'] = key;
}

const endpoint = radar ? 'radar' : 'airports';
const response = await fetch(base + '/' + endpoint + '/KDEN', {
  headers,
  signal: AbortSignal.timeout(15_000),
});
const body = await response.text();
if (!response.ok) {
  const retry = response.headers.get('Retry-After');
  if (retry) console.error('Retry after ' + retry + ' seconds.');
  console.error('HTTP ' + response.status + ': ' + body);
  process.exitCode = 1;
} else {
  console.log(body);
}
