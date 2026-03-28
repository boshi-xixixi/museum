"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Settings, Key, Globe, Cpu, Save, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SettingsData {
  apiKey: string | null;
  baseUrl: string;
  modelName: string;
  saveOriginalByDefault: boolean;
  defaultExportFormat: string;
  museumName: string;
  isConfigured: boolean;
}

interface Provider {
  id: string;
  name: string;
  baseUrl: string;
  models: string[];
  icon: string;
}

const PROVIDERS: Provider[] = [
  {
    id: "volcengine",
    name: "火山方舟",
    baseUrl: "https://ark.cn-beijing.volces.com/api/v3",
    models: [
      "doubao-seed-2-0-lite-260215",
      "doubao-seed-2-5-260215",
      "doubao-pro-4-260215",
    ],
    icon: "🌋",
  },
  {
    id: "openai",
    name: "OpenAI",
    baseUrl: "https://api.openai.com/v1",
    models: [
      "gpt-4o-mini",
      "gpt-4o",
      "gpt-4-turbo",
    ],
    icon: "🤖",
  },
  {
    id: "siliconflow",
    name: "硅基流动",
    baseUrl: "https://api.siliconflow.cn/v1",
    models: [
      "Qwen/Qwen2.5-7B-Instruct",
      "deepseek-ai/DeepSeek-V2.5",
      "THUDM/glm-4-9b-chat",
    ],
    icon: "💧",
  },
  {
    id: "custom",
    name: "自定义",
    baseUrl: "",
    models: [],
    icon: "⚙️",
  },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showProviderDropdown, setShowProviderDropdown] = useState(false);
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [formData, setFormData] = useState({
    apiKey: "",
    baseUrl: "https://ark.cn-beijing.volces.com/api/v3",
    modelName: "doubao-seed-2-0-lite-260215",
    saveOriginalByDefault: false,
    defaultExportFormat: "png",
    museumName: "第七封信",
  });
  const [selectedProvider, setSelectedProvider] = useState("volcengine");

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch("/api/settings");
      const data = await response.json();
      if (data.success) {
        setSettings(data.data);
        setFormData({
          apiKey: "",
          baseUrl: data.data.baseUrl,
          modelName: data.data.modelName,
          saveOriginalByDefault: data.data.saveOriginalByDefault,
          defaultExportFormat: data.data.defaultExportFormat,
          museumName: data.data.museumName,
        });

        const matchedProvider = PROVIDERS.find(
          (p) => p.baseUrl === data.data.baseUrl || data.data.baseUrl.includes(p.id)
        );
        if (matchedProvider) {
          setSelectedProvider(matchedProvider.id);
        } else {
          setSelectedProvider("custom");
        }
      }
    } catch (error) {
      console.error("Fetch settings error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleProviderChange = (providerId: string) => {
    const provider = PROVIDERS.find((p) => p.id === providerId);
    if (provider) {
      setSelectedProvider(providerId);
      setFormData((prev) => ({
        ...prev,
        baseUrl: provider.baseUrl,
        modelName: provider.models[0] || "",
      }));
    }
    setShowProviderDropdown(false);
  };

  const handleModelChange = (modelName: string) => {
    setFormData((prev) => ({
      ...prev,
      modelName: modelName,
    }));
    setShowModelDropdown(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updateData: Record<string, unknown> = {
        baseUrl: formData.baseUrl,
        modelName: formData.modelName,
        saveOriginalByDefault: formData.saveOriginalByDefault,
        defaultExportFormat: formData.defaultExportFormat,
        museumName: formData.museumName,
      };

      if (formData.apiKey) {
        updateData.apiKey = formData.apiKey;
      }

      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      });

      const data = await response.json();
      if (data.success) {
        setSaved(true);
        setSettings(data.data);
        setFormData((prev) => ({ ...prev, apiKey: "" }));
        setTimeout(() => setSaved(false), 2000);
      }
    } catch (error) {
      console.error("Save settings error:", error);
    } finally {
      setSaving(false);
    }
  };

  const currentProvider = PROVIDERS.find((p) => p.id === selectedProvider);

  if (loading) {
    return (
      <main className="min-h-screen">
        <NavigationBar />
        <div className="pt-32 flex items-center justify-center">
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[var(--color-text-muted)]"
          >
            加载中...
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <NavigationBar />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1
              className="text-3xl text-[var(--color-text-primary)] mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              配置
            </h1>
            <p className="text-[var(--color-text-muted)]">
              自定义您的博物馆设置
            </p>
          </motion.div>

          <div className="space-y-8">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-accent)]/10 flex items-center justify-center">
                  <Key className="w-5 h-5 text-[var(--color-accent)]" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="text-lg text-[var(--color-text-primary)]">
                    AI 模型配置
                  </h2>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    选择 AI 服务商并配置 API
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
                    AI 服务商
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => {
                        setShowProviderDropdown(!showProviderDropdown);
                        setShowModelDropdown(false);
                      }}
                      className="w-full px-4 py-3 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)] transition-colors flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <span>{currentProvider?.icon}</span>
                        <span>{currentProvider?.name}</span>
                      </span>
                      <motion.div
                        animate={{ rotate: showProviderDropdown ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </button>

                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{
                        opacity: showProviderDropdown ? 1 : 0,
                        y: showProviderDropdown ? 0 : -10,
                      }}
                      className="absolute top-full left-0 right-0 mt-2 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-lg overflow-hidden z-10"
                      style={{ display: showProviderDropdown ? "block" : "none" }}
                    >
                      {PROVIDERS.map((provider) => (
                        <button
                          key={provider.id}
                          onClick={() => handleProviderChange(provider.id)}
                          className={cn(
                            "w-full px-4 py-3 text-left flex items-center gap-2 transition-colors",
                            selectedProvider === provider.id
                              ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                              : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]"
                          )}
                        >
                          <span>{provider.icon}</span>
                          <span>{provider.name}</span>
                          {selectedProvider === provider.id && (
                            <Check className="w-4 h-4 ml-auto" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
                    API Key
                  </label>
                  <input
                    type="password"
                    value={formData.apiKey}
                    onChange={(e) =>
                      setFormData({ ...formData, apiKey: e.target.value })
                    }
                    placeholder={
                      settings?.isConfigured ? "已设置（留空保持不变）" : "请输入 API Key"
                    }
                    className="w-full px-4 py-3 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
                    Base URL
                  </label>
                  <input
                    type="text"
                    value={formData.baseUrl}
                    onChange={(e) => {
                      setFormData({ ...formData, baseUrl: e.target.value });
                      setSelectedProvider("custom");
                    }}
                    placeholder="https://api.openai.com/v1"
                    className="w-full px-4 py-3 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                    {currentProvider?.name} 默认地址，可自定义修改
                  </p>
                </div>

                <div>
                  <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
                    模型名称
                  </label>
                  {currentProvider && currentProvider.models.length > 0 ? (
                    <div className="relative">
                      <button
                        onClick={() => {
                          setShowModelDropdown(!showModelDropdown);
                          setShowProviderDropdown(false);
                        }}
                        className="w-full px-4 py-3 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)] transition-colors flex items-center justify-between"
                      >
                        <span className="font-mono text-sm">{formData.modelName}</span>
                        <motion.div
                          animate={{ rotate: showModelDropdown ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.div>
                      </button>

                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{
                          opacity: showModelDropdown ? 1 : 0,
                          y: showModelDropdown ? 0 : -10,
                        }}
                        className="absolute top-full left-0 right-0 mt-2 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-lg overflow-hidden z-10 max-h-48 overflow-y-auto"
                        style={{ display: showModelDropdown ? "block" : "none" }}
                      >
                        {currentProvider.models.map((model) => (
                          <button
                            key={model}
                            onClick={() => handleModelChange(model)}
                            className={cn(
                              "w-full px-4 py-2.5 text-left font-mono text-sm transition-colors",
                              formData.modelName === model
                                ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                                : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]"
                            )}
                          >
                            {model}
                          </button>
                        ))}
                      </motion.div>
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={formData.modelName}
                      onChange={(e) =>
                        setFormData({ ...formData, modelName: e.target.value })
                      }
                      placeholder="输入模型名称"
                      className="w-full px-4 py-3 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors font-mono text-sm"
                    />
                  )}
                </div>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-accent)]/10 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-[var(--color-accent)]" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="text-lg text-[var(--color-text-primary)]">
                    保存策略
                  </h2>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    控制馆藏的保存方式
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[var(--color-bg-secondary)] rounded-lg">
                  <div>
                    <p className="text-[var(--color-text-primary)]">
                      默认保存原文
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      关闭时仅保存馆藏摘要（推荐）
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setFormData({
                        ...formData,
                        saveOriginalByDefault: !formData.saveOriginalByDefault,
                      })
                    }
                    className={cn(
                      "relative w-12 h-6 rounded-full transition-colors duration-300",
                      formData.saveOriginalByDefault
                        ? "bg-[var(--color-accent)]"
                        : "bg-[var(--color-text-muted)]"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300",
                        formData.saveOriginalByDefault
                          ? "translate-x-7"
                          : "translate-x-1"
                      )}
                    />
                  </button>
                </div>

                <div>
                  <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
                    默认导出格式
                  </label>
                  <select
                    value={formData.defaultExportFormat}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        defaultExportFormat: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                  >
                    <option value="png">PNG 图片</option>
                    <option value="json">JSON 数据</option>
                  </select>
                </div>
              </div>
            </motion.section>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex justify-end"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                disabled={saving}
                className={cn(
                  "flex items-center gap-2 px-8 py-3 rounded-full font-medium transition-all duration-300",
                  saved
                    ? "bg-[var(--color-success)] text-white"
                    : "bg-[var(--color-accent)] text-[var(--color-bg-primary)] hover:bg-[var(--color-accent-hover)]",
                  saving && "opacity-50"
                )}
              >
                {saved ? (
                  <>
                    <Check className="w-4 h-4" />
                    已保存
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    {saving ? "保存中..." : "保存配置"}
                  </>
                )}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
