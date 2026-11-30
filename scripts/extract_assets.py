#!/usr/bin/env python3
"""
Extrai os renders arquitetônicos e plantas humanizadas limpos de Edifício Maria Alice-1.pdf
e converte para WebP otimizado para web.
"""
from pathlib import Path
import io
import pymupdf
from PIL import Image

PDF_PATH = Path("/tmp/edificio_maria_alice.pdf")
OUT_DIR = Path("/home/antigravity/edificio-maria-alice/assets/images")
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Mapeamento: (pagina_1_based, indice_imagem_na_pagina, nome_arquivo, max_width, bg_hex_se_alpha)
ASSET_MAP = [
    (1, 0, "fachada-noturna.webp", 1800, None),
    (2, 1, "fachada-diurna.webp", 1400, None),
    (4, 0, "suite.webp", 1400, None),
    (5, 0, "closet-suite.webp", 1400, None),
    (5, 1, "banho-suite.webp", 1400, None),
    (6, 0, "quarto-01.webp", 1400, None),
    (7, 0, "escritorio.webp", 1400, None),
    (8, 1, "planta-1-pavimento.webp", 1900, "#CFC6C1"),
    (9, 0, "privativa-sala.webp", 1400, None),
    (10, 0, "privativa-cozinha.webp", 1400, None),
    (11, 0, "privativa-lavanderia.webp", 1400, None),
    (12, 0, "privativa-102-gourmet.webp", 1400, None),
    (13, 0, "privativa-102-spa.webp", 1400, None),
    (14, 0, "privativa-101-gourmet.webp", 1400, None),
    (15, 1, "planta-2-pavimento-tipo.webp", 1900, "#CFC6C1"),
    (16, 0, "tipo-sala.webp", 1400, None),
    (17, 0, "tipo-cozinha-bar.webp", 1400, None),
    (18, 0, "tipo-cozinha-servico.webp", 1400, None),
    (19, 1, "planta-3-pavimento-cobertura-n1.webp", 1900, "#CFC6C1"),
    (20, 0, "cobertura-cozinha-n1.webp", 1400, None),
    (21, 0, "cobertura-bancada-n1.webp", 1400, None),
    (22, 1, "planta-4-pavimento-cobertura-n2.webp", 1900, "#CFC6C1"),
    (23, 0, "cobertura-sala-n2.webp", 1400, None),
    (24, 1, "cobertura-lavanderia-n2.webp", 1400, None),
    (25, 0, "cobertura-gourmet-interno.webp", 1400, None),
    (26, 0, "cobertura-terraco-spa.webp", 1400, None),
]


def main():
    doc = pymupdf.open(PDF_PATH)
    for page_num, img_idx, filename, max_w, bg_hex in ASSET_MAP:
        page = doc[page_num - 1]
        imgs = page.get_images(full=True)
        xref = imgs[img_idx][0]
        base = doc.extract_image(xref)
        img = Image.open(io.BytesIO(base["image"]))

        # Trata máscara / transparência (ex.: plantas recortadas)
        smask = imgs[img_idx][1]
        if smask:
            mask_base = doc.extract_image(smask)
            mask = Image.open(io.BytesIO(mask_base["image"])).convert("L")
            if mask.size != img.size:
                mask = mask.resize(img.size, Image.Resampling.LANCZOS)
            img = img.convert("RGBA")
            img.putalpha(mask)

            # Recorta margens transparentes excedentes mantendo respiro uniforme
            bbox = img.getbbox()
            if bbox:
                pad_x = max(32, int((bbox[2] - bbox[0]) * 0.04))
                pad_y = max(32, int((bbox[3] - bbox[1]) * 0.04))
                crop_box = (
                    max(0, bbox[0] - pad_x),
                    max(0, bbox[1] - pad_y),
                    min(img.width, bbox[2] + pad_x),
                    min(img.height, bbox[3] + pad_y),
                )
                img = img.crop(crop_box)

        if img.mode in ("RGBA", "LA") and bg_hex:
            bg = Image.new("RGBA", img.size, bg_hex)
            bg.paste(img, (0, 0), img)
            img = bg.convert("RGB")
        elif img.mode != "RGB":
            img = img.convert("RGB")

        # Recorta bordas transparentes/vazias em plantas, se necessário, preservando margem limpa
        if img.width > max_w:
            ratio = max_w / img.width
            new_size = (max_w, int(img.height * ratio))
            img = img.resize(new_size, Image.Resampling.LANCZOS)

        out_path = OUT_DIR / filename
        img.save(out_path, "WEBP", quality=86, method=6)
        size_kb = out_path.stat().st_size / 1024
        print(f"OK {filename:38s} | {img.width}x{img.height} | {size_kb:6.1f} KB")


if __name__ == "__main__":
    main()
