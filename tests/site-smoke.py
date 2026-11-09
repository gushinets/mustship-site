from html.parser import HTMLParser
from hashlib import sha256
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
import re

root = Path(__file__).resolve().parents[1]


class Page(HTMLParser):
    ids = set()
    links = []
    files = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
        if tag in ("link", "script", "img", "iframe") and attrs.get("rel") != "canonical":
            self.files.append(attrs.get("src") or attrs.get("href"))


page = Page()
page.feed((root / "index.html").read_text(encoding="utf-8"))
assert {"main", "services", "projects", "process", "team", "contact", "project-panel", "image-dialog"} <= page.ids
assert any(urlsplit(link).scheme == "mailto" and urlsplit(link).path == "MustShip.gushinets@gmail.com" for link in page.links)
for link in page.links:
    if link.startswith("#"):
        assert link[1:] in page.ids, f"broken anchor: {link}"
for name in page.files:
    assert name, "missing resource URL"
    resource = urlsplit(name)
    assert (root / resource.path).is_file(), f"missing resource: {name}"
    if resource.path == "styles.css":
        version = sha256((root / resource.path).read_text(encoding="utf-8").encode("utf-8")).hexdigest()[:12]
        assert parse_qs(resource.query).get("v") == [version], "update styles.css?v= to the first 12 SHA256 characters"
for css in root.rglob("*.css"):
    for reference in re.findall(r"""url\((?:'[^']*'|"[^"]*"|[^)]*)\)""", css.read_text(encoding="utf-8")):
        resource = reference[4:-1].strip("'\" ")
        if resource and not resource.startswith(("data:", "#")):
            assert (css.parent / resource).is_file(), f"missing CSS resource: {resource}"
html = (root / "index.html").read_text(encoding="utf-8")
assert html.index('role="tablist"') < html.index('id="project-panel"'), "project tabs must precede the panel"
assert len(re.findall(r'role="tab"', html)) == 6, "expected six project tabs"
for label in ("Работа с голосом", "Поиск и анализ данных", "Анализ по критериям", "Создание промптов", "Улучшение промптов", "Проверка решений в 3D"):
    assert f'>{label}</span>' in html, f"missing approved project label: {label}"
assert len(re.findall(r'class="project-icon"', html)) == 6, "expected six pencil project icons"
assert 'id="screen-zoom"' in html, "missing zoom control above the screenshot"
assert 'id="project-details"' in html and 'id="project-disclosure"' in html, "keep project details and disclosure of demonstration data"
assert 'id="project-dialog"' not in html, "old project modal must be removed"
assert 'Это прототип' not in html, "prototype contact must not be published"
for resource in ("projects.css", "projects.js", "app.js", "about.css", "hero.css"):
    content = (root / resource).read_text(encoding="utf-8").encode("utf-8")
    version = sha256(content).hexdigest()[:12]
    assert f'{resource}?v={version}' in html, f"update cached resource version: {resource}"
for filename in re.findall(r"\['([^']+\.png)',", (root / "projects.js").read_text(encoding="utf-8")):
    assert (root / "assets/projects" / filename).is_file(), f"missing gallery image: {filename}"
for control in ("discuss", "discuss-other"):
    assert re.search(r'<a\b[^>]*id="' + control + r'"[^>]*href="#contact"', html), f"missing contact path: {control}"
assert len(re.findall(r'<article class="about-member(?:\s|")', html)) == 4, "expected four approved team cards"
assert 'id="principles-title"' in html, "missing working principles"
assert 'class="copy-email"' in html and 'id="inquiry-form"' in html, "keep email copy and the direct inquiry form"
assert 'data-submit-url="https://mustship-inquiry-api.expertgk-7913.chatgpt.site/api/inquiry"' in html, "form must use the isolated production receiver"
assert len(re.findall(r'class="service-story"', html)) == 6, "expected six approved service stories"
assert 'id="automation-game-frame"' in html and (root / "automation-game/index.html").is_file(), "missing embedded game"
assert 'noindex' not in html, "main website must be indexable"
assert not (root / "review.html").exists(), "internal review must not be published"
assert 'github_pat_' not in html, "credentials must never be embedded in the frontend"
assert '../../repo/' not in html and 'drafts/' not in html, "local prototype paths must not be published"
print("site-smoke: PASS")
