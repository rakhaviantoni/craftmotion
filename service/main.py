import os
import re
from typing import Optional

from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="craftmotion helper API", version="1.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

API_KEY = os.getenv("CRAFTMOTION_API_KEY", "").strip()


def verify_key(authorization: Optional[str] = Header(default=None)) -> None:
    if not API_KEY:
        return
    if not authorization or authorization != f"Bearer {API_KEY}":
        raise HTTPException(status_code=401, detail="Invalid or missing Bearer token.")


def parse_hex(color: str) -> tuple[int, int, int]:
    cleaned = color.strip().lstrip("#")
    if len(cleaned) == 3:
        cleaned = "".join(c * 2 for c in cleaned)
    if not re.fullmatch(r"[0-9a-fA-F]{6}", cleaned):
        raise HTTPException(status_code=400, detail=f"Invalid hex color: {color}")
    return int(cleaned[0:2], 16), int(cleaned[2:4], 16), int(cleaned[4:6], 16)


def relative_luminance(rgb: tuple[int, int, int]) -> float:
    def channel(v: int) -> float:
        s = v / 255.0
        return s / 12.92 if s <= 0.03928 else ((s + 0.055) / 1.055) ** 2.4

    r, g, b = rgb
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)


def contrast_ratio(fg: str, bg: str) -> float:
    l1 = relative_luminance(parse_hex(fg))
    l2 = relative_luminance(parse_hex(bg))
    lighter, darker = max(l1, l2), min(l1, l2)
    return round((lighter + 0.05) / (darker + 0.05), 2)


class ContrastRequest(BaseModel):
    foreground: str = Field(..., examples=["#f4f3ee"])
    background: str = Field(..., examples=["#09090b"])


class AuditRequest(BaseModel):
    code: str = Field(..., min_length=1, max_length=200_000)


AUDIT_RULES = [
    ("transition-all", "GPU-only motion (no transition: all)", re.compile(r"transition\s*:\s*all|transition-all")),
    ("window-confirm", "Custom confirm dialogs on destructive actions", re.compile(r"\bwindow\.(confirm|alert|prompt)\s*\(")),
    ("dead-hash-link", "No placebo controls or dead href=\"#\" links", re.compile(r'href\s*=\s*["\']#["\']')),
    ("em-dash", "Clean copy (no em-dashes)", re.compile(r"—")),
    ("middle-dot", "Clean copy (no middle-dots)", re.compile(r"·")),
    ("changelog-comment", "No changelog comments", re.compile(r"//\s*(Added|Fixed|Updated|Removed|NEW:)\b")),
    ("excuse-comment", "No excuse comments", re.compile(r"//\s*Simplified for brevity\b", re.IGNORECASE)),
]


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "service": "craftmotion-helper", "version": "1.1.0"}


@app.post("/v1/contrast", dependencies=[Depends(verify_key)])
def check_contrast(payload: ContrastRequest) -> dict:
    ratio = contrast_ratio(payload.foreground, payload.background)
    return {
        "foreground": payload.foreground,
        "background": payload.background,
        "ratio": ratio,
        "aa_normal": ratio >= 4.5,
        "aa_large": ratio >= 3.0,
        "aaa_normal": ratio >= 7.0,
        "aaa_large": ratio >= 4.5,
    }


@app.post("/v1/audit", dependencies=[Depends(verify_key)])
def audit_code(payload: AuditRequest) -> dict:
    results = []
    passed = 0
    for rule_id, label, pattern in AUDIT_RULES:
        hits = []
        for idx, line in enumerate(payload.code.splitlines(), start=1):
            if pattern.search(line):
                hits.append(idx)
        ok = len(hits) == 0
        if ok:
            passed += 1
        results.append({
            "id": rule_id,
            "gate": label,
            "status": "PASS" if ok else "FAIL",
            "lines": hits[:20],
        })
    return {
        "summary": f"{passed}/{len(AUDIT_RULES)} PASS",
        "results": results,
    }
