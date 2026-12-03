"""Validate actual image exports against the owner's existing artwork standard."""
import argparse
import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'docs/ARTWORK-STANDARD.md'
CANONICAL = 'rebuild/hub/assets/hub/day/hub-spire-v1.jpg'


def expected_size(root):
    rule = (root / STANDARD).read_text()
    match = re.search(r'\*\*(\d+)\s*[×x]\s*(\d+)\s+pixels\*\*', rule)
    if not match:
        raise ValueError('The artwork standard does not specify its required dimensions.')
    expected = tuple(map(int, match.groups()))
    with Image.open(root / CANONICAL) as image:
        if image.size != expected:
            raise ValueError('Canonical Hub artwork and the owner standard disagree.')
    return expected


def validate_manifest(root, manifest_name):
    root = Path(root).resolve()
    target = (root / manifest_name).resolve()
    if not target.is_relative_to(root):
        raise ValueError('Artwork manifest must be inside the project.')
    expected = expected_size(root)
    manifest = json.loads(target.read_text())
    assets = manifest.get('assets')
    if not isinstance(assets, list) or not assets:
        raise ValueError('Artwork manifest has no exported assets.')
    errors, checked = [], []
    for row in assets:
        path = (target.parent / row['file']).resolve()
        if not path.is_relative_to(root):
            raise ValueError('Artwork file must be inside the project.')
        try:
            with Image.open(path) as image:
                image.load()
                actual = image.size
            if actual != expected:
                errors.append(f'{row["file"]}: actual {actual[0]}×{actual[1]}; required {expected[0]}×{expected[1]}')
            if row.get('size') is not None and tuple(row['size']) != actual:
                errors.append(f'{row["file"]}: manifest dimensions disagree with the actual file')
            checked.append({'file': str(path.relative_to(root)), 'actual': list(actual)})
        except (OSError, ValueError) as error:
            errors.append(f'{row["file"]}: cannot decode image: {error}')
    return {'passed': not errors, 'required': list(expected), 'checked': checked,
            'errors': errors, 'standard': STANDARD, 'canonical': CANONICAL}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--manifest', required=True)
    parser.add_argument('--report')
    args = parser.parse_args()
    try:
        result = validate_manifest(ROOT, args.manifest)
    except (OSError, ValueError, KeyError, TypeError) as error:
        result = {'passed': False, 'errors': [str(error)]}
    if args.report:
        output = ROOT / args.report
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(json.dumps(result, indent=2) + '\n')
    print(json.dumps(result))
    return 0 if result['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
