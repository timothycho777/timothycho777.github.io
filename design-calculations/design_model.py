#!/usr/bin/env python3
"""Design-calculation model for the 250 mm quadrotor (mirrors the spreadsheet).
Reads weight_budget.csv and inputs.csv; prints predictions. Fill the measured
columns / measured thrust in the CSVs and re-run to update."""
import csv, math, pathlib
d = pathlib.Path(__file__).parent
inp = {r["input"]: r["value"] for r in csv.DictReader(open(d/"inputs.csv"))}
v = lambda k: float(inp[k]) if inp[k] != "" else None
KV=v("Motor KV tested (rpm per volt)"); V=v("Loaded pack voltage at full throttle (V)")
LF=v("RPM loading factor"); D_in=v("Prop diameter (in)"); CT=v("Thrust coefficient CT")
RHO=v("Air density (kg/m^3)"); FM=v("Hover figure of merit"); EFF=v("Motor and ESC efficiency in hover")
CAP=v("Battery capacity (mAh)"); VN=v("Nominal pack voltage (V)"); USE=v("Usable fraction of capacity")
AV={1:v("Avionics power Phase 1 (W)"),2:v("Avionics and payload power Phase 2 (W)")}
TMEAS=v("Measured max thrust per motor (g)")
rows=list(csv.DictReader(open(d/"weight_budget.csv")))
def mass(r): return float(r["qty"])*float(r["measured_g_each"] or r["spec_or_estimate_g_each"])
for ph in (1,2):
    inc=[r for r in rows if r[f"phase{ph}"]=="1"]
    W=sum(mass(r) for r in inc)
    cg=[sum(mass(r)*float(r[a]) for r in inc)/W for a in ("x_mm","y_mm","z_mm")]
    rpm=KV*V*LF
    tmax=TMEAS if TMEAS else CT*RHO*(rpm/60)**2*(D_in*0.0254)**4/9.80665*1000
    th=W/4
    out=math.sqrt(th/tmax)
    A=math.pi*(D_in*0.0254)**2/4
    pid=((th/1000*9.80665)**1.5)/math.sqrt(2*RHO*A)
    pel=pid/(FM*EFF); P=4*pel+AV[ph]; I=P/VN
    E=CAP/1000*VN*USE
    print(f"Phase {ph}: AUW {W:.1f} g | max thrust/motor {tmax:.0f} g | T/W {4*tmax/W:.1f} | "
          f"hover output {out*100:.0f}% | hover {P:.0f} W, {I:.1f} A | time {E/P*60:.1f} min | "
          f"CG x={cg[0]:.1f} y={cg[1]:.1f} z={cg[2]:.1f} mm")
