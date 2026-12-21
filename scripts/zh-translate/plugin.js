// Obsidian plugin: shows a Chinese translation under each paragraph / bullet /
// heading in Live Preview. Never edits the note; translations live in
// .translations/zh.json (also used by the website build).
const { Plugin, PluginSettingTab, Setting, Notice, requestUrl, debounce, MarkdownView } = require("obsidian");
const { StateField, StateEffect } = require("@codemirror/state");
const { Decoration, EditorView, WidgetType } = require("@codemirror/view");
const { splitBlocks, CACHE_PATH } = require("./core.js");

const DEFAULTS = { apiKey: "", model: "deepseek-chat", enabled: false };
const SKIP_FOLDERS = ["Word-Smith/", "templates/", "private/", "scripts/", ".translations/"];
const BATCH = 20;

const SYSTEM_PROMPT = `You translate English text from a student's college application notes into natural, fluent Simplified Chinese for the student's parents.
Input: JSON {"items": [string, ...]}. Output: JSON {"translations": [string, ...]} with exactly the same number of items, in the same order.
Rules: plain text only, no markdown symbols (*, _, #, [[ ]], links); keep names of schools, programs, people and acronyms in English when that is clearer; translate faithfully, do not summarize; if an item is already Chinese, return it unchanged.`;

const refresh = StateEffect.define();

class ZhWidget extends WidgetType {
  constructor(text, pending) { super(); this.text = text; this.pending = pending; }
  eq(o) { return o.text === this.text && o.pending === this.pending; }
  toDOM() {
    const el = document.createElement("div");
    el.className = "zh-translation" + (this.pending ? " is-pending" : "");
    el.textContent = this.pending ? "翻译中…" : this.text;
    return el;
  }
  ignoreEvent() { return false; }
}

