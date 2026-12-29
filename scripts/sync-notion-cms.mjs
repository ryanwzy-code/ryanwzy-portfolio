/**
 * Notion CMS Sync & Local Asset Inventory Builder
 *
 * Source of Truth in Notion:
 *   Page:     https://app.notion.com/p/43d410167c658106912ef3159b4bcd1a
 *   Database: https://app.notion.com/p/445410167c6581d19798ddd82ee1af08
 *   DataSource: collection://44541016-7c65-8104-9fb9-000ba8d111f6
 *
 * Usage:
 *   1. With Notion API token:
 *        NOTION_TOKEN=secret_xxx npm run sync:notion
 *      Pulls all live rows from the Notion CMS database and updates src/content/notion-cms.json.
 *   2. Via Grok Build / Notion MCP (no token needed):
 *      Ask the assistant "同步 Notion 到网站" — it queries the data source and writes src/content/notion-cms.json.
 *   3. Local inventory verification:
 *        node scripts/sync-notion-cms.mjs --verify-local
 *      Checks that every enabled path in src/content/notion-cms.json exists under public/.
 */

import fs from 'node:fs';
import path from 'node:path';

export const NOTION_GUIDE_URL = 'https://app.notion.com/p/43d410167c658106912ef3159b4bcd1a';
export const NOTION_CMS_DB_ID = '44541016-7c65-81d1-9798-ddd82ee1af08';
export const NOTION_CMS_DATA_SOURCE_URL = 'collection://44541016-7c65-8104-9fb9-000ba8d111f6';
export const NOTION_CMS_DB_URL = 'https://app.notion.com/p/445410167c6581d19798ddd82ee1af08';

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, 'src/content/notion-cms.json');
const PUBLIC_DIR = path.join(ROOT, 'public');

function plainText(richTextArr) {
  if (!Array.isArray(richTextArr)) return '';
  return richTextArr.map((t) => t.plain_text ?? '').join('').trim();
}

function mapNotionRestRow(page) {
  const p = page.properties ?? {};
  return {
    id: page.id,
    title: plainText(p['素材名称']?.title),
    caseId: p['所属案例']?.select?.name ?? '',
    role: p['展示角色']?.select?.name ?? '',
    section: plainText(p['所属板块']?.rich_text),
    sectionTitleEn: plainText(p['板块标题 (EN)']?.rich_text),
    sectionTitleZh: plainText(p['板块标题 (ZH)']?.rich_text),
    src: plainText(p['本地路径']?.rich_text),
    type: p['素材类型']?.select?.name === 'video' ? 'video' : 'image',
    order: typeof p['排序']?.number === 'number' ? p['排序'].number : 0,
    enabled: Boolean(p['启用']?.checkbox),
    note: plainText(p['备注']?.rich_text),
  };
}

async function pullFromNotionApi(token) {
  const rows = [];
  let cursor = undefined;
  let hasMore = true;

  while (hasMore) {
    const res = await fetch(`https://api.notion.com/v1/databases/${NOTION_CMS_DB_ID}/query`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        page_size: 100,
        start_cursor: cursor,
        sorts: [
          { property: '所属案例', direction: 'ascending' },
          { property: '排序', direction: 'ascending' },
        ],
      }),
    });
    if (!res.ok) {
      throw new Error(`Notion API error ${res.status}: ${await res.text()}`);
    }
    const json = await res.json();
    for (const page of json.results ?? []) {
      rows.push(mapNotionRestRow(page));
    }
    hasMore = Boolean(json.has_more);
    cursor = json.next_cursor ?? undefined;
  }

  const payload = {
    source: {
      guideUrl: NOTION_GUIDE_URL,
      databaseUrl: NOTION_CMS_DB_URL,
      dataSourceUrl: NOTION_CMS_DATA_SOURCE_URL,
      syncedAt: new Date().toISOString(),
    },
    items: rows,
  };
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`✅ Synced ${rows.length} rows from Notion CMS -> src/content/notion-cms.json`);
}

function verifyLocalFiles() {
  if (!fs.existsSync(OUT_PATH)) {
    console.error('❌ src/content/notion-cms.json not found.');
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(OUT_PATH, 'utf8'));
  let missing = 0;
  for (const item of data.items ?? []) {
    if (!item.enabled) continue;
    const abs = path.join(PUBLIC_DIR, item.src.replace(/^\//, ''));
    if (!fs.existsSync(abs)) {
      console.error(`❌ Missing local asset: ${item.src} (${item.caseId} / ${item.title})`);
      missing++;
    }
  }
  if (missing > 0) {
    process.exit(1);
  }
  const enabledCount = (data.items ?? []).filter((i) => i.enabled).length;
  console.log(`✅ Verified ${enabledCount}/${data.items.length} enabled Notion CMS assets exist in public/.`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--verify-local')) {
    verifyLocalFiles();
    return;
  }

  const token = process.env.NOTION_TOKEN;
  if (!token) {
    console.log('ℹ️  NOTION_TOKEN not set. Verifying local snapshot src/content/notion-cms.json instead.');
    console.log('   To pull live via API: NOTION_TOKEN=secret_xxx npm run sync:notion');
    console.log('   Or ask Grok Build: "同步 Notion 到网站" (uses connected Notion MCP).');
    verifyLocalFiles();
    return;
  }

  await pullFromNotionApi(token);
  verifyLocalFiles();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
