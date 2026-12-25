import { useEffect, useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { image } from "@/data/images";
import { navigation, type MenuItem } from "./constants";
import { InquiryButton, SiteLink } from "./parts";

function isCurrent(item: MenuItem, path: string) {
  if (item.href === "/") return path === "/";
  return (
    path === item.href ||
    path.startsWith(`${item.href}/`) ||
    item.children.some((child) => child.href === path)
  );
}

function MenuLinks({ item, path, onPick }: { item: MenuItem; path: string; onPick: () => void }) {
  return (
    <>
      {item.children.map((child) => (
        <SiteLink
          key={child.label}
          href={child.inquiry ? `${child.href}#form` : child.href}
          className="mi"
          onClick={onPick}
          aria-current={child.href === path && !child.inquiry ? "page" : undefined}
          {...(child.inquiry ? { "data-inquiry": "" } : {})}
        >
          {child.label}
        </SiteLink>
      ))}
    </>
  );
}

/** A menu opens on hover and keyboard focus. Escape or picking a link closes it. */
function DesktopItem({ item, path }: { item: MenuItem; path: string }) {
  const [closed, setClosed] = useState(false);
  return (
    <div
      className="dd"
      data-closed={closed || undefined}
      onMouseLeave={() => setClosed(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setClosed(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setClosed(true);
      }}
    >
      <SiteLink
        href={item.href}
        className="nt"
        aria-current={isCurrent(item, path) ? "page" : undefined}
        onClick={() => setClosed(true)}
      >
        {item.label}
      </SiteLink>
      {item.children.length > 0 ? (
        <div className="dp" role="group" aria-label={`${item.label} pages`}>
          <MenuLinks item={item} path={path} onPick={() => setClosed(true)} />
        </div>
      ) : null}
    </div>
  );
}

export function SiteHeader() {
  const path = useLocation({ select: (location) => location.pathname.replace(/\/+$/, "") || "/" });
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="w">
        <SiteLink href="/" aria-label="DigitalyMarket home" className="logo" onClick={close}>
          <img {...image("logo", true)} alt="DigitalyMarket logo" />
        </SiteLink>
        <nav className="nav" aria-label="Main">
          {navigation.map((item) => (
            <DesktopItem key={item.label} item={item} path={path} />
          ))}
        </nav>
        <InquiryButton arrow className="nav header-cta">
          Get a Consultation
        </InquiryButton>
        <span className="menu">
          <button
            ref={toggle}
            type="button"
            className="btn menu-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
            >
              {open ? (
                <path d="M4.5 4.5L19.5 19.5M19.5 4.5L4.5 19.5" />
              ) : (
                <path d="M3 5.5H21M3 12H21M3 18.5H21" />
              )}
            </svg>
          </button>
        </span>
      </div>
      <nav id="phone-menu" className="phone-menu" aria-label="Phone menu" hidden={!open}>
        {navigation.map((item) =>
          item.children.length > 0 ? (
            <details key={item.label} className="md">
              <summary>
                {item.label}
                <svg className="chev" aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
                  <path
                    d="M1.5 3.5L6 8.5L10.5 3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </summary>
              <MenuLinks item={item} path={path} onPick={close} />
            </details>
          ) : (
            <SiteLink key={item.label} href={item.href} className="ml" onClick={close}>
              {item.label}
            </SiteLink>
          ),
        )}
        <InquiryButton arrow style={{ marginTop: 16 }} onClick={close}>
          Get a Consultation
        </InquiryButton>
      </nav>
    </header>
  );
}
