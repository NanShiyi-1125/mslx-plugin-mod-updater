<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { MessagePlugin } from 'tdesign-vue-next';
import { InfoCircleIcon, CloudDownloadIcon } from 'tdesign-icons-vue-next';
import { getConfig, saveConfig, scan, apply } from '../api/updater';
import type { UpdaterConfig, UpgradeReport } from '../types';

const props = defineProps<{ serverId?: number; instanceId?: number }>();
const currentServerId = computed(() => props.serverId || props.instanceId || 0);
const nodeContext = (window as any).MSLX_NodeContext?.use?.();
const httpClient = nodeContext?.request;

const loading = ref(false);
const scanning = ref(false);
const applying = ref(false);
const report = ref<UpgradeReport | null>(null);

const form = ref<UpdaterConfig>({
  sourceServerId: 0,
  targetServerId: 0,
  gameVersion: '26.4',
  loader: 'fabric',
  copyWorlds: true,
  overwriteWorld: false,
  overwriteMods: true,
  migrateWhitelist: true,
  migrateBridge: true,
  copyServerJson: true,
  fuzzyMatchByName: true,
});

const load = async () => {
  loading.value = true;
  try {
    const config = await getConfig(httpClient);
    if (config) {
      form.value = { ...form.value, ...config };
      if (!form.value.targetServerId && currentServerId.value) {
        form.value.targetServerId = currentServerId.value;
      }
    }
  } catch (err: any) {
    MessagePlugin.error(err?.message || '读取配置失败');
  } finally {
    loading.value = false;
  }
};

onMounted(load);

const handleSave = async () => {
  try {
    await saveConfig(form.value, httpClient);
    MessagePlugin.success('配置已保存');
  } catch (err: any) {
    MessagePlugin.error(err?.message || '保存失败');
  }
};

const handleScan = async () => {
  scanning.value = true;
  try {
    await saveConfig(form.value, httpClient);
    report.value = await scan(httpClient);
    MessagePlugin.success('扫描完成');
  } catch (err: any) {
    MessagePlugin.error(err?.message || '扫描失败');
  } finally {
    scanning.value = false;
  }
};

const handleApply = async () => {
  applying.value = true;
  try {
    await saveConfig(form.value, httpClient);
    report.value = await apply(form.value.copyWorlds, httpClient);
    MessagePlugin.success('处理完成');
  } catch (err: any) {
    MessagePlugin.error(err?.message || '处理失败');
  } finally {
    applying.value = false;
  }
};

const columns = [
  { colKey: 'fileName', title: '旧文件', width: 240 },
  { colKey: 'projectTitle', title: '项目', width: 180 },
  { colKey: 'targetVersion', title: '新版本', width: 140 },
  { colKey: 'state', title: '状态', width: 120 },
];
</script>

<template>
  <div class="mod-updater flex flex-col mx-auto w-full pb-8 text-xs sm:text-sm text-[var(--td-text-color-primary)]">
    <t-loading :loading="loading">
      <div class="p-3.5 mb-4 rounded-xl bg-[var(--td-bg-color-secondarycontainer)] border border-[var(--td-component-border)] flex items-start gap-2 text-xs leading-relaxed">
        <info-circle-icon class="text-blue-500 shrink-0 mt-0.5" />
        <span>扫描旧实例 mods 目录，用 SHA1 在 Modrinth 反查项目，再按目标游戏版本重新下载。CurseForge、GitHub 来源或改过的 jar 无法自动处理，会写进目标实例根目录的 mod-upgrade-unresolved.txt。</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 border-b border-dashed border-[var(--td-component-border)]">
        <div class="flex flex-col gap-1">
          <span class="text-[11px] text-[var(--td-text-color-secondary)]">旧实例 ID（26.3）</span>
          <t-input-number v-model="form.sourceServerId" :min="0" theme="normal" class="w-full" />
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[11px] text-[var(--td-text-color-secondary)]">新实例 ID（26.4）</span>
          <t-input-number v-model="form.targetServerId" :min="0" theme="normal" class="w-full" />
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[11px] text-[var(--td-text-color-secondary)]">目标游戏版本</span>
          <t-input v-model="form.gameVersion" placeholder="26.4" clearable />
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[11px] text-[var(--td-text-color-secondary)]">加载器</span>
          <t-select v-model="form.loader">
            <t-option value="fabric" label="Fabric" />
            <t-option value="neoforge" label="NeoForge" />
            <t-option value="forge" label="Forge" />
            <t-option value="quilt" label="Quilt" />
          </t-select>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 border-b border-dashed border-[var(--td-component-border)]">
        <div class="flex items-center justify-between">
          <span class="text-xs">复制存档到新实例</span>
          <t-switch v-model="form.copyWorlds" />
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs">覆盖已有存档</span>
          <t-switch v-model="form.overwriteWorld" :disabled="!form.copyWorlds" />
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs">覆盖同名 mod</span>
          <t-switch v-model="form.overwriteMods" />
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs">迁移白名单插件配置与记录</span>
          <t-switch v-model="form.migrateWhitelist" />
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs">迁移群服互通配置</span>
          <t-switch v-model="form.migrateBridge" />
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs">复制 white/ops/封禁 json</span>
          <t-switch v-model="form.copyServerJson" />
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs">哈希未命中时按名称搜索</span>
          <t-switch v-model="form.fuzzyMatchByName" />
        </div>
      </div>

      <div class="flex items-center gap-3 p-3">
        <t-button theme="primary" variant="outline" :loading="scanning" @click="handleScan">只扫描</t-button>
        <t-button theme="primary" :loading="applying" @click="handleApply">
          <template #icon><cloud-download-icon /></template>
          下载并复制存档
        </t-button>
        <t-button theme="default" variant="text" @click="handleSave">保存配置</t-button>
      </div>

      <div v-if="report" class="p-3">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3 text-xs">
          <div class="p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]">总数 {{ report.totalMods }}</div>
          <div class="p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]">可解析 {{ report.resolved }}</div>
          <div class="p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]">已下载 {{ report.downloaded }}</div>
          <div class="p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]">待处理 {{ report.unresolved.length }}</div>
        </div>

        <div v-if="report.copiedWorlds.length" class="mb-3 text-xs text-[var(--td-text-color-secondary)]">
          已复制存档：{{ report.copiedWorlds.join('、') }}
        </div>

        <div v-for="msg in report.messages" :key="msg" class="text-xs text-[var(--td-text-color-secondary)] mb-1">
          {{ msg }}
        </div>

        <t-table
          row-key="fileName"
          :data="report.items"
          :columns="columns"
          size="small"
          :max-height="360"
          class="mt-2"
        >
          <template #state="{ row }">
            <t-tag v-if="row.resolved" theme="success" variant="light" size="small">可升级</t-tag>
            <t-tag v-else theme="warning" variant="light" size="small">需手动</t-tag>
          </template>
        </t-table>
      </div>
    </t-loading>
  </div>
</template>

<style scoped>
.mod-updater { width: 100%; }
</style>
