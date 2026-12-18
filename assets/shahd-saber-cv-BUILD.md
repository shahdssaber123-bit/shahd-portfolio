# Shahd Saber CV - source and how to rebuild it

`assets/shahd-saber-cv.pdf` is generated from `assets/shahd-saber-cv.html` in this folder.
Edit the HTML, render it, and replace the PDF. Do not edit the PDF.

Live file as of 2026-12-18: 68,423 bytes, md5 60476425b03c8294e381ed7327886405,
one A4 page, served at /assets/shahd-saber-cv.pdf (and copied under
/preview-ij2w5x6m/assets/ for the preview site).

## Rebuild

    google-chrome --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
      --print-to-pdf=/tmp/shahd-saber-cv.pdf \
      file:///absolute/path/to/assets/shahd-saber-cv.html

Then check it is still one page and that the text is selectable:

    pdfinfo /tmp/shahd-saber-cv.pdf | grep -E 'Pages|Page size'
    pdftotext /tmp/shahd-saber-cv.pdf - | head -20

## It will not reproduce the md5

The live PDF was produced by headless Chrome and then passed through Ghostscript.
A fresh render gives a slightly different byte count and a different md5 (68,410 vs
68,423 bytes on 2026-12-18) because Chrome and Ghostscript versions differ. The text
and layout come out the same. Judge a rebuild by page count, by pdftotext output and
by eye, not by md5.

## Spacing values baked into the HTML

The layout is tuned to fit exactly one page. These are the values that produced the
live file, already applied in `shahd-saber-cv.html`; change them only if the page
overflows or leaves dead space.

    TOP=18  BOT=14  LH=10.45  LHS=10.2  LI=0.8  SEC=3.0  ENT=4.0  H2PB=2.1
    SKP=3.4  SKM=5.5  SUMM=5.0  ULM=1.5  LS2=1.0  LSS=0.65  HPB=13  CMT=2.0
    PLM=1.6  PJM=4.0  EDM=5.0

The page is full. At 100 dpi the last ink sits on row 1141 of 1170, about a 7.4 mm
bottom margin. Adding a project entry (four or five lines, roughly 20 mm) does not
fit without either reducing type size and spacing or allowing a second page.

## Content rules

- Every line of the template the client supplied is kept verbatim; additions only.
- Links live on the contact line (portfolio) and under the Waste to Value and Small Pro
  entries. All of them point at https://shahdssaber123-bit.github.io/shahd-portfolio/.
- Anything added must be a fact from her own material, not invented.
