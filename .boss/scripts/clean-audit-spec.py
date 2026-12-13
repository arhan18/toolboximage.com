from pathlib import Path

p = Path('/Volumes/Arhan/Antigravity/toolboximage.com/e2e/audit/tool-audit.spec.ts')
removed = ('/tools/avif-to-jpg/', '/tools/flipper/', '/tools/watermark-remover/', '/tools/text-to-image/')
lines = p.read_text(encoding='utf-8').splitlines(True)
kept = [l for l in lines if not any(r in l for r in removed)]
p.write_text(''.join(kept), encoding='utf-8')
print(f'Cleaned tool-audit.spec.ts: {len(lines)} -> {len(kept)} lines')
