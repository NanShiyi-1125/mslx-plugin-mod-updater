import ModUpdater from './views/ModUpdater.vue';
import './style.css';
import { CloudDownloadIcon } from 'tdesign-icons-vue-next';

export const pluginConfig = {
  name: 'MSLX.Plugin.ModUpdater',
  version: '0.1.0',
  routes: [],
  extensions: [
    {
      slot: 'instance-settings-tab',
      component: ModUpdater,
      label: '版本升级',
      icon: CloudDownloadIcon,
    },
  ],
};
