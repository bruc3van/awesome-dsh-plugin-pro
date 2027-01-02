#!/usr/bin/env python3
"""Render reports/2026/2026-dsh-ecosystem-annual-report-zh.html to a print-grade A4 PDF
via Playwright Chromium and export every page as PNG for mandatory visual QA."""
from pathlib import Path
import shutil
import fitz
from playwright.sync_api import sync_playwright

ROOT = Path.cwd()
HTML_PATH = ROOT / "reports" / "2026" / "2026-dsh-ecosystem-annual-report-zh.html"
PDF_PATH = ROOT / "reports" / "2026-dsh-ecosystem-annual-report-zh.pdf"
PAGES_DIR = ROOT / "Temp" / "annual-report-2026" / "pdf-pages"

FOOTER_HTML = (
    '<div style="width:100%;font-family:Noto Sans SC,Microsoft YaHei,sans-serif;'
    'font-size:7.5px;color:#475569;padding:0 13mm;display:flex;justify-content:space-between;'
    'align-items:center;border-top:0.5px solid rgba(15,23,42,0.14);padding-top:3.5px;">'
    '<span style="display:inline-flex;align-items:center;gap:3px;">© 2026–2027 DSH Market Pro (dsh-market-pro.com) · '
    '<svg viewBox="0 0 24 24" width="7.5" height="7.5" style="display:inline-block;vertical-align:-1px;">'
    '<path fill="#475569" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>'
    '</svg>@bruc3van</span>'
    '<span>版权所有 · 引用请注明出处 · 第 <span class="pageNumber"></span> / <span class="totalPages"></span> 页</span>'
    '</div>'
)


def main():
    if PAGES_DIR.exists():
        shutil.rmtree(PAGES_DIR)
    PAGES_DIR.mkdir(parents=True, exist_ok=True)

    url = HTML_PATH.resolve().as_uri()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1240, "height": 1754})
        page.goto(url, wait_until="load", timeout=60000)
        page.evaluate("() => document.fonts.ready")
        page.evaluate(
            """async () => {
                const imgs = Array.from(document.querySelectorAll('img'));
                await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => {
                    img.addEventListener('load', res, { once: true });
                    img.addEventListener('error', res, { once: true });
                })));
            }"""
        )
        page.wait_for_timeout(400)
        full_bytes = page.pdf(
            format="A4",
            print_background=True,
            prefer_css_page_size=True,
            display_header_footer=True,
            header_template="<div></div>",
            footer_template=FOOTER_HTML,
        )
        full_doc = fitz.open(stream=full_bytes, filetype="pdf")
        total_pages = len(full_doc)
        if total_pages >= 2:
            # Render front cover (page 1) and back cover (last page) without running footer
            clean_bytes = page.pdf(
                format="A4",
                print_background=True,
                prefer_css_page_size=True,
                display_header_footer=False,
                page_ranges=f"1,{total_pages}",
            )
            clean_doc = fitz.open(stream=clean_bytes, filetype="pdf")
            if len(clean_doc) == 2:
                out = fitz.open()
                out.insert_pdf(clean_doc, from_page=0, to_page=0)
                if total_pages > 2:
                    out.insert_pdf(full_doc, from_page=1, to_page=total_pages - 2)
                out.insert_pdf(clean_doc, from_page=1, to_page=1)
                out.save(str(PDF_PATH), deflate=True, garbage=3)
                out.close()
            else:
                full_doc.save(str(PDF_PATH), deflate=True, garbage=3)
            clean_doc.close()
        else:
            full_doc.save(str(PDF_PATH), deflate=True, garbage=3)
        full_doc.close()
        browser.close()

    doc = fitz.open(str(PDF_PATH))
    size_mb = PDF_PATH.stat().st_size / (1024 * 1024)
    print(f"PDF generated: {PDF_PATH} | pages={len(doc)} | size={size_mb:.2f} MB")
    for idx, pg in enumerate(doc):
        txt_len = len(pg.get_text("text").strip())
        pix = pg.get_pixmap(dpi=130, alpha=False)
        out_png = PAGES_DIR / f"page-{idx + 1:02d}.png"
        pix.save(str(out_png))
        # Estimate whitespace ratio
        samples = pix.samples
        step = 3 * 16
        white = 0
        total = 0
        for pos in range(0, len(samples) - 2, step):
            if samples[pos] > 246 and samples[pos + 1] > 246 and samples[pos + 2] > 246:
                white += 1
            total += 1
        ws_pct = (white / total * 100) if total else 0
        print(f"  Page {idx + 1:02d}: textChars={txt_len:4d} | whiteSpace={ws_pct:5.1f}% | {pix.width}x{pix.height}")
    doc.close()


if __name__ == "__main__":
    main()
