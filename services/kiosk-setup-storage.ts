import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

import type { ApiBranch, KioskOrganization } from '@/services/api/types';

const FILE_NAME = 'bank-kiosk-setup.json';
const WEB_KEY = 'bank-kiosk-setup';

export type SavedKioskSetup = {
  kioskId: string;
  organization: KioskOrganization;
  branchList: ApiBranch[];
  branchId: string;
};

function isBranch(value: unknown): value is ApiBranch {
  if (!value || typeof value !== 'object') return false;
  const branch = value as ApiBranch;
  return typeof branch.id === 'string' && branch.id.length > 0 && typeof branch.name === 'string';
}

function isOrganization(value: unknown): value is KioskOrganization {
  if (!value || typeof value !== 'object') return false;
  const org = value as KioskOrganization;
  return typeof org.id === 'string' && org.id.length > 0 && typeof org.name === 'string';
}

function isSavedSetup(value: unknown): value is SavedKioskSetup {
  if (!value || typeof value !== 'object') return false;
  const setup = value as SavedKioskSetup;
  return (
    typeof setup.kioskId === 'string' &&
    setup.kioskId.trim().length > 0 &&
    typeof setup.branchId === 'string' &&
    setup.branchId.length > 0 &&
    isOrganization(setup.organization) &&
    Array.isArray(setup.branchList) &&
    setup.branchList.length > 0 &&
    setup.branchList.every(isBranch) &&
    setup.branchList.some((branch) => branch.id === setup.branchId)
  );
}

function setupFile(): File {
  return new File(Paths.document, FILE_NAME);
}

async function readRaw(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return globalThis.localStorage?.getItem(WEB_KEY) ?? null;
  }
  const file = setupFile();
  if (!file.exists) return null;
  return file.text();
}

function writeRaw(value: string): void {
  if (Platform.OS === 'web') {
    globalThis.localStorage?.setItem(WEB_KEY, value);
    return;
  }
  const file = setupFile();
  if (!file.exists) {
    file.create();
  }
  file.write(value);
}

export async function loadKioskSetup(): Promise<SavedKioskSetup | null> {
  try {
    const raw = await readRaw();
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isSavedSetup(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function saveKioskSetup(setup: SavedKioskSetup): Promise<void> {
  writeRaw(JSON.stringify(setup));
}
