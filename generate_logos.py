import os
from PIL import Image
import numpy as np

# Load official logo
img_path = 'c:\\Users\\SURYARAJA\\Desktop\\Web & App\\Car Near\\Carnear Official Logo.png'
img = Image.open(img_path).convert('RGB')
arr = np.array(img, dtype=np.float32)

# Find bounding box of non-black content in the official image
# Black background threshold
mask_nonblack = (arr[:, :, 0] > 15) | (arr[:, :, 1] > 15) | (arr[:, :, 2] > 15)
rows = np.any(mask_nonblack, axis=1)
cols = np.any(mask_nonblack, axis=0)
ymin, ymax = np.where(rows)[0][[0, -1]]
xmin, xmax = np.where(cols)[0][[0, -1]]

print(f"Bounding box: y=[{ymin}, {ymax}], x=[{xmin}, {xmax}], size=({xmax-xmin+1}, {ymax-ymin+1})")

# Crop tightly to content
cropped = arr[ymin:ymax+1, xmin:xmax+1]
h, w, _ = cropped.shape

r = cropped[:, :, 0]
g = cropped[:, :, 1]
b = cropped[:, :, 2]

# Detect red car components:
# Red pixels have high R, low G, low B
red_mask = (r > 80) & (r > g * 1.8) & (r > b * 1.8)

# The rest with brightness are the text / triangle mark
# Notice in CARNEAR: The letter 'A' has a red triangle!
# That red triangle in 'A' will be caught by red_mask because it's red!
# White / text mask is brightness where it's NOT red
white_mask = (r > 35) & (g > 35) & (b > 35) & (~red_mask)

# Compute smooth alpha channel from brightness
brightness = np.maximum(r, np.maximum(g, b))
# Linear normalized alpha with threshold
alpha = np.clip(brightness / 255.0 * 1.15, 0.0, 1.0)
alpha[brightness < 12] = 0.0
alpha_uint8 = (alpha * 255).astype(np.uint8)

# ----------------------------------------------------
# 1. CREATE DARK MODE LOGO (Red car + Pure White text)
# ----------------------------------------------------
dark_logo = np.zeros((h, w, 4), dtype=np.uint8)

# Red parts
dark_logo[:, :, 0] = np.where(red_mask, np.clip(r * 1.05, 0, 255), 0).astype(np.uint8)
dark_logo[:, :, 1] = np.where(red_mask, np.clip(g, 0, 255), 0).astype(np.uint8)
dark_logo[:, :, 2] = np.where(red_mask, np.clip(b, 0, 255), 0).astype(np.uint8)

# White parts -> crisp clean white (#FFFFFF) modulated by brightness
for c in range(3):
    dark_logo[:, :, c] = np.where(white_mask, np.clip(brightness * 1.15, 0, 255), dark_logo[:, :, c]).astype(np.uint8)

dark_logo[:, :, 3] = alpha_uint8

# ----------------------------------------------------
# 2. CREATE LIGHT MODE LOGO (Red car + Crisp Dark text #0A0A0A)
# ----------------------------------------------------
light_logo = np.zeros((h, w, 4), dtype=np.uint8)

# Red parts remain exact same vibrant red!
light_logo[:, :, 0] = np.where(red_mask, np.clip(r * 1.05, 0, 255), 0).astype(np.uint8)
light_logo[:, :, 1] = np.where(red_mask, np.clip(g, 0, 255), 0).astype(np.uint8)
light_logo[:, :, 2] = np.where(red_mask, np.clip(b, 0, 255), 0).astype(np.uint8)

# Text parts become crisp dark obsidian (#0A0A0A) with anti-aliasing preserved in alpha
for c in range(3):
    # #0A0A0A is RGB 10, 10, 10
    light_logo[:, :, c] = np.where(white_mask, 10, light_logo[:, :, c]).astype(np.uint8)

light_logo[:, :, 3] = alpha_uint8

# Save to destination paths
out_dark_brand = 'c:\\Users\\SURYARAJA\\Desktop\\Web & App\\Car Near\\assets\\brand\\carnear-logo-dark.png'
out_light_brand = 'c:\\Users\\SURYARAJA\\Desktop\\Web & App\\Car Near\\assets\\brand\\carnear-logo-light.png'

# Also update draven-website/assets/brand/ if it exists
draven_brand_dir = 'c:\\Users\\SURYARAJA\\Desktop\\Web & App\\Car Near\\draven-website\\assets\\brand'
os.makedirs(draven_brand_dir, exist_ok=True)
out_dark_draven = os.path.join(draven_brand_dir, 'carnear-logo-dark.png')
out_light_draven = os.path.join(draven_brand_dir, 'carnear-logo-light.png')

# Save PNGs
Image.fromarray(dark_logo).save(out_dark_brand, optimize=True)
Image.fromarray(light_logo).save(out_light_brand, optimize=True)
Image.fromarray(dark_logo).save(out_dark_draven, optimize=True)
Image.fromarray(light_logo).save(out_light_draven, optimize=True)

# Also save to root for safety
Image.fromarray(dark_logo).save('c:\\Users\\SURYARAJA\\Desktop\\Web & App\\Car Near\\carnear_logo_dark.png', optimize=True)
Image.fromarray(light_logo).save('c:\\Users\\SURYARAJA\\Desktop\\Web & App\\Car Near\\carnear_logo_light.png', optimize=True)

print("Successfully generated and saved all dark and light logos!")
