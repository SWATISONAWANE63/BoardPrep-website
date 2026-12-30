"""Creates the clearly labelled DEMO PDFs. Run: python tools/generate_demo_pdfs.py (needs: pip install reportlab)"""
import json
from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parent.parent / "frontend"
data = json.loads((ROOT / "src/data/demoContent.json").read_text(encoding="utf-8"))
out = ROOT / "public/demo"
out.mkdir(parents=True, exist_ok=True)

for item in data["papers"] + data["materials"]:
    pdf = canvas.Canvas(str(out / f"{item['id']}.pdf"), pagesize=A4)
    pdf.setTitle(f"DEMO - {item['subject']}")
    pdf.setFont("Helvetica-Bold", 22)
    pdf.drawString(60, 770, "BoardPrep DEMO FILE")
    pdf.setFont("Helvetica", 13)
    lines = [
        f"Class {item['classId']} - {item['subject']}",
        item.get("chapter") or f"Sample paper layout ({item['year']})",
        "This is placeholder content for testing downloads.",
        "It is NOT an official board question paper or study material.",
    ]
    for i, line in enumerate(lines):
        pdf.drawString(60, 725 - i * 24, line)
    pdf.save()

print(f"Created {len(data['papers']) + len(data['materials'])} PDFs in {out}")
