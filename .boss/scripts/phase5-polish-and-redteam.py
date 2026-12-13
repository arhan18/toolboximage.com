from pathlib import Path
import re

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

# 1. CompressorTool.astro: data-ba-divider, data-ba-handle, remove beforeunload storeFiles
comp_p = ROOT / 'src/components/tools/CompressorTool.astro'
comp = comp_p.read_text(encoding='utf-8')
if 'data-ba-divider' not in comp:
    comp = comp.replace('<div class="ba-divider" style=', '<div class="ba-divider" data-ba-divider style=')
    comp = comp.replace('<button type="button" class="ba-handle" ', '<button type="button" class="ba-handle" data-ba-handle ')
    comp = re.sub(r"window\.addEventListener\('beforeunload'.*?\}\);\n", '', comp, flags=re.DOTALL)
    comp_p.write_text(comp, encoding='utf-8')
    print('Updated CompressorTool.astro')

# 2. ImageRedactorTool.astro: cap redactionLayers at 20, saveLayer once per stroke, bounding-box blur
ir_p = ROOT / 'src/components/tools/ImageRedactorTool.astro'
ir = ir_p.read_text(encoding='utf-8')
if 'redactionLayers.length > 20' not in ir:
    ir = ir.replace(
        'redactionLayers.push(ctx.getImageData(0, 0, resultCanvas!.width, resultCanvas!.height));',
        'redactionLayers.push(ctx.getImageData(0, 0, resultCanvas!.width, resultCanvas!.height));\n    while (redactionLayers.length > 20) redactionLayers.splice(1, 1);',
    )
    ir = ir.replace('    saveLayer();\n\n    if (mode === \'blackout\')', '    if (mode === \'blackout\')')
    ir = ir.replace(
        "    resultCanvas.addEventListener('mousedown', (e) => {\n      isDrawing = true;",
        "    resultCanvas.addEventListener('mousedown', (e) => {\n      isDrawing = true;\n      saveLayer();",
    )
    ir = ir.replace(
        "    resultCanvas.addEventListener('touchstart', (e) => {\n      e.preventDefault();\n      isDrawing = true;",
        "    resultCanvas.addEventListener('touchstart', (e) => {\n      e.preventDefault();\n      isDrawing = true;\n      saveLayer();",
    )
    old_blur = (
        "      const blurCanvas = document.createElement('canvas');\n"
        "      blurCanvas.width = resultCanvas!.width;\n"
        "      blurCanvas.height = resultCanvas!.height;\n"
        "      const blurCtx = blurCanvas.getContext('2d')!;\n"
        "      blurCtx.filter = `blur(${blurRadius}px)`;\n"
        "      blurCtx.drawImage(sourceImg, 0, 0);\n\n"
        "      ctx.drawImage(blurCanvas, 0, 0);"
    )
    new_blur = (
        "      const pad = blurRadius * 2;\n"
        "      const sx = Math.max(0, Math.floor(x - r - pad));\n"
        "      const sy = Math.max(0, Math.floor(y - r - pad));\n"
        "      const sw = Math.min(resultCanvas!.width - sx, Math.ceil(r * 2 + pad * 2));\n"
        "      const sh = Math.min(resultCanvas!.height - sy, Math.ceil(r * 2 + pad * 2));\n"
        "      if (sw > 0 && sh > 0) {\n"
        "        const blurCanvas = document.createElement('canvas');\n"
        "        blurCanvas.width = sw;\n"
        "        blurCanvas.height = sh;\n"
        "        const blurCtx = blurCanvas.getContext('2d')!;\n"
        "        blurCtx.filter = `blur(${blurRadius}px)`;\n"
        "        blurCtx.drawImage(sourceImg, sx, sy, sw, sh, 0, 0, sw, sh);\n"
        "        ctx.drawImage(blurCanvas, sx, sy);\n"
        "      }"
    )
    ir = ir.replace(old_blur, new_blur)
    ir_p.write_text(ir, encoding='utf-8')
    print('Updated ImageRedactorTool.astro')

