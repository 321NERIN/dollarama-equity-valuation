"""Archive registered issuer PDFs; leave checked historical observations unchanged."""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from datetime import datetime, timezone
from urllib.parse import urlparse
from urllib.request import Request, urlopen

from validate_data import ALLOWED_HOSTS, ROOT, load_data, validate


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-id', help='Download one registered PDF')
    args = parser.parse_args()
    sources, rows = load_data()
    errors, _ = validate(sources, rows)
    if errors:
        raise ValueError('; '.join(errors))
    selected = [s for s in sources if s['url'].lower().endswith('.pdf')]
    if args.source_id:
        selected = [s for s in selected if s['source_id'] == args.source_id]
        if not selected:
            parser.error('Unknown source ID or source is not a PDF')
    raw = ROOT / 'data/raw'
    raw.mkdir(parents=True, exist_ok=True)
    failures = []
    for source in selected:
        destination = raw / (source['source_id'] + '.pdf')
        receipt = destination.with_suffix('.receipt.json')
        if destination.exists() or receipt.exists():
            print(f"SKIPPED {source['source_id']}: local artifact already exists")
            continue
        try:
            request = Request(source['url'], headers={'User-Agent': 'DollaramaResearch/0.1'})
            with urlopen(request, timeout=45) as response:
                if urlparse(response.url).hostname not in ALLOWED_HOSTS:
                    raise ValueError('Redirect left registered official hosts')
                content = response.read(40_000_001)
                resolved_url = response.url
            if len(content) > 40_000_000 or not content.startswith(b'%PDF-'):
                raise ValueError('Response is not an accepted PDF')
            destination.write_bytes(content)
            receipt.write_text(json.dumps({
                'source_id': source['source_id'], 'url': source['url'],
                'resolved_url': resolved_url, 'filename': destination.name,
                'retrieved_at_utc': datetime.now(timezone.utc).isoformat(),
                'size_bytes': len(content), 'sha256': hashlib.sha256(content).hexdigest(),
            }, indent=2) + '\n')
            print(f"SAVED {source['source_id']}: {len(content):,} bytes")
        except Exception as exc:
            failures.append(source['source_id'])
            print(f"FAILED {source['source_id']}: {exc}", file=sys.stderr)
    return int(bool(failures))


if __name__ == '__main__':
    raise SystemExit(main())
