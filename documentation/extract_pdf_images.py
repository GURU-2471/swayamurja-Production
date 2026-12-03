import pypdf, os
from PIL import Image

pdf_paths = [
    ('brochure', 'documentation/extracted_pdfs/oleObject2.bin.pdf'),
    ('company_profile', 'documentation/extracted_pdfs/oleObject3.bin.pdf')
]

out_dir = 'documentation/pdf_extracted_images'
os.makedirs(out_dir, exist_ok=True)

img_summary = []

for label, pdf_path in pdf_paths:
    reader = pypdf.PdfReader(pdf_path)
    print(f'Extracting images from {label} ({len(reader.pages)} pages)...')
    for page_idx, page in enumerate(reader.pages):
        for img_idx, img_obj in enumerate(page.images):
            out_name = f'{label}_p{page_idx+1}_{img_idx+1}_{img_obj.name}'
            out_path = os.path.join(out_dir, out_name)
            with open(out_path, 'wb') as f:
                f.write(img_obj.data)
            
            try:
                pil_im = Image.open(out_path)
                w, h = pil_im.size
                img_summary.append({
                    'label': label,
                    'page': page_idx + 1,
                    'name': out_name,
                    'width': w,
                    'height': h,
                    'kb': len(img_obj.data) // 1024,
                    'path': out_path
                })
            except Exception as e:
                pass

print(f'\nTotal extracted images: {len(img_summary)}')
# Sort by file size descending
sorted_imgs = sorted(img_summary, key=lambda x: x['kb'], reverse=True)
for s in sorted_imgs[:40]:
    print(f"Page {s['page']} ({s['label']}): {s['name']} | {s['width']}x{s['height']} px | {s['kb']} KB")
