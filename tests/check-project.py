"""Validate local asset integrity and HTML/CSS references (Python 3, stdlib only)."""
from pathlib import Path
from html.parser import HTMLParser
import hashlib
import json
import re
import shutil
import subprocess

ROOT = Path(__file__).resolve().parent.parent


class LocalReferences(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = []
        self.language = None
        self.direction = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'html':
            self.language, self.direction = attrs.get('lang'), attrs.get('dir')
        for key in ('src', 'href', 'data-src'):
            value = attrs.get(key, '')
            if value and not value.startswith(('https:', 'http:', '#', 'data:', 'mailto:')):
                self.paths.append(value)
        for key in ('srcset', 'imagesrcset'):
            for candidate in attrs.get(key, '').split(','):
                if candidate.strip():
                    self.paths.append(candidate.split()[0])


def check():
    manifest = json.loads((ROOT / 'tests/asset-sha256.json').read_text())
    for name, expected in manifest.items():
        assert hashlib.sha256((ROOT / 'assets' / name).read_bytes()).hexdigest() == expected, name
    parser = LocalReferences()
    parser.feed((ROOT / 'index.html').read_text(encoding='utf-8'))
    assert (parser.language, parser.direction) == ('en', 'ltr')
    for path in parser.paths:
        assert (ROOT / path).is_file(), path
    for file in (ROOT / 'styles').glob('*.css'):
        for url in re.findall(r'url\([\'"]?([^\)\'"]+)', file.read_text()):
            if not url.startswith(('https:', 'http:', 'data:')):
                assert (file.parent / url).resolve().is_file(), url
    if shutil.which('node'):
        for file in (ROOT / 'scripts').rglob('*.js'):
            subprocess.run(['node', '--check', str(file)], check=True)
        print('JavaScript syntax: passed.')
    print(f'Asset hashes: {len(manifest)} passed. Local references and English default: passed.')


if __name__ == '__main__':
    check()
