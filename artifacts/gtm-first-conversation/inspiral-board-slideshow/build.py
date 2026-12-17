"""Build the slideshow with the homepage hero SVG on slide 4."""

from pathlib import Path
import copy
import json
import html
import re
import shutil
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[3]
DECK = Path(__file__).resolve().parent
SOURCE = ROOT / "src/assets/hero-foundation.svg"
WHY_SOURCE = ROOT / "src/assets/why-inspiral-context.svg"
MEANING_SOURCE = ROOT / "src/assets/meaning-cycle.svg"
DISCOVERY_SOURCE = ROOT / "src/assets/knowledge-discovery-cycle.svg"
TEMPLATE = DECK / "slide-template.html"
OUTPUT = DECK / "composition/index.html"
WRAPPER = DECK / "index.html"
DISCOVERY_OUTPUT = DECK / "composition/assets/knowledge-discovery-only.svg"
LIVE_DEMO_SOURCE = DECK / "live-demo.js"
LIVE_DEMO_OUTPUT = DECK / "composition/assets/live-demo.js"
FONT_SOURCE = ROOT / "public/fonts"
FONT_OUTPUT = DECK / "composition/assets"
QUESTION_HOLD_SOURCE = DECK / "knowledge-question-response-frame.png"
QUESTION_HOLD_OUTPUT = DECK / "composition/assets/knowledge-question-response-frame.png"
EVIDENCE_HOLD_SOURCE = DECK / "knowledge-evidence-frame.png"
EVIDENCE_HOLD_OUTPUT = DECK / "composition/assets/knowledge-evidence-frame.png"
MEANING_RUN_SOURCE = DECK / "meaning-run-workflow.png"
MEANING_RUN_OUTPUT = DECK / "composition/assets/meaning-run-workflow.png"
DISCOVERY_RUN_SOURCE = DECK / "knowledge-discovery-run-workflow.png"
DISCOVERY_RUN_OUTPUT = DECK / "composition/assets/knowledge-discovery-run-workflow.png"


def replace_once(value: str, old: str, new: str) -> str:
    count = value.count(old)
    if count != 1:
        raise RuntimeError(f"Expected one occurrence of {old[:70]!r}; found {count}")
    return value.replace(old, new, 1)


source_svg = SOURCE.read_text()
namespace = "http://www.w3.org/2000/svg"
ET.register_namespace("", namespace)
source_root = ET.fromstring(source_svg)
defs = copy.deepcopy(source_root.find(f"{{{namespace}}}defs"))
discovery = copy.deepcopy(next(
    child for child in source_root
    if child.attrib.get("class") == "hero-desktop-discovery-layer"
))
cluster_ellipses = discovery.findall(f".//{{{namespace}}}ellipse")
if len(cluster_ellipses) != 3:
    raise RuntimeError(f"Expected three discovery clusters; found {len(cluster_ellipses)}")
cluster_ellipses[0].attrib.pop("class", None)
cluster_ellipses[0].attrib.update({"fill": "#f4f6f8", "stroke": "#bbc7ca"})
cluster_ellipses[2].attrib.update({"class": "hero-desktop-cluster", "fill": "#e5f4ed", "stroke": "#287c6a", "stroke-width": "1"})
for element in discovery.iter(f"{{{namespace}}}text"):
    if (element.text or "").strip() == "KNOWLEDGE DISCOVERY":
        # Keep the label at its original position on the unchanged plate.
        # The extracted slide SVG is displayed at a larger scale than the hero.
        element.set("font-size", str(round(float(element.get("font-size", "16")) * (870 / 726) / (1000 / 680), 2)))
# The two direct paths lead toward the audience bar, which is absent on this slide.
for child in list(discovery):
    if child.tag == f"{{{namespace}}}path":
        discovery.remove(child)
discovery_root = ET.Element(f"{{{namespace}}}svg", {
    "class": "knowledge-discovery-only",
    "font-family": source_root.get("font-family", "Arial, Helvetica, sans-serif"),
    "viewBox": "780 350 680 225",
    "role": "img",
    "aria-label": "Knowledge Discovery layer with three bounded knowledge clusters",
})
discovery_root.append(defs)
discovery_root.append(discovery)
ET.SubElement(defs, f"{{{namespace}}}style").text = ".knowledge-discovery-only * { animation: none !important; }"
DISCOVERY_OUTPUT.write_text(ET.tostring(discovery_root, encoding="unicode"))

# Shared capability illustrations: identical on the homepage and slides 3–4.
# Meaning retains the flipped layout: meanings above, source documents below.
meaning_svg = (ROOT / "src/assets/meaning-capability.svg").read_text()
discovery_home_svg = (ROOT / "src/assets/knowledge-discovery-capability.svg").read_text()
LIVE_DEMO_OUTPUT.write_text(LIVE_DEMO_SOURCE.read_text())
for font_name in ("newsreader-latin-600.woff2", "dm-sans-latin.woff2"):
    shutil.copyfile(FONT_SOURCE / font_name, FONT_OUTPUT / font_name)
shutil.copyfile(QUESTION_HOLD_SOURCE, QUESTION_HOLD_OUTPUT)
shutil.copyfile(EVIDENCE_HOLD_SOURCE, EVIDENCE_HOLD_OUTPUT)
shutil.copyfile(MEANING_RUN_SOURCE, MEANING_RUN_OUTPUT)
shutil.copyfile(DISCOVERY_RUN_SOURCE, DISCOVERY_RUN_OUTPUT)

# Homepage and slide 5 use the exact same static, capability-focused illustration.
shutil.copyfile(ROOT / "src/assets/organizational-memory-master.svg", FONT_OUTPUT / "organizational-memory-master.svg")
shutil.copyfile(ROOT / "public/favicon.svg", FONT_OUTPUT / "inspiral-logo.svg")

template = TEMPLATE.read_text()
hero_copy = json.loads((ROOT / "src/assets/hero-copy.json").read_text())
shutil.copyfile(ROOT / "src/assets/hero-master.svg", FONT_OUTPUT / "hero-master.svg")
composition = template
composition = replace_once(composition, "<!-- HERO_TITLE -->", html.escape(hero_copy["title"]))
composition = replace_once(composition, "<!-- HERO_SUBTITLE -->", html.escape(hero_copy["subtitle"]))

composition = replace_once(composition, "<!-- WHY_SVG -->", WHY_SOURCE.read_text())
composition = replace_once(composition, "<!-- MEANING_SVG -->", meaning_svg)
composition = replace_once(composition, "<!-- DISCOVERY_HOME_SVG -->", discovery_home_svg)
OUTPUT.write_text(composition)
manifest_pattern = r'(<script type="application/hyperframes-slideshow\+json">)(.*?)(</script>)'
manifest = re.search(manifest_pattern, template, flags=re.S)
if manifest is None:
    raise RuntimeError("Slide manifest missing from template")
wrapper = WRAPPER.read_text()
updated_wrapper, count = re.subn(
    manifest_pattern,
    lambda match: match.group(1) + manifest.group(2) + match.group(3),
    wrapper,
    count=1,
    flags=re.S,
)
if count != 1:
    raise RuntimeError("Slide manifest missing from wrapper")
WRAPPER.write_text(updated_wrapper)
print(OUTPUT)
