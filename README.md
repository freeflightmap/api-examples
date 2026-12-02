# FreeFlightMap API examples

Look up Denver International Airport without an account, then use a free key to get its live airport surface picture.

## Look up an airport without a key

The anonymous limit is six requests per minute, shared across endpoints. If you poll one endpoint, wait about 10 seconds between calls. Choose one example to start.

```sh
curl --fail-with-body https://api.freeflightmap.com/v1/airports/KDEN
```

```sh
python3 airport.py
node airport.mjs
```

## Try ground radar with a free key

[Create a key](https://freeflightmap.com/myaccount#api). New keys can take a couple of minutes to activate. Set `FFM_API_KEY` in your local environment. Keep it out of commits and browser code.

```sh
curl --fail-with-body -H "X-API-Key: $FFM_API_KEY" https://api.freeflightmap.com/v1/radar/KDEN
python3 airport.py radar
node airport.mjs radar
```

The scripts use Python 3 or Node.js 22+ with no extra packages. A `429` means wait for the time in the `Retry-After` header before retrying.

## Docs and data use

- [API reference and access tiers](https://freeflightmap.com/api)
- [OpenAPI 3.1 JSON](https://api.freeflightmap.com/openapi.json)
- [Ground rules](https://freeflightmap.com/api#rules)

The data is for non-commercial use. Credit FreeFlightMap and any sources listed in `credits` when displaying or republishing positions. Follow the documented aircraft privacy requirements and source terms. Do not use the API for navigation or operational decisions.
