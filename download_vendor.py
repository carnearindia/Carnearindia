import urllib.request
import os

vendor_dir = r"C:\Users\SURYARAJA\Desktop\Web & App\Car Near\assets\vendor"
os.makedirs(vendor_dir, exist_ok=True)

files = {
    "gsap.min.js": "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js",
    "ScrollTrigger.min.js": "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js",
    "lenis.min.js": "https://unpkg.com/lenis@1.1.18/dist/lenis.min.js"
}

headers = {'User-Agent': 'Mozilla/5.0'}

for name, url in files.items():
    dest = os.path.join(vendor_dir, name)
    print(f"Downloading {name} from {url}...")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
            with open(dest, "wb") as f:
                f.write(data)
        print(f"Saved {name} ({len(data)} bytes)")
    except Exception as e:
        print(f"Error downloading {name}: {e}")

# Also copy to draven-website/assets/vendor
dest2 = r"C:\Users\SURYARAJA\Desktop\Web & App\Car Near\draven-website\assets\vendor"
os.makedirs(dest2, exist_ok=True)
import shutil
for name in files.keys():
    s = os.path.join(vendor_dir, name)
    if os.path.exists(s):
        shutil.copy(s, os.path.join(dest2, name))
print("Vendor libraries ready.")
