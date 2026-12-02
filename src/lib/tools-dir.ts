import type { ToolConfig } from '../types';
import { CREATOR_TOOL_CONFIGS } from './tools/creator-tool-configs';

export interface ToolsDirEntry {
  href: string;
  label: string;
  desc: string;
  icon?: string;
  status: 'Live' | 'Soon' | 'Planned';
}

export function mergeTools(tools: ToolConfig[]): ToolConfig[] {
  const seen = new Set(tools.map((t) => t.id));
  const creators = Object.values(CREATOR_TOOL_CONFIGS) as unknown as ToolConfig[];
  const extra: ToolConfig[] = [];

  for (const creator of creators) {
    if (!creator || !creator.id) continue;
    if (seen.has(creator.id)) continue;
    seen.add(creator.id);
    extra.push(creator);
  }

  return [...tools, ...extra];
}

export function mapToolToEntry(
  t: ToolConfig,
  getName: (id: string) => string,
  getDesc: (id: string) => string,
): ToolsDirEntry {
  const resolvedName = getName(t.id);
  const resolvedDesc = getDesc(t.id);

  return {
    href: t.path,
    label: resolvedName && resolvedName !== t.id ? resolvedName : t.name,
    desc: resolvedDesc && resolvedDesc !== t.id ? resolvedDesc : t.description,
    icon: t.icon,
    status: t.status === 'live' ? 'Live' as const : t.status === 'coming-soon' ? 'Soon' as const : 'Planned' as const,
  };
}

export function getAllTools(
  compressTools: ToolsDirEntry[],
  tools: ToolConfig[],
  getName: (id: string) => string,
  getDesc: (id: string) => string,
): ToolsDirEntry[] {
  const dynamic = mergeTools(tools)
    .filter((t) => t.id !== 'compressor')
    .map((t) => mapToolToEntry(t, getName, getDesc));
  return [...compressTools, ...dynamic];
}

export function getCompressTools(compressTools: ToolsDirEntry[]): ToolsDirEntry[] {
  return compressTools;
}

export function getToolsByCategory(
  cat: string,
  tools: ToolConfig[],
  getName: (id: string) => string,
  getDesc: (id: string) => string,
): ToolsDirEntry[] {
  return mergeTools(tools)
    .filter((t) => t.id !== 'compressor' && t.category === cat)
    .map((t) => mapToolToEntry(t, getName, getDesc));
}
