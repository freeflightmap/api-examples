import os
import sys
from urllib.error import HTTPError
from urllib.request import Request, urlopen

base = "https://api.freeflightmap.com/v1"
radar = sys.argv[1:] == ["radar"]
if sys.argv[1:] and not radar:
    sys.exit("Usage: python3 airport.py [radar]")

headers = {"User-Agent": "FreeFlightMap-API-Examples/1.0"}
if radar:
    key = os.environ.get("FFM_API_KEY")
    if not key:
        sys.exit("Set FFM_API_KEY to run the radar example.")
    headers["X-API-Key"] = key

endpoint = "radar" if radar else "airports"
try:
    with urlopen(Request(f"{base}/{endpoint}/KDEN", headers=headers), timeout=15) as response:
        print(response.read().decode())
except HTTPError as error:
    retry = error.headers.get("Retry-After")
    if retry:
        print(f"Retry after {retry} seconds.", file=sys.stderr)
    sys.exit(f"HTTP {error.code}: {error.read().decode()}")
