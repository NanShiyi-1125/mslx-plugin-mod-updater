export interface UpdaterConfig {
  sourceServerId: number;
  targetServerId: number;
  gameVersion: string;
  loader: string;
  copyWorlds: boolean;
  overwriteWorld: boolean;
  overwriteMods: boolean;
  migrateWhitelist: boolean;
  migrateBridge: boolean;
  copyServerJson: boolean;
  fuzzyMatchByName: boolean;
}

export interface ModResolution {
  fileName: string;
  sha1: string;
  projectId: string;
  projectTitle: string;
  targetVersion: string;
  downloadUrl: string;
  targetFileName: string;
  resolved: boolean;
  reason: string;
}

export interface UpgradeReport {
  totalMods: number;
  resolved: number;
  downloaded: number;
  skipped: number;
  items: ModResolution[];
  unresolved: ModResolution[];
  messages: string[];
  worldsCopied: boolean;
  copiedWorlds: string[];
}
