'use client';

import React, { useState } from 'react';
import { SiteContent, CMSGalleryCategory, CMSGalleryItem } from '@/lib/types';
import { DEFAULT_GALLERY_ITEMS, GALLERY_CATEGORIES } from '@/lib/gallery-defaults';
import {
  Camera,
  Plus,
  Trash2,
  Edit3,
  Upload,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Save,
  X,
  Loader2,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';

interface GalleryManagerProps {
  cmsContent: SiteContent;
  saveCmsChanges: (updated: SiteContent) => Promise<void> | void;
  variant?: 'light' | 'dark';
}

const EMPTY_FORM: Omit<CMSGalleryItem, 'id'> = {
  category: 'projects',
  titleEn: '',
  titleMr: '',
  captionEn: '',
  captionMr: '',
  locationEn: '',
  locationMr: '',
  dateLabel: '',
  image: '',
  fitMode: 'cover',
  visible: true,
};

export const GalleryManager: React.FC<GalleryManagerProps> = ({
  cmsContent,
  saveCmsChanges,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';

  const items: CMSGalleryItem[] =
    cmsContent.gallery && cmsContent.gallery.length > 0
      ? cmsContent.gallery
      : DEFAULT_GALLERY_ITEMS;

  const [filterCat, setFilterCat] = useState<'all' | CMSGalleryCategory>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<Omit<CMSGalleryItem, 'id'>>(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const cardBg = isDark
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';
  const subText = isDark ? 'text-slate-400' : 'text-slate-500';
  const inputCls = isDark
    ? 'w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-emerald-500'
    : 'w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white';

  const persistGallery = async (nextItems: CMSGalleryItem[]) => {
    setSaving(true);
    try {
      await saveCmsChanges({ ...cmsContent, gallery: nextItems });
    } finally {
      setSaving(false);
    }
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrorMsg('');
    setFormOpen(true);
  };

  const openEdit = (item: CMSGalleryItem) => {
    setEditingId(item.id);
    setForm({
      category: item.category,
      titleEn: item.titleEn,
      titleMr: item.titleMr || '',
      captionEn: item.captionEn || '',
      captionMr: item.captionMr || '',
      locationEn: item.locationEn || '',
      locationMr: item.locationMr || '',
      dateLabel: item.dateLabel || '',
      image: item.image,
      fitMode: item.fitMode || 'cover',
      visible: item.visible !== false,
    });
    setErrorMsg('');
    setFormOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'gallery');
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Upload failed.');
      } else {
        setForm((prev) => ({ ...prev, image: data.url }));
      }
    } catch {
      setErrorMsg('Network error while uploading image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.titleEn.trim() || !form.image.trim()) {
      setErrorMsg('English Title and Photo Image are required.');
      return;
    }

    const cleanItem: CMSGalleryItem = {
      id: editingId || `gal-${Date.now()}`,
      category: form.category,
      titleEn: form.titleEn.trim(),
      titleMr: (form.titleMr || form.titleEn).trim(),
      captionEn: form.captionEn?.trim() || '',
      captionMr: form.captionMr?.trim() || '',
      locationEn: form.locationEn?.trim() || '',
      locationMr: form.locationMr?.trim() || '',
      dateLabel: form.dateLabel?.trim() || '',
      image: form.image.trim(),
      fitMode: form.fitMode || 'cover',
      visible: form.visible !== false,
    };

    const next = editingId
      ? items.map((it) => (it.id === editingId ? cleanItem : it))
      : [cleanItem, ...items];

    await persistGallery(next);
    setFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Remove this photo from the Gallery?')) return;
    await persistGallery(items.filter((it) => it.id !== id));
  };

  const handleToggleVisible = async (id: string) => {
    const next = items.map((it) =>
      it.id === id ? { ...it, visible: it.visible === false ? true : false } : it
    );
    await persistGallery(next);
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    await persistGallery(next);
  };

  const handleResetDefaults = async () => {
    if (!window.confirm('Reset Gallery to the 13 default pre-seeded SwayamUrja photos?')) return;
    await persistGallery(DEFAULT_GALLERY_ITEMS);
  };

  const visibleItems =
    filterCat === 'all' ? items : items.filter((it) => it.category === filterCat);

  return (
    <div className={`rounded-2xl border p-5 sm:p-6 space-y-6 ${cardBg}`}>
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-emerald-500" />
            <h3 className="text-lg font-extrabold font-['Outfit']">
              Photo Gallery Manager ({items.length})
            </h3>
          </div>
          <p className={`text-xs mt-1 ${subText}`}>
            Upload, categorize, reorder, hide/show, or delete photos on the public{' '}
            <a
              href="/gallery"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 hover:underline inline-flex items-center gap-0.5 font-semibold"
            >
              /gallery <ExternalLink className="w-3 h-3" />
            </a>{' '}
            page.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetDefaults}
            disabled={saving}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              isDark
                ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Photo</span>
          </button>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {GALLERY_CATEGORIES.map((cat) => {
          const active = filterCat === cat.id;
          const count =
            cat.id === 'all'
              ? items.length
              : items.filter((it) => it.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCat(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                active
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : isDark
                  ? 'bg-slate-950 text-slate-300 border-slate-700 hover:border-emerald-500'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
              }`}
            >
              {cat.labelEn} ({count})
            </button>
          );
        })}
      </div>

      {/* Add / Edit Form Drawer */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className={`rounded-2xl border p-5 space-y-4 ${
            isDark
              ? 'bg-slate-950 border-emerald-500/40'
              : 'bg-emerald-50/40 border-emerald-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-extrabold font-['Outfit']">
              {editingId ? 'Edit Gallery Photo' : 'Add New Gallery Photo'}
            </h4>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className={`p-1 rounded-lg cursor-pointer ${subText} hover:text-rose-500`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {errorMsg && (
            <div className="px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {/* Image Upload & Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
            <div className="md:col-span-2 space-y-2">
              <label className="block text-xs font-bold">Photo Upload (JPG / PNG / WebP, max 5 MB) *</label>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer">
                  {uploading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="/uploads/gallery/photo.webp"
                  className={`${inputCls} flex-1 min-w-[200px]`}
                />
              </div>
            </div>

            {form.image && (
              <div className="rounded-xl overflow-hidden border border-slate-300/40 aspect-[16/10] bg-white">
                <img
                  src={form.image}
                  alt="Preview"
                  className={`w-full h-full ${
                    form.fitMode === 'contain' ? 'object-contain p-1' : 'object-cover'
                  }`}
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1">Category *</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as CMSGalleryCategory })
                }
                className={inputCls}
              >
                {GALLERY_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Display Fit Mode</label>
              <select
                value={form.fitMode || 'cover'}
                onChange={(e) =>
                  setForm({ ...form, fitMode: e.target.value as 'cover' | 'contain' })
                }
                className={inputCls}
              >
                <option value="cover">Cover (Site Photos / Team)</option>
                <option value="contain">Contain (Uncropped Certificates / Graphics)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Badge / Date Label</label>
              <input
                type="text"
                value={form.dateLabel || ''}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                placeholder="e.g. 2025 or 500 kWp"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Title (English) *</label>
              <input
                type="text"
                required
                value={form.titleEn}
                onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                placeholder="e.g. 500 kWp Industrial Solar Commissioning"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Title (मराठी)</label>
              <input
                type="text"
                value={form.titleMr}
                onChange={(e) => setForm({ ...form, titleMr: e.target.value })}
                placeholder="उदा. ५०० किलोवॅट औद्योगिक सोलर प्रकल्प"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Location (English)</label>
              <input
                type="text"
                value={form.locationEn || ''}
                onChange={(e) => setForm({ ...form, locationEn: e.target.value })}
                placeholder="e.g. Chakan MIDC, Pune"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Location (मराठी)</label>
              <input
                type="text"
                value={form.locationMr || ''}
                onChange={(e) => setForm({ ...form, locationMr: e.target.value })}
                placeholder="उदा. चाकण MIDC, पुणे"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Caption (English)</label>
              <input
                type="text"
                value={form.captionEn || ''}
                onChange={(e) => setForm({ ...form, captionEn: e.target.value })}
                placeholder="Short description..."
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Caption (मराठी)</label>
              <input
                type="text"
                value={form.captionMr || ''}
                onChange={(e) => setForm({ ...form, captionMr: e.target.value })}
                placeholder="संक्षिप्त माहिती..."
                className={inputCls}
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={form.visible !== false}
                onChange={(e) => setForm({ ...form, visible: e.target.checked })}
                className="w-4 h-4 accent-emerald-600"
              />
              <span>Visible on public /gallery page</span>
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  isDark ? 'border-slate-700 text-slate-300' : 'border-slate-200 text-slate-600'
                }`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || uploading}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Saving...' : editingId ? 'Update Photo' : 'Save Photo'}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Existing Photos List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visibleItems.map((item) => {
          const fullIndex = items.findIndex((it) => it.id === item.id);
          const isHidden = item.visible === false;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border overflow-hidden flex flex-col ${
                isHidden ? 'opacity-60' : ''
              } ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50/70 border-slate-200'}`}
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden ${
                  item.fitMode === 'contain' ? 'bg-white p-2' : 'bg-slate-900'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.titleEn}
                  className={`w-full h-full ${
                    item.fitMode === 'contain' ? 'object-contain' : 'object-cover'
                  }`}
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-950/80 text-white">
                  {item.category.toUpperCase()}
                </span>
                {isHidden && (
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950">
                    HIDDEN
                  </span>
                )}
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold line-clamp-1">{item.titleEn}</p>
                  {item.locationEn && (
                    <p className={`text-[11px] mt-0.5 ${subText}`}>{item.locationEn}</p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-500/15">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMove(fullIndex, -1)}
                      disabled={fullIndex <= 0 || saving}
                      title="Move up"
                      className="p-1.5 rounded-lg hover:bg-slate-500/15 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(fullIndex, 1)}
                      disabled={fullIndex >= items.length - 1 || saving}
                      title="Move down"
                      className="p-1.5 rounded-lg hover:bg-slate-500/15 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggleVisible(item.id)}
                      title={isHidden ? 'Show on /gallery' : 'Hide from /gallery'}
                      className="p-1.5 rounded-lg hover:bg-slate-500/15 cursor-pointer"
                    >
                      {isHidden ? (
                        <EyeOff className="w-3.5 h-3.5 text-amber-500" />
                      ) : (
                        <Eye className="w-3.5 h-3.5 text-emerald-500" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      title="Edit photo"
                      className="p-1.5 rounded-lg hover:bg-slate-500/15 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-sky-500" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      title="Delete photo"
                      className="p-1.5 rounded-lg hover:bg-rose-500/15 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
