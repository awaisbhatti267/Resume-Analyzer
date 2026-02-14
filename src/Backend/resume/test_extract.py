from extract import extract_pdf_text

# Open your PDF in binary mode
with open("Muhammad Awais Bhatti.pdf", "rb") as f:
    text = extract_pdf_text(f)

# Print extracted text
print("==== Extracted Resume Text ====")
print(text)
