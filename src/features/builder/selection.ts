/**
 * Builder selection model (spec §10.2) — pure functions, no browser APIs, shared by the client
 * store, the contact form and the server schema. Only allowlisted enum IDs ever leave this module.
 */
import { builderCopy, businessTypes, capabilities, capabilityIds, type BusinessType, type CapabilityId } from '@/content/catalog/capabilities';

export type BuilderSelection = {
  version: 1;
  businessType: BusinessType | null;
  capabilities: CapabilityId[];
};

export const EMPTY_SELECTION: BuilderSelection = Object.freeze({ version: 1, businessType: null, capabilities: [] }) as BuilderSelection;

const businessIds = businessTypes.map((b) => b.id) as readonly string[];
export const isBusinessType = (v: unknown): v is BusinessType => typeof v === 'string' && businessIds.includes(v);
export const isCapabilityId = (v: unknown): v is CapabilityId => typeof v === 'string' && (capabilityIds as readonly string[]).includes(v);

/** Deduplicate, drop unknown IDs, cap at ten and return in stable catalog order. */
export function normaliseCapabilities(input: readonly unknown[]): CapabilityId[] {
  const set = new Set(input.slice(0, 50).filter(isCapabilityId));
  return capabilityIds.filter((id) => set.has(id));
}

/** Parse anything (stored JSON, request body) into a valid selection, or null. Old/unknown versions fall back safely. */
export function parseSelection(raw: unknown): BuilderSelection | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (r.version !== 1) return null;
  const caps = Array.isArray(r.capabilities) ? normaliseCapabilities(r.capabilities) : [];
  return { version: 1, businessType: isBusinessType(r.businessType) ? r.businessType : null, capabilities: caps };
}

/**
 * Query handoff: `?business=retail&cap=ecommerce,erp`. Returns null unless the query contains at
 * least one valid explicit parameter (then it wins over stored state, spec §10.2).
 */
export function selectionFromQuery(search: string): BuilderSelection | null {
  const params = new URLSearchParams(search.length > 500 ? '' : search);
  const business = params.get('business');
  const caps = (params.get('cap') ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const businessType = isBusinessType(business) ? business : null;
  const capabilitiesList = normaliseCapabilities(caps);
  if (!businessType && capabilitiesList.length === 0) return null;
  return { version: 1, businessType, capabilities: capabilitiesList };
}

export function selectionToQuery(s: BuilderSelection): string {
  const params = new URLSearchParams();
  if (s.businessType) params.set('business', s.businessType);
  if (s.capabilities.length) params.set('cap', s.capabilities.join(','));
  const q = params.toString().replace(/%2C/g, ',');
  return q ? `?${q}` : '';
}

export const toggleCapability = (s: BuilderSelection, id: CapabilityId, on?: boolean): BuilderSelection => {
  const has = s.capabilities.includes(id);
  const next = on ?? !has;
  if (next === has) return s;
  return { ...s, capabilities: normaliseCapabilities(next ? [...s.capabilities, id] : s.capabilities.filter((c) => c !== id)) };
};

export const capabilityLabel = (id: CapabilityId) => capabilities.find((c) => c.id === id)!.label;
export const businessLabel = (id: BusinessType | null) => (id ? businessTypes.find((b) => b.id === id)!.label : builderCopy.businessNotSpecified);

/** Plain-text brief (spec §10.3 template). */
export function formatBrief(s: BuilderSelection): string {
  return [
    builderCopy.briefHeading,
    `${builderCopy.briefBusiness}: ${businessLabel(s.businessType)}`,
    `${builderCopy.briefCapabilities}:`,
    ...s.capabilities.map((id) => `- ${capabilityLabel(id)}`),
    '',
    builderCopy.briefDisclaimer,
    '',
  ].join('\n');
}
