import re

# Read the file
with open(r'c:\Users\MUKESH\OneDrive\Desktop\FAAYAS\updated_one\updated_one\portfolio-build-main\portfolio-build-main\src\data\templates.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Define replacements for each template
replacements = [
    # IT/Software
    ("id: 2,", "stackflow_preview_1767785420069.png"),
    ("id: 3,", "devtimeline_preview_1767785441355.png"),
    ("id: 4,", "projecthub_preview_1767785459471.png"),
    ("id: 5,", "techbrand_preview_1767785478790.png"),
    # Mechanical
    ("id: 6,", "mechcore_preview_1767785517197.png"),
    ("id: 7,", "designforge_preview_1767785535177.png"),
    ("id: 8,", "manufacto_preview_1767785555943.png"),
    ("id: 9,", "automech_preview_1767785580149.png"),
    ("id: 10,", "engineerx_preview_1767785598042.png"),
    # Civil
    ("id: 11,", "civilpro_preview_1767785652667.png"),
    ("id: 12,", "structura_preview_1767785679662.png"),
    ("id: 13,", "buildtrack_preview_1767785701679.png"),
    ("id: 14,", "siteview_preview_1767785720941.png"),
    ("id: 15,", "infralead_preview_1767785742064.png"),
    # Business
    ("id: 16,", "proprofile_preview_1767785776275.png"),
    ("id: 17,", "clientfirst_preview_1767785797798.png"),
    ("id: 18,", "brandyou_preview_1767785852431.png"),
    ("id: 19,", "corpclean_preview_1767785870653.png"),
]

# Process each template
for id_marker, preview_filename in replacements:
    # Find the template block
    pattern = rf'({re.escape(id_marker)}.*?previewImage: )([\'"]/templates/[^\'\"]+[\'"])'
    replacement = rf'\1\'/templates/previews/{preview_filename}\''
    content = re.sub(pattern, replacement, content, flags=re.DOTALL)

# Write back
with open(r'c:\Users\MUKESH\OneDrive\Desktop\FAAYAS\updated_one\updated_one\portfolio-build-main\portfolio-build-main\src\data\templates.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated 18 template preview paths successfully!")
