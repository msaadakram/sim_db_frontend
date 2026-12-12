'use client';

import { useCallback, useState } from 'react';
import {
  Search,
  Loader2,
  Phone,
  IdCard,
  Building2,
  MapPin,
  Landmark,
  UserRound,
  MessageCircle,
  Share2,
  AlertCircle,
} from 'lucide-react';
import { AppFallbackBlock } from './AppPromoBlock';

type SearchTab = 'mobile' | 'cnic';

interface SearchRecord {
  name?: string;
  cnic?: string;
  number?: string;
  company?: string;
  address?: string;
  city?: string;
  province?: string;
  [key: string]: unknown;
}

interface SearchApiBody {
  success?: boolean;
  source?: string;
  searchType?: string;
  query?: string;
  data?: SearchRecord[];
  numberData?: SearchRecord[];
  error?: string;
}

interface SearchProxyResponse {
  success: boolean;
  error?: string;
  result?: SearchApiBody;
}

function digitsOnly(value: string): string {
  return value.replace(/[^0-9]/g, '');
}

/** Normalize Pakistani mobile input to 0XXXXXXXXXX when recognisable. */
function normalizeMobile(value: string): string {
  let digits = digitsOnly(value);
  if (digits.startsWith('0092')) digits = digits.slice(2);
  if (digits.startsWith('92') && digits.length === 12 && digits[2] === '3') {
    digits = `0${digits.slice(2)}`;
  } else if (digits.startsWith('3') && digits.length === 10) {
    digits = `0${digits}`;
  }
  return digits;
}

function isValidForTab(tab: SearchTab, value: string): boolean {
  const digits = tab === 'cnic' ? digitsOnly(value) : normalizeMobile(value);
  return tab === 'cnic' ? digits.length === 13 : digits.length >= 10 && digits.length <= 11;
}

function toText(value: unknown): string {
  return String(value ?? '').trim();
}

