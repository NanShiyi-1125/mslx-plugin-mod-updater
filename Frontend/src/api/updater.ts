import defaultRequest from 'mslx-request';
import type { UpdaterConfig, UpgradeReport } from '../types';

export type HttpClient = {
  get: (config: any, options?: any) => Promise<any>;
  post: (config: any, options?: any) => Promise<any>;
};

const BASE_URL = '/api/plugin/mslx-plugin-mod-updater/updater';

export async function getConfig(client: HttpClient = defaultRequest): Promise<UpdaterConfig> {
  return await client.get({ url: `${BASE_URL}/config` });
}

export async function saveConfig(data: UpdaterConfig, client: HttpClient = defaultRequest): Promise<void> {
  return await client.post({ url: `${BASE_URL}/config`, data });
}

export async function scan(client: HttpClient = defaultRequest): Promise<UpgradeReport> {
  return await client.post({ url: `${BASE_URL}/scan` });
}

export async function apply(copyWorlds: boolean, client: HttpClient = defaultRequest): Promise<UpgradeReport> {
  return await client.post({ url: `${BASE_URL}/apply?copyWorlds=${copyWorlds ? 'true' : 'false'}` });
}
