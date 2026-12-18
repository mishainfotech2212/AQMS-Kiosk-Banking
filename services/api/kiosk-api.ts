import { apiRequest } from '@/services/api/client';
import { API_PATHS } from '@/services/api/config';
import {
  mapBranchesFromValidate,
  mapErrorMessage,
  mapGenerateTokenResult,
  mapOrganization,
  mapPriorityTypes,
  mapServicesTree,
  isApiSuccess,
} from '@/services/api/mappers';
import type {
  ApiBranch,
  ApiPriorityType,
  CreateTicketResult,
  GenerateTokenPayload,
  KioskOrganization,
  ServiceTreeNode,
} from '@/services/api/types';

export type ValidateKioskCodeResult = {
  ok: boolean;
  /** Stable reason for UI / i18n mapping */
  reason?: 'invalid_code' | 'no_branches' | 'error';
  message?: string;
  organization: KioskOrganization | null;
  branches: ApiBranch[];
};

/**
 * Step 1 — validate-kiosk-code
 * POST { "kiosk_code": "ABCD12" }
 */
export async function apiValidateKioskCode(kioskCode: string): Promise<ValidateKioskCodeResult> {
  const code = kioskCode.trim();

  const data = await apiRequest<unknown>(API_PATHS.validateKioskCode, {
    method: 'POST',
    json: { kiosk_code: code },
  });

  if (!isApiSuccess(data)) {
    return {
      ok: false,
      reason: 'invalid_code',
      message: mapErrorMessage(data) ?? 'Invalid kiosk code',
      organization: null,
      branches: [],
    };
  }

  const branches = mapBranchesFromValidate(data);
  const organization = mapOrganization(data);

  // Backend omits branches with zero counters — empty list means nothing can be served.
  if (branches.length === 0) {
    return {
      ok: false,
      reason: 'no_branches',
      message: 'No branches with counters are available for this kiosk',
      organization,
      branches: [],
    };
  }

  return {
    ok: true,
    organization,
    branches,
  };
}

/**
 * Step 4 — get-services-by-branch
 * POST { "branch_id": "..." }
 */
export async function apiGetServicesByBranch(branchId: string): Promise<ServiceTreeNode[]> {
  const data = await apiRequest<unknown>(API_PATHS.getServicesByBranch, {
    method: 'POST',
    json: { branch_id: branchId },
  });

  if (!isApiSuccess(data)) {
    return [];
  }

  const tree = mapServicesTree(data);
  return tree.length > 0 ? tree : [];
}

/**
 * Priority step — get-priority-types-by-branch
 * POST { "branch_id": "...", "service_id": "..." }
 * When service_id is set, only priorities mapped to counters that serve that service are returned.
 */
export async function apiGetPriorityTypesByBranch(
  branchId: string,
  serviceId?: string | null,
): Promise<ApiPriorityType[]> {
  const json: Record<string, string> = { branch_id: branchId };
  if (serviceId) json.service_id = serviceId;

  const data = await apiRequest<unknown>(API_PATHS.getPriorityTypesByBranch, {
    method: 'POST',
    json,
  });

  if (!isApiSuccess(data)) {
    return [];
  }

  return mapPriorityTypes(data);
}

/**
 * Step 6 — generate-token
 */
export async function apiGenerateToken(payload: GenerateTokenPayload): Promise<CreateTicketResult> {
  const data = await apiRequest<unknown>(API_PATHS.generateToken, {
    method: 'POST',
    json: payload,
  });

  const mapped = mapGenerateTokenResult(data);
  if (mapped) return mapped;

  throw new Error(mapErrorMessage(data) ?? 'Failed to create ticket');
}