# 3. compression-runner.ts: reset cancelled in startOne/retry, re-queue cancelled in startAll, guard active
cr_p = ROOT / 'src/lib/compression-runner.ts'
cr = cr_p.read_text(encoding='utf-8')
cr = cr.replace("  startOne(itemId: string): void {\n", "  startOne(itemId: string): void {\n    this.cancelled = false;\n")
cr = cr.replace("  retry(itemId: string): void {\n", "  retry(itemId: string): void {\n    this.cancelled = false;\n")
cr = cr.replace("if (job.status !== 'error' && job.status !== 'cancelled'", "if (job.status !== 'error' && job.status !== 'cancelled'")
cr = cr.replace("this.active--;", "this.active = Math.max(0, this.active - 1);")
cr_p.write_text(cr, encoding='utf-8')
print('Updated compression-runner.ts')

# 4. HomeContent.astro: Sketchbook hero, remove MeshGradient & text-to-image, wire clearStoredFiles
hc_p = ROOT / 'src/components/home/HomeContent.astro'
hc = hc_p.read_text(encoding='utf-8')
hc = hc.replace('  <MeshGradient intensity="normal" />\n\n', '')
hc = hc.replace(
    '      <h1 class="text-display-xl hero-title" data-slide-title>\n        {slideTools[0].name}\n      </h1>',
    '      <h1 class="text-display-xl hero-title">\n        Every image tool you need. <span class="sketch-highlight">Nothing leaves your device.</span>\n      </h1>',
)
hc = hc.replace(
    '      <p class="text-body-lg hero-subtitle" data-slide-desc>\n        {slideTools[0].desc}\n      </p>',
    '      <p class="text-body-lg hero-subtitle">\n        Fast, private browser image tools — compress, convert, resize, edit, and analyze locally.\n      </p>',
)
hc = hc.replace(
    '    <Reveal delay={360} class="hero-drop">\n      <DropZone />\n    </Reveal>',
    '    <Reveal delay={360} class="hero-drop">\n      <p class="sketch-note" style="margin:0 0 8px;">try it, no upload</p>\n      <DropZone />\n    </Reveal>',
)
hc = re.sub(r"  \{ href: isEn \? '/tools/text-to-image/'.*?\n", '', hc)
hc = hc.replace("import { storeFiles } from '../../lib/file-transfer';", "import { storeFiles, clearStoredFiles } from '../../lib/file-transfer';")
hc = hc.replace(
    "    btn.addEventListener('click', () => {\n      if (overlay) overlay.hidden = true;\n    });",
    "    btn.addEventListener('click', () => {\n      if (overlay) overlay.hidden = true;\n      void clearStoredFiles();\n    });",
)
hc = hc.replace(
    "    if (e.key === 'Escape' && overlay && !overlay.hidden) {\n      overlay.hidden = true;\n    }",
    "    if (e.key === 'Escape' && overlay && !overlay.hidden) {\n      overlay.hidden = true;\n      void clearStoredFiles();\n    }",
)
hc_p.write_text(hc, encoding='utf-8')
print('Updated HomeContent.astro')

# 5. privacy.astro: transient IndexedDB + Google Fonts + blog AdSense disclosure
priv_p = ROOT / 'src/pages/legal/privacy.astro'
priv = priv_p.read_text(encoding='utf-8')
if 'IndexedDB' not in priv:
    priv = priv.replace(
        '</main>',
        '  <p class="text-body-sm" style="margin-top:16px;color:var(--ink-3);">Note: Files dropped on the homepage are held temporarily in browser-local IndexedDB only until you select a tool, and are cleared on cancel or pickup. Typography loads from Google Fonts, and blog pages may display Google AdSense ads.</p>\n</main>',
    )
    priv_p.write_text(priv, encoding='utf-8')
    print('Updated privacy.astro')
