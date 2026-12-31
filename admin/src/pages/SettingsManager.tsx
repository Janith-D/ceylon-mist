import { useEffect, useState } from "react";
import { Save, CheckCircle2, KeyRound } from "lucide-react";
import { apiRequest } from "../lib/api";

interface SiteSettings {
  brandName: string;
  brandSubtitle: string;
  region: string;
  whatsappNumber: string;
  displayPhone: string;
  email: string;
  address: string;
  hours: string;
  footerText: string;
  defaultCurrency: string;
  instagramUrl: string;
  facebookUrl: string;
  maintenanceMode: boolean;
}

export default function SettingsManager() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saved, setSaved] = useState(false);
  const [settingsError, setSettingsError] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMsg, setPwMsg] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<SiteSettings>("/settings").then(setSettings).catch(console.error);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSettingsError(null);

    if (!/^[0-9]{7,15}$/.test(settings.whatsappNumber.trim())) {
      setSettingsError("WhatsApp number must contain 7–15 digits only (no + or spaces).");
      return;
    }
    if (!/^\+?[0-9\s\-()]{7,18}$/.test(settings.displayPhone.trim())) {
      setSettingsError("Display phone must be a valid phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email.trim())) {
      setSettingsError("Please enter a valid contact email address.");
      return;
    }

    await apiRequest("/settings", {
      method: "PUT",
      body: JSON.stringify(settings),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg(null);
    try {
      const res = await apiRequest<{ message: string }>("/auth/change-password", {
        method: "PUT",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setPwMsg(res.message);
      setCurrentPassword("");
      setNewPassword("");
    } catch (err: unknown) {
      setPwMsg(err instanceof Error ? err.message : "Failed to update password");
    }
  };

  if (!settings) {
    return <p className="text-sm text-[#5C6B62]">Loading site settings...</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#0F2419]">Site Settings</h1>
        <p className="text-sm text-[#5C6B62]">
          Configure global branding, WhatsApp booking number, contact info, and admin security.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl bg-white p-6 sm:p-8 border border-[#E5E0D6] space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
              Brand Name
            </label>
            <input
              value={settings.brandName}
              onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
              Brand Subtitle
            </label>
            <input
              value={settings.brandSubtitle}
              onChange={(e) => setSettings({ ...settings, brandSubtitle: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
              WhatsApp Number (digits only)
            </label>
            <input
              value={settings.whatsappNumber}
              onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
              Display Phone
            </label>
            <input
              value={settings.displayPhone}
              onChange={(e) => setSettings({ ...settings, displayPhone: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
              Contact Email
            </label>
            <input
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
              Operating Hours
            </label>
            <input
              value={settings.hours}
              onChange={(e) => setSettings({ ...settings, hours: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
            Office Address
          </label>
          <input
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
            Footer Description
          </label>
          <textarea
            rows={2}
            value={settings.footerText}
            onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
            className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
          />
        </div>

        <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0F2419]">
          <input
            type="checkbox"
            checked={settings.maintenanceMode}
            onChange={(e) =>
              setSettings({ ...settings, maintenanceMode: e.target.checked })
            }
          />
          Enable Maintenance Mode
        </label>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-6 py-2.5 text-sm font-semibold text-[#C2EA56] hover:bg-[#183526]"
          >
            <Save className="h-4 w-4" /> Save Settings
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Settings saved!
            </span>
          )}
          {settingsError && (
            <span className="text-xs font-semibold text-red-600">{settingsError}</span>
          )}
        </div>
      </form>

      {/* Security: Change Password */}
      <form
        onSubmit={handlePasswordChange}
        className="rounded-2xl bg-white p-6 sm:p-8 border border-[#E5E0D6] space-y-4 max-w-xl"
      >
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-[#C2EA56]" />
          <h2 className="text-lg font-bold text-[#0F2419]">Change Admin Password</h2>
        </div>
        <input
          type="password"
          required
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
        />
        <input
          type="password"
          required
          minLength={8}
          placeholder="New Password (min 8 chars)"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
        />
        {pwMsg && <p className="text-xs font-medium text-[#0F2419]">{pwMsg}</p>}
        <button
          type="submit"
          className="rounded-full bg-[#C2EA56] px-5 py-2 text-xs font-semibold text-[#0F2419] hover:bg-[#C2EA56]"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}
