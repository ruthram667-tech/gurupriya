import fitz  # PyMuPDF
import os

pdf_path = "PDF Gallery_20260813_205613.pdf"
output_dir = "public"

os.makedirs(output_dir, exist_ok=True)

try:
    doc = fitz.open(pdf_path)
    print(f"PDF has {len(doc)} pages. Extracting all...")
    
    for i in range(len(doc)):
        page = doc.load_page(i)
        pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))
        output_file = os.path.join(output_dir, f"photo{i+1}.jpg")
        pix.save(output_file)
        print(f"Extracted {output_file} from page {i+1}")

    print(f"\nAll done! Extracted {len(doc)} photos to 'public' folder.")

except Exception as e:
    print(f"Error: {e}")
