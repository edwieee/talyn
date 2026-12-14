"use client";

import { useId, useMemo, useState } from "react";
import {
  filterJobs,
  matchesRoleFocus,
  POSTED_WINDOWS,
  relativeDate,
  ROLE_FOCUSES,
  type Job,
  type JobsData,
  type PostedWindow,
  type RoleFocus,
} from "@/lib/jobs";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Icon } from "./icon";
import { BlurScrollReveal } from "./blur-scroll-reveal";

function CompanyLogo({ job }: { job: Job }) {
  const [failed, setFailed] = useState(false);
  return <span className="company-logo" aria-hidden="true">
    {failed ? <span className="logo-initial">{job.company.charAt(0)}</span> :
      // Native img permits an immediate initial fallback without an image proxy.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(job.domain)}&sz=64`} alt="" width="18" height="18" loading="lazy" onError={() => setFailed(true)} />}
  </span>;
}

function CheckMark({ checked }: { checked: boolean }) {
  return (
    <span className="filter-option-check" data-checked={checked ? "true" : undefined} aria-hidden="true">
      {checked ? (
        <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
          <path d="M2.5 6.2L4.9 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </span>
  );
}

export function JobBoard({ data, now }: { data: JobsData; now: string }) {
  const searchId = useId();
  const remoteId = useId();
  const [query, setQuery] = useState("");
  const [remote, setRemote] = useState(false);
  const [companies, setCompanies] = useState<string[]>([]);
  const [focuses, setFocuses] = useState<RoleFocus[]>([]);
  const [posted, setPosted] = useState<PostedWindow>("all");

  const companyOptions = useMemo(() => {
    const counts = new Map<string, { id: string; name: string; count: number }>();
    for (const job of data.jobs) {
      const existing = counts.get(job.companyId);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(job.companyId, { id: job.companyId, name: job.company, count: 1 });
      }
    }
    return [...counts.values()].sort((a, b) => a.name.localeCompare(b.name));
  }, [data.jobs]);

  const focusOptions = useMemo(() => {
    return ROLE_FOCUSES.map(focus => ({
      ...focus,
      count: data.jobs.filter(job => matchesRoleFocus(job.title, focus.id)).length,
    }));
  }, [data.jobs]);

  const jobs = useMemo(
    () => filterJobs(data.jobs, query, remote, companies, { focuses, posted, now: new Date(now) }),
    [data.jobs, query, remote, companies, focuses, posted, now],
  );
  const companyCount = new Set(jobs.map(job => job.companyId)).size;
  const selectedCompanies = companies
    .map(id => companyOptions.find(option => option.id === id))
    .filter((option): option is { id: string; name: string; count: number } => Boolean(option));
  const selectedFocuses = focuses
    .map(id => ROLE_FOCUSES.find(focus => focus.id === id))
    .filter((focus): focus is { id: RoleFocus; label: string } => Boolean(focus));
  const filtering = Boolean(query || remote || companies.length || focuses.length || posted !== "all");
  const unavailable = !data.updatedAt && data.unavailableSources > 0;
  const layoutKey = `${query}|${remote}|${companies.join(",")}|${focuses.join(",")}|${posted}`;

  function reset() {
    setQuery("");
    setRemote(false);
    setCompanies([]);
    setFocuses([]);
    setPosted("all");
  }

  function toggleCompany(id: string) {
    setCompanies(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  }

  function toggleFocus(id: RoleFocus) {
    setFocuses(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  }

  return <section className="board" aria-label="AI engineering job listings">
    <div className="toolbar">
      <div className="filters">
        <div className="search-control">
          <label htmlFor={searchId} className="sr-only">Search roles, companies, locations</label>
          <span className="search-icon"><Icon name="search" /></span>
          <input id={searchId} type="search" placeholder="Search roles, companies, locations..." value={query} onChange={event => setQuery(event.target.value)} autoComplete="off" />
          {query && <button type="button" className="clear-search" aria-label="Clear search" onClick={() => setQuery("")}><Icon name="delete-sign" /></button>}
        </div>

        <label htmlFor={remoteId} className="remote-control" data-checked={remote ? "true" : undefined}>
          <Switch id={remoteId} checked={remote} onCheckedChange={setRemote} />
          <Icon name="globe" />
          <span>Remote Only</span>
        </label>

        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              className="filter-trigger"
              data-active={companies.length > 0 ? "true" : undefined}
              aria-label="Filter by company"
            >
              <span>Company{companies.length ? ` · ${companies.length}` : ""}</span>
              <Icon name="down" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="start">
            <div className="filter-menu-header">
              <span>Companies</span>
              {companies.length > 0 && (
                <button type="button" className="filter-clear" onClick={() => setCompanies([])}>
                  Clear
                </button>
              )}
            </div>
            <div className="filter-menu-list" role="group" aria-label="Company filters">
              {companyOptions.map(company => {
                const checked = companies.includes(company.id);
                return (
                  <button
                    key={company.id}
                    type="button"
                    className="filter-option"
                    aria-pressed={checked}
                    onClick={() => toggleCompany(company.id)}
                  >
                    <span className="filter-option-label">
                      <CheckMark checked={checked} />
                      <span>{company.name}</span>
                    </span>
                    <span className="filter-option-count">{company.count}</span>
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              className="filter-trigger"
              data-active={focuses.length > 0 ? "true" : undefined}
              aria-label="Filter by role focus"
            >
              <span>Focus{focuses.length ? ` · ${focuses.length}` : ""}</span>
              <Icon name="down" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="start">
            <div className="filter-menu-header">
              <span>Role focus</span>
              {focuses.length > 0 && (
                <button type="button" className="filter-clear" onClick={() => setFocuses([])}>
                  Clear
                </button>
              )}
            </div>
            <div className="filter-menu-list" role="group" aria-label="Role focus filters">
              {focusOptions.map(focus => {
                const checked = focuses.includes(focus.id);
                return (
                  <button
                    key={focus.id}
                    type="button"
                    className="filter-option"
                    aria-pressed={checked}
                    onClick={() => toggleFocus(focus.id)}
                  >
                    <span className="filter-option-label">
                      <CheckMark checked={checked} />
                      <span>{focus.label}</span>
                    </span>
                    <span className="filter-option-count">{focus.count}</span>
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

        <ToggleGroup
          type="single"
          value={posted}
          onValueChange={value => {
            if (value) setPosted(value as PostedWindow);
          }}
          aria-label="Filter by posting date"
          className="posted-switchbar"
        >
          {POSTED_WINDOWS.map(window => (
            <ToggleGroupItem key={window.id} value={window.id} aria-label={window.label} title={window.label}>
              {window.shortLabel}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <p className="result-count" role="status" aria-live="polite" aria-atomic="true">
        {unavailable ? "Listings temporarily unavailable" : `${jobs.length} ${jobs.length === 1 ? "position" : "positions"} at ${companyCount} ${companyCount === 1 ? "company" : "companies"}`}
      </p>
    </div>

    {(selectedCompanies.length > 0 || selectedFocuses.length > 0 || (filtering && (remote || posted !== "all"))) && (
      <div className="active-chips" aria-label="Active filters">
        {selectedCompanies.map(company => (
          <button
            key={company.id}
            type="button"
            className="company-chip"
            onClick={() => toggleCompany(company.id)}
            aria-label={`Remove ${company.name} filter`}
          >
            {company.name}
            <Icon name="delete-sign" />
          </button>
        ))}
        {selectedFocuses.map(focus => (
          <button
            key={focus.id}
            type="button"
            className="company-chip"
            onClick={() => toggleFocus(focus.id)}
            aria-label={`Remove ${focus.label} filter`}
          >
            {focus.label}
            <Icon name="delete-sign" />
          </button>
        ))}
        {filtering && (
          <button type="button" className="clear-all-chip" onClick={reset}>
            Clear all
          </button>
        )}
      </div>
    )}

    {(data.stale || (data.unavailableSources > 0 && !unavailable)) && <p className="feed-notice" role="status">
      {data.stale ? "Showing the last available listings while sources refresh." : "Some company feeds are temporarily unavailable. Showing available listings."}
      {" "}<a href="/roles">Try again</a>
    </p>}

    <div className="table-frame">
      <div className="table-scroll" role="region" aria-label="Job listings table; scroll horizontally on smaller screens" tabIndex={0}>
        <table>
          <caption className="sr-only">Current AI and LLM application engineering openings, newest first</caption>
          <colgroup><col className="col-company" /><col className="col-role" /><col className="col-location" /><col className="col-posted" /><col className="col-apply" /></colgroup>
          <thead><tr><th scope="col">Company</th><th scope="col">Role</th><th scope="col">Location</th><th scope="col" aria-sort="descending">Posted <Icon name="down" /></th><th scope="col"><span className="sr-only">Application</span></th></tr></thead>
          <tbody>
            {jobs.map(job => <BlurScrollReveal key={job.id} layoutKey={layoutKey}>
              <td><button type="button" className="company-button" onClick={() => toggleCompany(job.companyId)} aria-label={`Filter by ${job.company}`} aria-pressed={companies.includes(job.companyId)}><CompanyLogo job={job} /><span>{job.company}</span></button></td>
              <td className="role-cell" title={job.title}>{job.title}</td>
              <td className="location-cell" title={`${job.locations.join(" · ") || "Location not specified"}${job.workplace !== "Unknown" ? ` (${job.workplace === "OnSite" ? "On-site" : job.workplace})` : ""}`}>{job.locations.length ? job.locations.join(" · ") : job.workplace === "Remote" ? "Remote" : "Not specified"}{job.workplace === "Remote" && !job.locations.some(location => /remote/i.test(location)) ? " · Remote" : ""}</td>
              <td className="date-cell">{job.publishedAt ? <time dateTime={job.publishedAt} title={new Date(job.publishedAt).toUTCString()}>{relativeDate(job.publishedAt, new Date(now))}</time> : <span title="Publication date not provided">—</span>}</td>
              <td className="apply-cell"><a className="apply-button" href={job.applyUrl} target="_blank" rel="noopener noreferrer" aria-label={`Apply for ${job.title} at ${job.company} (opens in a new tab)`}>Apply <Icon name="up-right-arrow" /></a></td>
            </BlurScrollReveal>)}
          </tbody>
        </table>
      </div>
      {!jobs.length && <div className="empty-state" role="status">
        <h2>{unavailable ? "The listings are taking a little longer." : filtering ? "No matching roles." : "No open roles right now."}</h2>
        <p>{unavailable ? "We couldn’t reach the company job boards. Please try again in a moment." : filtering ? "Try a different search or clear your filters to see all openings." : "New AI engineering opportunities will appear here as company feeds refresh."}</p>
        {filtering ? <button type="button" className="text-action" onClick={reset}>Clear filters <Icon name="refresh" /></button> : <a className="text-action" href="/roles">Refresh listings <Icon name="refresh" /></a>}
      </div>}
    </div>
  </section>;
}