module.exports = class ZhTranslatePlugin extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULTS, await this.loadData());
    this.cache = {};
    this.pending = new Set();
    await this.loadCache();

    const plugin = this;
    const build = (state) => {
      if (!plugin.settings.enabled) return Decoration.none;
      // Callouts/quotes render as one box in Live Preview, so their
      // translations are collected and shown under the whole box.
      const groups = new Map(); // line number -> [{text, pending}]
      const doc = state.doc;
      for (const b of splitBlocks(doc.toString())) {
        if (b.end + 1 > doc.lines) continue;
        const zh = plugin.cache[b.key];
        const pending = !zh && plugin.pending.has(b.key);
        if (!zh && !pending) continue;
        let end = b.end;
        if (b.kind === "quote")
          while (end + 2 <= doc.lines && /^\s*>/.test(doc.line(end + 2).text)) end++;
        if (!groups.has(end)) groups.set(end, []);
        groups.get(end).push({ text: zh || "", pending });
      }
      const ranges = [];
      for (const [end, items] of [...groups].sort((a, b) => a[0] - b[0])) {
        const pending = items.every((x) => x.pending);
        const text = items.filter((x) => !x.pending).map((x) => x.text).join("\n");
        const pos = doc.line(end + 1).to;
        ranges.push(Decoration.widget({ widget: new ZhWidget(text, pending), block: true, side: 1 }).range(pos));
      }
      return Decoration.set(ranges, true);
    };
    this.field = StateField.define({
      create: build,
      update(value, tr) {
        if (tr.docChanged || tr.effects.some((e) => e.is(refresh))) return build(tr.state);
        return value;
      },
      provide: (f) => EditorView.decorations.from(f),
    });
    this.registerEditorExtension(this.field);

    this.addCommand({
      id: "toggle",
      name: "Toggle Chinese translation",
      hotkeys: [{ modifiers: ["Mod", "Shift"], key: "y" }],
      callback: () => this.toggle(),
    });
    this.addCommand({
      id: "translate-vault",
      name: "Translate all notes (for the website)",
      callback: () => this.translateVault(),
    });
    this.addRibbonIcon("languages", "Toggle Chinese translation", () => this.toggle());

    this.registerEvent(this.app.workspace.on("file-open", () => this.settings.enabled && this.translateActive()));
    const onEdit = debounce(() => this.settings.enabled && this.translateActive(), 2500, true);
    this.registerEvent(this.app.workspace.on("editor-change", onEdit));
    this.saveCacheSoon = debounce(() => this.saveCache(), 1000, true);

    this.addSettingTab(new ZhSettingTab(this.app, this));
  }

  async loadCache() {
    try {
      if (await this.app.vault.adapter.exists(CACHE_PATH))
        this.cache = JSON.parse(await this.app.vault.adapter.read(CACHE_PATH));
    } catch (e) {
      new Notice("中文翻译：读取翻译缓存失败 " + e.message);
    }
  }

  async saveCache() {
    const dir = CACHE_PATH.split("/")[0];
    if (!(await this.app.vault.adapter.exists(dir))) await this.app.vault.adapter.mkdir(dir);
    const sorted = Object.fromEntries(Object.keys(this.cache).sort().map((k) => [k, this.cache[k]]));
    await this.app.vault.adapter.write(CACHE_PATH, JSON.stringify(sorted, null, 1) + "\n");
  }

  async toggle() {
    this.settings.enabled = !this.settings.enabled;
    await this.saveData(this.settings);
    this.refreshEditors();
    new Notice(this.settings.enabled ? "中文翻译：开" : "中文翻译：关");
    if (this.settings.enabled) this.translateActive();
  }

  refreshEditors() {
    this.app.workspace.getLeavesOfType("markdown").forEach((leaf) => {
      const cm = leaf.view.editor && leaf.view.editor.cm;
      if (cm) cm.dispatch({ effects: refresh.of(null) });
    });
  }

  async translateActive() {
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view) return;
    await this.translateText(view.editor.getValue());
  }

  // Translates every block of `text` that is not cached yet.
  async translateText(text) {
    const todo = [];
    const seen = new Set();
    for (const b of splitBlocks(text)) {
      if (this.cache[b.key] || this.pending.has(b.key) || seen.has(b.key)) continue;
      seen.add(b.key);
      todo.push(b);
    }
    if (!todo.length) return 0;
    if (!this.settings.apiKey) {
      new Notice("中文翻译：请先在设置里填写 DeepSeek API key");
      return 0;
    }
    todo.forEach((b) => this.pending.add(b.key));
    this.refreshEditors();
    let done = 0;
    try {
      for (let i = 0; i < todo.length; i += BATCH) {
        const batch = todo.slice(i, i + BATCH);
        const out = await this.callDeepSeek(batch.map((b) => b.src));
        batch.forEach((b, j) => { if (out[j]) this.cache[b.key] = out[j].trim(); });
        batch.forEach((b) => this.pending.delete(b.key));
        done += batch.length;
        this.refreshEditors();
        this.saveCacheSoon();
      }
    } catch (e) {
      console.error("zh-translate", e);
      new Notice("中文翻译失败：" + e.message);
    } finally {
      todo.forEach((b) => this.pending.delete(b.key));
      this.refreshEditors();
    }
    return done;
  }

  async callDeepSeek(items) {
    const res = await requestUrl({
      url: "https://api.deepseek.com/chat/completions",
      method: "POST",
      throw: false,
      headers: { Authorization: "Bearer " + this.settings.apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: this.settings.model || "deepseek-chat",
        temperature: 1.3,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: JSON.stringify({ items }) },
        ],
      }),
    });
    if (res.status !== 200) {
      const msg = (res.json && res.json.error && res.json.error.message) || res.text.slice(0, 200);
      throw new Error(`DeepSeek ${res.status}: ${msg}`);
    }
    const parsed = JSON.parse(res.json.choices[0].message.content);
    const list = parsed.translations;
    if (!Array.isArray(list) || list.length !== items.length)
      throw new Error("DeepSeek 返回的条数不对，请再试一次");
    return list.map((s) => String(s));
  }

  async translateVault() {
    if (!this.settings.apiKey) return new Notice("中文翻译：请先在设置里填写 DeepSeek API key");
    const files = this.app.vault.getMarkdownFiles().filter((f) => !SKIP_FOLDERS.some((p) => f.path.startsWith(p)));
    const notice = new Notice("中文翻译：开始翻译全部笔记…", 0);
    let total = 0;
    const used = new Set();
    for (let i = 0; i < files.length; i++) {
      notice.setMessage(`中文翻译：${i + 1}/${files.length} ${files[i].basename}`);
      const text = await this.app.vault.cachedRead(files[i]);
      splitBlocks(text).forEach((b) => used.add(b.key));
      total += await this.translateText(text);
    }
    // drop translations of text that no longer exists anywhere
    for (const k of Object.keys(this.cache)) if (!used.has(k)) delete this.cache[k];
    await this.saveCache();
    notice.setMessage(`中文翻译：完成，新翻译了 ${total} 段`);
    setTimeout(() => notice.hide(), 4000);
  }

  onunload() {
    this.refreshEditors();
  }
};

class ZhSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    new Setting(containerEl)
      .setName("DeepSeek API key")
      .setDesc("Stored only on this computer (.obsidian is not published).")
      .addText((t) => {
        t.inputEl.type = "password";
        t.setPlaceholder("sk-...").setValue(this.plugin.settings.apiKey).onChange(async (v) => {
          this.plugin.settings.apiKey = v.trim();
          await this.plugin.saveData(this.plugin.settings);
        });
      });
    new Setting(containerEl)
      .setName("Model")
      .setDesc("DeepSeek model name.")
      .addText((t) => t.setValue(this.plugin.settings.model).onChange(async (v) => {
        this.plugin.settings.model = v.trim() || "deepseek-chat";
        await this.plugin.saveData(this.plugin.settings);
      }));
    new Setting(containerEl)
      .setName("Translate all notes")
      .setDesc("Fill in translations for every note so the website shows Chinese everywhere. Then commit and push.")
      .addButton((b) => b.setButtonText("Translate").onClick(() => this.plugin.translateVault()));
  }
}
