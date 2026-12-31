import { useState } from 'react';
import {
  Check,
  Info,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { DOCUMENT_CHECKLISTS } from '../data/business';
import { buildChecklistWhatsAppUrl } from '../utils/suvidha';

export function DocumentChecklist() {
  const [selectedId, setSelectedId] = useState<string>(DOCUMENT_CHECKLISTS[0].id);
  const [checkedByService, setCheckedByService] = useState<Record<string, string[]>>({});

  const activeGroup =
    DOCUMENT_CHECKLISTS.find((group) => group.id === selectedId) ??
    DOCUMENT_CHECKLISTS[0];

  const checkedIds = checkedByService[activeGroup.id] ?? [];
  const checkedLabels = activeGroup.documents
    .filter((doc) => checkedIds.includes(doc.id))
    .map((doc) => doc.label);
  const progressPercent = Math.round(
    (checkedIds.length / activeGroup.documents.length) * 100
  );

  const toggleDoc = (docId: string) => {
    setCheckedByService((prev) => {
      const current = prev[activeGroup.id] ?? [];
      const next = current.includes(docId)
        ? current.filter((id) => id !== docId)
        : [...current, docId];
      return { ...prev, [activeGroup.id]: next };
    });
  };

  const resetChecklist = () => {
    setCheckedByService((prev) => ({ ...prev, [activeGroup.id]: [] }));
  };

  const whatsappUrl = buildChecklistWhatsAppUrl(
    activeGroup.serviceName,
    checkedLabels,
    activeGroup.documents.length
  );

  return (
    <section
      id="checklist"
      className="border-y border-pink-100/80 bg-[#FDF2F8]/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#DB2777]">
            Smart Document Checklist
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
            Know What to Carry Before You Leave Home
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Select a service below to view the exact documents needed, tick off
            what you already have, and share them straight on WhatsApp.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-5">
            <label
              htmlFor="checklist-service-select"
              className="block text-sm font-semibold text-slate-900"
            >
              Select service
            </label>
            <select
              id="checklist-service-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="mt-2 min-h-[48px] w-full rounded-xl border border-pink-200 bg-white px-4 text-sm font-medium text-slate-900 shadow-sm transition-colors focus:border-[#DB2777] focus:outline-none focus:ring-2 focus:ring-pink-200"
            >
              {DOCUMENT_CHECKLISTS.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.serviceName}
                </option>
              ))}
            </select>

            <div className="mt-4 flex flex-wrap gap-2">
              {DOCUMENT_CHECKLISTS.map((group) => {
                const isSelected = group.id === selectedId;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSelectedId(group.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
                      isSelected
                        ? 'border-[#DB2777] bg-[#DB2777] text-white shadow-sm shadow-pink-200'
                        : 'border-pink-200/80 bg-white text-slate-700 hover:border-[#DB2777] hover:text-[#BE185D]'
                    }`}
                  >
                    {group.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm shadow-pink-100/40">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[#DB2777]">
                  <Info className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-slate-900">
                    Helpful Tip for {activeGroup.shortLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {activeGroup.tip}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-pink-card rounded-2xl p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-col gap-3 border-b border-pink-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-slate-900">
                  {activeGroup.serviceName}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Estimated time: {activeGroup.estimatedTime}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span
                  data-testid="checklist-progress"
                  className="text-sm font-semibold text-[#BE185D] tabular-nums"
                >
                  {checkedIds.length} / {activeGroup.documents.length} ready
                </span>
                {checkedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={resetChecklist}
                    aria-label="Reset checklist ticks"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-pink-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-pink-50 hover:text-[#BE185D]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-pink-100">
              <div
                className="h-full rounded-full bg-[#DB2777] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <ul className="mt-5 space-y-2.5">
              {activeGroup.documents.map((doc) => {
                const isChecked = checkedIds.includes(doc.id);
                return (
                  <li key={doc.id}>
                    <label
                      className={`flex min-h-[48px] cursor-pointer items-start gap-3.5 rounded-xl border px-4 py-3 transition-all duration-150 ${
                        isChecked
                          ? 'border-pink-200 bg-[#FDF2F8]'
                          : 'border-slate-100 bg-white hover:border-pink-200'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleDoc(doc.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          isChecked
                            ? 'border-[#DB2777] bg-[#DB2777] text-white'
                            : 'border-pink-300 bg-[#FCE7F3]/60 text-[#DB2777]'
                        }`}
                      >
                        <Check
                          className={`h-3.5 w-3.5 stroke-[2.75] transition-opacity ${
                            isChecked ? 'opacity-100' : 'opacity-65'
                          }`}
                        />
                      </span>
                      <span
                        className={`text-sm font-medium leading-relaxed sm:text-[15px] ${
                          isChecked ? 'text-slate-900' : 'text-slate-700'
                        }`}
                      >
                        {doc.label}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-col gap-3 border-t border-pink-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-slate-500 sm:max-w-xs">
                Not sure if your document is valid? Send a photo on WhatsApp for
                a quick free check.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#DB2777] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-pink-200 transition-all duration-150 hover:bg-[#BE185D] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Checklist Docs on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
