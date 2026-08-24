"use client";

import { Button, Group, NavBar, Row, Screen, StickyCta } from "@/components/ui";
import { classifyFile, searchBusinesses } from "@/lib/demo";
import { useStore } from "@/lib/store";
import { FileText, Globe, Search, Star, Upload, X } from "lucide-react";
import { useMemo, useRef } from "react";

export function FindImportScreen() {
  const {
    query,
    setQuery,
    urls,
    setUrls,
    match,
    setMatch,
    files,
    addFiles,
    removeFile,
    addSamplePriceList,
    back,
    beginProcessing,
  } = useStore();
  const input = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchBusinesses(query), [query]);

  return (
    <>
      <NavBar onBack={back} />
      <Screen>
        <div className="px-6 pt-2 pb-6">
          <h1 className="title">Find your business</h1>
          <p className="mt-3 max-w-[36ch] text-[17px] leading-6 text-secondary">
            Search for where you already exist online, or add anything that helps us
            understand you.
          </p>
        </div>

        <div className="px-4">
          <label className="flex h-12 items-center gap-2 rounded-[12px] bg-grouped px-3.5">
            <Search className="h-[18px] w-[18px] text-tertiary" strokeWidth={2} />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setMatch(null);
              }}
              placeholder="Joe’s Plumbing, Miami FL"
              className="h-full w-full bg-transparent text-[17px] outline-none placeholder:text-tertiary"
              autoCapitalize="words"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setMatch(null);
                }}
                className="grid h-6 w-6 place-items-center rounded-full bg-black/15 text-white"
                aria-label="Clear"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </label>
          {!query ? (
            <button
              type="button"
              onClick={() => setQuery("Joe's Plumbing Miami")}
              className="mt-3 text-[15px] text-blue"
            >
              Try Joe’s Plumbing, Miami
            </button>
          ) : null}
        </div>

        {query.length >= 2 && results.length === 0 ? (
          <p className="px-6 pt-6 text-[15px] text-secondary">
            We didn’t find a listing for that. Paste a URL below, add files, or go back
            and start as a new business.
          </p>
        ) : null}

        {results.length > 0 ? (
          <div className="mt-6">
            <Group header="Is this your business?">
              {results.map((r, i) => {
                const selected = match?.id === r.id;
                return (
                  <Row
                    key={r.id}
                    last={i === results.length - 1}
                    onClick={() => setMatch(r)}
                  >
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-[8px] text-[13px] font-semibold text-white"
                      style={{ background: r.thumbnailTone }}
                    >
                      JP
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{r.name}</span>
                      <span className="block truncate text-[13px] text-secondary">
                        {r.category}
                      </span>
                      <span className="mt-1 flex items-center gap-1 text-[13px] text-secondary">
                        <Star className="h-3 w-3 fill-[#ff9f0a] text-[#ff9f0a]" />
                        {r.rating} · {r.reviewCount} reviews
                      </span>
                    </span>
                    <span
                      className={`grid h-[22px] w-[22px] place-items-center rounded-full border ${
                        selected
                          ? "border-blue bg-blue"
                          : "border-black/20 bg-transparent"
                      }`}
                    >
                      {selected ? (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      ) : null}
                    </span>
                  </Row>
                );
              })}
            </Group>
            {match ? (
              <div className="mt-3 grid grid-cols-2 gap-2 px-4 text-[13px] text-secondary">
                <span>Google · {match.reviewCount} reviews</span>
                <span>Website · {match.websitePages} pages</span>
                <span>Facebook · {match.hasFacebook ? "Found" : "Not found"}</span>
                <span>Photos · {match.photoCount}</span>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="mt-8">
          <Group header="Or paste anything" footer="Google Maps, website, Facebook, Instagram, Yelp.">
            <div className="px-4 py-3">
              <div className="flex items-start gap-2">
                <Globe className="mt-1 h-4 w-4 text-tertiary" />
                <textarea
                  value={urls}
                  onChange={(e) => setUrls(e.target.value)}
                  rows={3}
                  placeholder="https://"
                  className="w-full resize-none bg-transparent text-[17px] outline-none placeholder:text-tertiary"
                />
              </div>
            </div>
          </Group>
        </div>

        <div className="mt-8 px-4">
          <h2 className="mb-2 px-4 text-[13px] uppercase tracking-[0.04em] text-secondary">
            Add files
          </h2>
          <button
            type="button"
            onClick={() => input.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const next = [...e.dataTransfer.files].map((f) =>
                classifyFile(f.name, f.type),
              );
              addFiles(next);
            }}
            className="flex w-full flex-col items-center justify-center rounded-[12px] bg-grouped px-6 py-10 text-center"
          >
            <Upload className="mb-3 h-7 w-7 text-blue" strokeWidth={1.75} />
            <p className="text-[17px] font-semibold">
              Add anything that helps us understand your business
            </p>
            <p className="mt-2 max-w-[32ch] text-[13px] leading-5 text-secondary">
              PDF, Word, CSV, Excel, images, menus, price lists, brochures, screenshots.
            </p>
          </button>
          <input
            ref={input}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              const list = [...(e.target.files ?? [])].map((f) =>
                classifyFile(f.name, f.type),
              );
              addFiles(list);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={addSamplePriceList}
            className="mt-3 px-1 text-[15px] text-blue"
          >
            Use sample 2026-price-list.pdf
          </button>
        </div>

        {files.length > 0 ? (
          <div className="mt-4">
            <Group>
              {files.map((f, i) => (
                <Row key={f.id} last={i === files.length - 1}>
                  <FileText className="h-5 w-5 text-blue" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{f.name}</span>
                    <span className="text-[13px] text-secondary">{f.classifiedAs}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(f.id)}
                    className="text-[15px] text-blue"
                  >
                    Remove
                  </button>
                </Row>
              ))}
            </Group>
          </div>
        ) : null}
      </Screen>
      <StickyCta>
        <Button
          className="w-full"
          disabled={!match && !urls.trim() && files.length === 0}
          onClick={beginProcessing}
        >
          {match ? `Yes, that’s ${match.name}` : "Continue"}
        </Button>
      </StickyCta>
    </>
  );
}
