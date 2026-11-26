"""Builds app-ready data from data/original/ (never modifies originals).

Outputs: data/processed/*.csv, data/geography/us-states.json, src/data/*.json
"""
import csv, json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ORIG = ROOT / "data/original"
FL = ORIG / "flourish"

def read(p):
    return list(csv.DictReader(open(p, encoding="utf-8-sig")))

# --- State prevalence, long format. Blocks of points.csv are per Hannah's trace (UNVERIFIED vs CDC tables).
regions = read(ORIG / "adhd-map-regions.csv")
points = read(ORIG / "adhd-map-points.csv")
blocks = [("2016-2019", "ever_diagnosed"), ("2016-2019", "current_adhd"),
          ("2020-2023", "ever_diagnosed"), ("2020-2023", "current_adhd")]
rows = []
for b, (period, measure) in enumerate(blocks):
    for p in points[b * 51:(b + 1) * 51]:
        rows.append({"state": p["State"], "survey_period": period, "measure": measure, "percentage": p["Percentage"]})
with open(ROOT / "data/processed/adhd-state-prevalence.csv", "w", newline="") as f:
    w = csv.DictWriter(f, ["state", "survey_period", "measure", "percentage"]); w.writeheader(); w.writerows(rows)

# --- Geography from the Flourish map embed (Census 2021 boundaries); rounded to shrink size.
fl = json.load(open(FL / "25468751-map-embed-config-and-data.json"))
def rnd(c):
    return [round(c[0], 3), round(c[1], 3)] if isinstance(c[0], (int, float)) else [rnd(x) for x in c]
features = []
for g in fl["data"]["regions_geometry"]:
    fips, usps, name = g["id"]
    geom = json.loads(g["geometry"]); geom["coordinates"] = rnd(geom["coordinates"])
    if usps in {r["State"] for r in regions}:
        features.append({"type": "Feature", "id": usps, "properties": {"name": name, "fips": fips}, "geometry": geom})
geo = {"type": "FeatureCollection", "features": features}
json.dump(geo, open(ROOT / "data/geography/us-states.json", "w"), separators=(",", ":"))
json.dump(geo, open(ROOT / "src/data/us-states.json", "w"), separators=(",", ":"))

state = {"ever_diagnosed": {}, "current_adhd": {}}
for r in rows:
    state[r["measure"]].setdefault(r["survey_period"], {})[r["state"]] = float(r["percentage"])
json.dump(state, open(ROOT / "src/data/state-prevalence.json", "w"))

# --- Relative age (Quebec study). Original = Flourish/CSV values; corrected = Sept row per paper (PMC9221667).
months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"]
orig = read(ORIG / "Children_ADHD_Trends_Source.csv")
cols = list(orig[0].keys())
benefit = [float(r[cols[1]]) for r in orig]; suspect = [float(r[cols[2]]) for r in orig]
corr_b, corr_s = benefit[:], suspect[:]
corr_b[11], corr_s[11] = 22.2, 28.6
out = [{"month": m, "suspect_original": s, "benefit_original": b, "suspect": cs, "benefit": cb}
       for m, s, b, cs, cb in zip(months, suspect, benefit, corr_s, corr_b)]
with open(ROOT / "data/processed/adhd-relative-age.csv", "w", newline="") as f:
    w = csv.DictWriter(f, list(out[0].keys())); w.writeheader(); w.writerows(out)
json.dump(out, open(ROOT / "src/data/relative-age.json", "w"))

# --- Slope charts (original Flourish values).
def slope(fn):
    d = json.load(open(FL / fn))
    return [{"label": r["id"], "start": r["values"][0], "end": r["values"][1], "measure": (r["metadata"][-3] if len(r["metadata"]) > 3 else r["metadata"][0]), "source": r["metadata"][-1]} for r in d["data"]["data"]]
json.dump({"psych": slope("26483271-slope-psychological-embed-config-and-data.json"),
           "medical": slope("26483414-slope-medical-embed-config-and-data.json")}, open(ROOT / "src/data/slopes.json", "w"), indent=1)
print("ok", len(features), "states;", len(rows), "rows")
