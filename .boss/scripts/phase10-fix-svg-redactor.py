from pathlib import Path
import re

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

# 1. SVGOptimizerTool.astro: call local optimizeSvg instead of window.svgo
svg_p = ROOT / 'src/components/tools/SVGOptimizerTool.astro'
st = svg_p.read_text(encoding='utf-8')
st = re.sub(
    r'  const runOptimizeSvg = async \(svg: string\): Promise<string> => \{.*?\n  \};',
    '''  const runOptimizeSvg = async (svg: string): Promise<string> => {
    const precision = parseInt(precisionSlider?.value ?? '2', 10) || 2;
    const result = optimizeSvg(svg, { precision });
    return result.data;
  };''',
    st,
    flags=re.DOTALL,
)
svg_p.write_text(st, encoding='utf-8')
print('Fixed SVGOptimizerTool.astro')

# 2. ImageRedactorTool.astro: enable downloadSection on upload
ir_p = ROOT / 'src/components/tools/ImageRedactorTool.astro'
ir = ir_p.read_text(encoding='utf-8')
ir = ir.replace('if (downloadSection) downloadSection.hidden = true;\n    updateResultInfo();', 'if (downloadSection) downloadSection.hidden = false;\n    updateResultInfo();')
ir_p.write_text(ir, encoding='utf-8')
print('Fixed ImageRedactorTool.astro')
