import { useEffect, useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import { apiRequest } from "../lib/api";

interface MenuItem {
  label: string;
  href: string;
  order: number;
  isExternal: boolean;
}

interface MenuGroup {
  _id?: string;
  name: string;
  location: "header" | "footer";
  items: MenuItem[];
}

export default function MenusManager() {
  const [menus, setMenus] = useState<MenuGroup[]>([]);
  const [saving, setSaving] = useState<string | null>(null);

  const load = () => {
    apiRequest<MenuGroup[]>("/menus").then(setMenus).catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const updateItem = (
    location: "header" | "footer",
    index: number,
    patch: Partial<MenuItem>
  ) => {
    setMenus((prev) =>
      prev.map((m) =>
        m.location === location
          ? {
              ...m,
              items: m.items.map((it, i) => (i === index ? { ...it, ...patch } : it)),
            }
          : m
      )
    );
  };

  const addItem = (location: "header" | "footer") => {
    setMenus((prev) =>
      prev.map((m) =>
        m.location === location
          ? {
              ...m,
              items: [
                ...m.items,
                { label: "New Link", href: "/", order: m.items.length + 1, isExternal: false },
              ],
            }
          : m
      )
    );
  };

  const removeItem = (location: "header" | "footer", index: number) => {
    setMenus((prev) =>
      prev.map((m) =>
        m.location === location
          ? { ...m, items: m.items.filter((_, i) => i !== index) }
          : m
      )
    );
  };

  const saveMenu = async (menu: MenuGroup) => {
    setSaving(menu.location);
    await apiRequest(`/menus/${menu.location}`, {
      method: "PUT",
      body: JSON.stringify(menu),
    });
    setSaving(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F2419]">Navigation Menus</h1>
        <p className="text-sm text-[#5C6B62]">
          Configure header and footer navigation links across the website.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {menus.map((menu) => (
          <div
            key={menu.location}
            className="rounded-2xl bg-white p-6 border border-[#E5E0D6] space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C2EA56]">
                  {menu.location}
                </span>
                <h2 className="text-xl font-bold text-[#0F2419]">{menu.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => addItem(menu.location)}
                className="inline-flex items-center gap-1 rounded-full bg-[#F2EFE9] px-3.5 py-1.5 text-xs font-semibold text-[#0F2419]"
              >
                <Plus className="h-3.5 w-3.5" /> Add Link
              </button>
            </div>

            <div className="space-y-2.5">
              {menu.items.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 gap-2 items-center rounded-xl bg-[#FAF9F6] p-2.5 border border-[#E5E0D6]"
                >
                  <input
                    value={item.label}
                    onChange={(e) => updateItem(menu.location, idx, { label: e.target.value })}
                    placeholder="Label"
                    className="col-span-4 rounded-lg border border-[#DDD7CC] bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    value={item.href}
                    onChange={(e) => updateItem(menu.location, idx, { href: e.target.value })}
                    placeholder="/path"
                    className="col-span-5 rounded-lg border border-[#DDD7CC] bg-white px-2.5 py-1.5 text-xs font-mono"
                  />
                  <input
                    type="number"
                    value={item.order}
                    onChange={(e) =>
                      updateItem(menu.location, idx, { order: Number(e.target.value) })
                    }
                    className="col-span-2 rounded-lg border border-[#DDD7CC] bg-white px-2 py-1.5 text-xs text-center"
                  />
                  <button
                    type="button"
                    onClick={() => removeItem(menu.location, idx)}
                    className="col-span-1 flex justify-center text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => saveMenu(menu)}
              disabled={saving === menu.location}
              className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#183526]"
            >
              <Save className="h-3.5 w-3.5" />
              {saving === menu.location ? "Saving..." : `Save ${menu.location} Menu`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