function RecordActions({ record }: { record: SearchRecord }) {
  const locationQuery = [record.address, record.city, record.province]
    .map((v) => toText(v))
    .filter(Boolean)
    .join(', ');
  let phoneDigits = digitsOnly(toText(record.number));
  if (phoneDigits.startsWith('0092')) phoneDigits = phoneDigits.slice(2);
  if (phoneDigits.startsWith('03') && phoneDigits.length === 11) phoneDigits = `92${phoneDigits.slice(1)}`;
  else if (phoneDigits.startsWith('3') && phoneDigits.length === 10) phoneDigits = `92${phoneDigits}`;
  else if (!(phoneDigits.startsWith('92') && phoneDigits.length >= 12)) phoneDigits = '';

  if (!locationQuery && !phoneDigits) return null;

  const links = [
    locationQuery
      ? {
          label: 'Open on Map',
          href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationQuery)}`,
          Icon: MapPin,
          classes: 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100',
        }
      : null,
    phoneDigits
      ? {
          label: 'WhatsApp Number',
          href: `https://wa.me/${phoneDigits}`,
          Icon: MessageCircle,
          classes: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100',
        }
      : null,
    phoneDigits
      ? {
          label: 'Facebook by Number',
          href: `https://www.facebook.com/search/top/?q=${encodeURIComponent(phoneDigits)}`,
          Icon: Share2,
          classes: 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100',
        }
      : null,
  ].filter((link): link is NonNullable<typeof link> => Boolean(link));

  return (
    <div className="flex flex-wrap gap-2">
      {links.map(({ label, href, Icon, classes }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${classes}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
}

const FIELD_DEFS: Array<{ key: keyof SearchRecord; label: string; Icon: typeof Phone }> = [
  { key: 'name', label: 'Name', Icon: UserRound },
  { key: 'cnic', label: 'CNIC', Icon: IdCard },
  { key: 'number', label: 'Number', Icon: Phone },
  { key: 'company', label: 'Company / Network', Icon: Building2 },
  { key: 'address', label: 'Address', Icon: MapPin },
  { key: 'city', label: 'City', Icon: Landmark },
  { key: 'province', label: 'Province', Icon: Landmark },
];

function RecordCard({ record, index }: { record: SearchRecord; index: number }) {
  const fields = FIELD_DEFS.filter((field) => toText(record[field.key]));
  const title = toText(record.name) || toText(record.number) || `Record ${index + 1}`;

  return (
    <article className="rounded-2xl border border-border/60 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug text-primary">{title}</h3>
        <span className="shrink-0 rounded-lg border border-border/60 bg-muted/20 px-2 py-0.5 text-xs font-medium text-muted-foreground">
          Record {index + 1}
        </span>
      </div>
      {fields.length ? (
        <dl className="grid gap-2.5 sm:grid-cols-2">
          {fields.map(({ key, label, Icon }) => (
            <div key={key} className="rounded-xl border border-border/50 bg-muted/10 p-3">
              <dt className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {label}
              </dt>
              <dd className="break-words text-sm leading-relaxed text-foreground">{toText(record[key])}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <div className="mt-3">
        <RecordActions record={record} />
      </div>
    </article>
  );
}

function RecordSection({ heading, records }: { heading: string; records: SearchRecord[] }) {
  if (!records.length) return null;
  return (
    <section aria-label={heading} className="mt-6">
      <h3 className="mb-3 px-1 text-lg font-semibold text-primary">
        {heading} <span className="text-sm font-normal text-muted-foreground">({records.length} record{records.length > 1 ? 's' : ''})</span>
      </h3>
      <div className="space-y-4">
        {records.map((record, i) => (
          <RecordCard key={`${toText(record.cnic) || toText(record.number) || i}-${i}`} record={record} index={i} />
        ))}
      </div>
    </section>
  );
}

export interface SiteSearchProps {
  initialQuery?: string;
  initialType?: SearchTab;
  /** Compact = homepage embedding; full = /search page */
  variant?: 'full' | 'compact';
}

export function SiteSearch({ initialQuery = '', initialType = 'mobile', variant = 'full' }: SiteSearchProps) {
  const [tab, setTab] = useState<SearchTab>(initialType);
  const [query, setQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [noData, setNoData] = useState(false);
  const [result, setResult] = useState<SearchApiBody | null>(null);

  const runSearch = useCallback(
    async (rawValue: string, activeTab: SearchTab) => {
      const cleaned = activeTab === 'cnic' ? digitsOnly(rawValue) : normalizeMobile(rawValue);

      if (!isValidForTab(activeTab, rawValue)) {
        setError(
          activeTab === 'cnic'
            ? 'Enter a valid 13-digit CNIC (e.g. 35202-1234567-1).'
            : 'Enter a valid Pakistani mobile number (e.g. 03001234567).'
        );
        setResult(null);
        setNoData(false);
        return;
      }

      setLoading(true);
      setError('');
      setResult(null);
      setNoData(false);

      try {
        const params = new URLSearchParams({ q: cleaned, type: activeTab });
        const res = await fetch(`/api/search?${params.toString()}`, { cache: 'no-store' });
        const data = (await res.json()) as SearchProxyResponse;

        if (res.status === 404 || (data.result && !data.result.success && data.result.error === 'No Records Found')) {
          setNoData(true);
          return;
        }
        if (!res.ok || !data.success || !data.result) {
          setError(data.error || 'Search failed. Please try again.');
          setNoData(true);
          return;
        }
        const body = data.result;
        const hasRecords =
          (Array.isArray(body.numberData) && body.numberData.length > 0) ||
          (Array.isArray(body.data) && body.data.length > 0);
        if (!hasRecords) {
          setNoData(true);
          return;
        }
        setResult(body);
      } catch {
        setError('Network issue while searching. Please try again.');
        setNoData(true);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runSearch(query, tab);
  };

  const switchTab = (next: SearchTab) => {
    setTab(next);
    setError('');
    setNoData(false);
    setResult(null);
  };

  const placeholder =
    tab === 'mobile' ? 'Enter mobile number (e.g. 03001234567)' : 'Enter CNIC (e.g. 35202-1234567-1)';
  const isCompact = variant === 'compact';

  return (
    <div className={isCompact ? 'w-full' : 'w-full'}>
      <form onSubmit={handleSubmit} className="overflow-hidden rounded-3xl border border-border/70 bg-white shadow-sm" aria-label="Number and CNIC search">
        <div className="flex border-b border-border/70" role="tablist" aria-label="Search type">
          {(
            [
              { value: 'mobile' as const, label: 'Mobile Number', Icon: Phone },
              { value: 'cnic' as const, label: 'CNIC Number', Icon: IdCard },
            ]
          ).map(({ value, label, Icon }) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={tab === value}
              onClick={() => switchTab(value)}
              className={`flex flex-1 items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-base ${
                tab === value ? 'bg-primary text-white' : 'text-foreground hover:bg-muted/50'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" /> {label}
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor={isCompact ? 'site-search-input-home' : 'site-search-input'} className="sr-only">
              {tab === 'mobile' ? 'Mobile number to search' : 'CNIC number to search'}
            </label>
            <input
              id={isCompact ? 'site-search-input-home' : 'site-search-input'}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (error) setError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  void runSearch(query, tab);
                }
              }}
              placeholder={placeholder}
              className="w-full flex-1 rounded-full border border-border px-5 py-3 text-base outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-7 py-3 font-semibold text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Search className="h-5 w-5" aria-hidden="true" />}
              {loading ? 'Searching…' : 'Search'}
            </button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {tab === 'mobile'
              ? 'Search a Pakistani mobile number to see records linked with it in the search database.'
              : 'Search a 13-digit CNIC to see numbers and records linked with it in the search database.'}{' '}
            If data is not available here, the app can help — see below.
          </p>
        </div>
      </form>

      {error ? (
        <p role="alert" className="mt-4 flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}

      {loading ? (
        <p className="mt-6 flex items-center justify-center gap-2 py-6 text-muted-foreground" role="status">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Searching the database…
        </p>
      ) : null}

      {!loading && result ? (
        <div role="status">
          <RecordSection heading="Number results" records={Array.isArray(result.numberData) ? result.numberData : []} />
          <RecordSection
            heading={
              Array.isArray(result.numberData) && result.numberData.length > 0 ? 'Linked CNIC results' : 'Results'
            }
            records={Array.isArray(result.data) ? result.data : []}
          />
        </div>
      ) : null}

      {!loading && noData ? (
        <div className="mt-6">
          <h3 className="mb-3 px-1 text-lg font-semibold text-foreground">
            No data available for this {tab === 'cnic' ? 'CNIC' : 'number'} here
          </h3>
          <AppFallbackBlock placement="fallback" />
        </div>
      ) : null}
    </div>
  );
}
