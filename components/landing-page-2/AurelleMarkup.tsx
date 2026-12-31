import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers,
  Plus,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import {
  COLLABS_LANDING_CONTENT,
  type LandingIconName,
  type LandingPageContent,
} from '@/lib/landing-page-2-data';

function renderIcon(name: LandingIconName, size: number, className?: string) {
  switch (name) {
    case 'badge-check':
      return <BadgeCheck size={size} className={className} />;
    case 'check-circle':
      return <CheckCircle2 size={size} className={className} />;
    case 'file-text':
      return <FileText size={size} className={className} />;
    case 'layers':
      return <Layers size={size} className={className} />;
    case 'shield-check':
      return <ShieldCheck size={size} className={className} />;
    case 'wallet':
      return <Wallet size={size} className={className} />;
  }
}

function SmartLink({
  href,
  className,
  style,
  children,
}: {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  if (href.startsWith('#')) {
    return (
      <a href={href} className={className} style={style}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {children}
    </Link>
  );
}

export interface AurelleMarkupProps {
  content?: LandingPageContent;
  hideNav?: boolean;
}

export function AurelleMarkup({
  content = COLLABS_LANDING_CONTENT,
  hideNav = false,
}: AurelleMarkupProps) {
  const {
    brandName,
    navLinks,
    navSignInLabel,
    navSignInHref,
    navCtaLabel,
    navCtaHref,
    hero,
    proofStats,
    creatorsSection,
    workflowSection,
    hubSection,
    variationsSection,
    trustSection,
    networkSection,
    finalSection,
    brandDemoSection,
    footer,
  } = content;

  const firstStep = workflowSection.steps[0];

  return (
    <>
      {/* NAV */}
      {!hideNav && (
        <header className="nav" data-nav>
          <Link href="/" className="nav-logo">
            {brandName}
            <span className="dot">.</span>
          </Link>
          <nav className="nav-links" aria-label="Landing navigation">
            {navLinks.map((item) => (
              <SmartLink key={item.label} href={item.href}>
                {item.label}
              </SmartLink>
            ))}
          </nav>
          <div className="nav-actions">
            <SmartLink href={navSignInHref} className="nav-signin">
              {navSignInLabel}
            </SmartLink>
            <SmartLink href={navCtaHref} className="btn btn-dark btn-sm">
              {navCtaLabel}
            </SmartLink>
          </div>
        </header>
      )}

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          <div className="wrap">
            <div className="hero-frame" data-hero>
              <div className="hero-media" data-hero-media>
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="100vw"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="hero-scrim" />

              <div className="hero-top">
                <div className="hero-pill glass-surface-dark">
                  <span className="hero-pill-dot" />
                  {hero.pill}
                </div>

                <div className="hero-meta-card glass-surface-dark">
                  <div className="hero-meta-row">
                    <span>{hero.metaLabel}</span>
                    <span>{hero.metaBadge}</span>
                  </div>
                  <div className="hero-meta-val">{hero.metaValue}</div>
                  <div className="hero-meta-sub">{hero.metaSub}</div>
                </div>
              </div>

              <div className="hero-bottom">
                <div className="hero-copy">
                  <h1 className="h-display">
                    {hero.headlineLines.map((line, i) => (
                      <React.Fragment key={line}>
                        {line}
                        {i < hero.headlineLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </h1>
                  <p>{hero.description}</p>
                  <div className="hero-ctas">
                    <SmartLink href={hero.primaryCta.href} className="btn btn-rose btn-lg">
                      {hero.primaryCta.label}
                    </SmartLink>
                    <SmartLink href={hero.secondaryCta.href} className="btn btn-ghost-dark btn-lg">
                      {hero.secondaryCta.label}
                    </SmartLink>
                  </div>
                </div>
                <div className="hero-side-note">{hero.sideNote}</div>
              </div>
            </div>
          </div>
        </section>

        {/* PROOF COUNTERS */}
        <section className="section-sm">
          <div className="wrap">
            <div className="proof-grid">
              {proofStats.map((stat) => (
                <div className="proof-card" key={stat.label}>
                  <div className="proof-num dg-num">
                    {stat.prefix && <span className="prefix">{stat.prefix}</span>}
                    <span
                      data-counter={stat.value}
                      data-counter-decimals={stat.decimals ?? 0}
                    >
                      {stat.decimals ? stat.value.toFixed(stat.decimals) : stat.value}
                    </span>
                    <span className="suffix">{stat.suffix}</span>
                  </div>
                  <div className="proof-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CREATOR CAROUSEL */}
        <section className="section" id="creators">
          <div className="wrap">
            <div className="section-head">
              <div className="section-head-copy">
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  {creatorsSection.eyebrow}
                </div>
                <h2 className="h-section">{creatorsSection.heading}</h2>
              </div>
              <div className="carousel-controls">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Previous creators"
                  data-carousel-prev
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Next creators"
                  data-carousel-next
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="carousel-viewport" data-carousel>
              <div className="carousel-track" data-carousel-track>
                {creatorsSection.items.map((creator) => (
                  <article className="creator-card" key={creator.name}>
                    <div className="card-media">
                      <Image
                        src={creator.image}
                        alt={creator.name}
                        fill
                        sizes="(max-width: 760px) 80vw, 320px"
                        referrerPolicy="no-referrer"
                      />
                      <span className="card-badge glass-surface-light">{creator.badge}</span>
                    </div>
                    <div className="card-body">
                      <div className="card-row">
                        <span className="card-title">{creator.name}</span>
                        <span className="card-rate">{creator.rate}</span>
                      </div>
                      <span className="card-meta">
                        {creator.role} · {creator.city}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="carousel-progress">
              <div className="carousel-progress-bar" data-carousel-progress />
            </div>
          </div>
        </section>

        {/* PINNED WORKFLOW STEPPER */}
        <section className="section steps-section" id="workflow" data-steps>
          <div className="wrap">
            <div className="steps-grid">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  {workflowSection.eyebrow}
                </div>
                <h2 className="h-section" style={{ marginTop: '14px' }}>
                  {workflowSection.heading}
                </h2>

                <div className="steps-accordion">
                  {workflowSection.steps.map((step, i) => (
                    <div
                      key={step.index}
                      className={`step-item${i === 0 ? ' active' : ''}`}
                      data-step-item={i}
                      data-prompt={step.prompt}
                      data-chip={step.chip}
                    >
                      <button type="button" className="step-trigger">
                        <span className="step-title-wrap">
                          <span className="step-index">{step.index}</span>
                          <span className="step-title">{step.title}</span>
                        </span>
                        <Plus size={18} className="step-icon" />
                      </button>
                      <div className="step-panel">
                        <div className="step-panel-inner">
                          <p className="step-desc">{step.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="steps-visual">
                <div className="steps-stage">
                  {workflowSection.steps.map((step, i) => (
                    <div
                      key={step.index}
                      className={`step-slide${i === 0 ? ' active' : ''}`}
                      data-step-slide={i}
                    >
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        sizes="(max-width: 1100px) 100vw, 50vw"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>

                <div className="prompt-bar glass-surface-light">
                  <div>
                    <span className="prompt-label">{workflowSection.promptLabel}</span>
                    <div className="prompt-text">
                      <span data-prompt-text>{firstStep?.prompt}</span>
                      <span className="prompt-caret" />
                    </div>
                  </div>
                  <span className="prompt-chip" data-prompt-chip>
                    {firstStep?.chip}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAMPAIGN HUB SLIDE-ASIDE */}
        <section className="section hub-section" id="hub" data-hub>
          <div className="wrap">
            <div className="hub-stage" data-hub-stage>
              <div className="hub-tablet" data-hub-tablet>
                <div className="hub-screen">
                  <div className="hub-top">
                    <span className="hub-title">{hubSection.tabletTitle}</span>
                    <span className="hub-pill">{hubSection.tabletPill}</span>
                  </div>
                  <div className="hub-image">
                    <Image
                      src={hubSection.tabletImage}
                      alt={hubSection.tabletImageAlt}
                      fill
                      sizes="(max-width: 1100px) 100vw, 48vw"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="hub-rows">
                    {hubSection.rows.map((row) => (
                      <div className="hub-row" key={row.label}>
                        <span className="hub-row-left">
                          {renderIcon(row.icon, 15)}
                          {row.label}
                        </span>
                        <span className="hub-row-right">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  {hubSection.eyebrow}
                </div>
                <h2 className="h-section" style={{ marginTop: '14px' }}>
                  {hubSection.heading}
                </h2>
                <p className="lead" style={{ marginTop: '18px' }}>
                  {hubSection.lead}
                </p>

                <div className="hub-features">
                  {hubSection.features.map((feat) => (
                    <div className="hub-feature" key={feat.title}>
                      <div className="hub-feature-icon">{renderIcon(feat.icon, 17)}</div>
                      <h4>{feat.title}</h4>
                      <p>{feat.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VARIATION FLIP GRID */}
        <section className="section" id="variations" data-variations>
          <div className="wrap">
            <div className="variations-head">
              <div className="section-head-copy">
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  {variationsSection.eyebrow}
                </div>
                <h2 className="h-section">{variationsSection.heading}</h2>
              </div>
              <div className="variations-tools">
                <div className="swatches" aria-hidden="true">
                  <i style={{ background: '#efd2cd' }} />
                  <i style={{ background: '#b7c4a2' }} />
                  <i style={{ background: '#f1e6a6' }} />
                  <i style={{ background: '#1d1d1f' }} />
                </div>
                <button type="button" className="btn btn-light" data-reshuffle>
                  <RefreshCw size={15} />
                  {variationsSection.shuffleLabel}
                </button>
              </div>
            </div>

            <div className="variations-grid" data-variations-grid>
              {variationsSection.items.map((item) => (
                <article className="var-card" key={item.title} data-var-card>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 760px) 50vw, 25vw"
                    referrerPolicy="no-referrer"
                  />
                  <div className="var-caption glass-surface-light">
                    <span>{item.title}</span>
                    <span className="var-tag">{item.tag}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ANNOTATED PORTRAIT */}
        <section className="section-sm">
          <div className="wrap">
            <div className="annotated-wrap" data-annotated>
              <div className="annotated-media">
                <Image
                  src={trustSection.image}
                  alt={trustSection.imageAlt}
                  fill
                  sizes="(max-width: 1100px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                />
                {trustSection.pins.map((pin) => (
                  <div
                    className="anno-pin glass-surface-light"
                    style={pin.style}
                    data-anno-pin
                    key={pin.label}
                  >
                    <span className="anno-dot" />
                    {pin.label}
                  </div>
                ))}
              </div>

              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  {trustSection.eyebrow}
                </div>
                <h2 className="h-section" style={{ marginTop: '14px' }}>
                  {trustSection.heading}
                </h2>
                <div className="anno-list">
                  {trustSection.rows.map((row) => (
                    <div className="anno-row" key={row.title}>
                      <div className="anno-icon">{renderIcon(row.icon, 17)}</div>
                      <div>
                        <h4>{row.title}</h4>
                        <p>{row.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NETWORK — Animated Connected Collaboration Hub */}
        <section className="section network-section" data-network>
          <div className="wrap">
            <div className="network-head">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                {networkSection.eyebrow}
              </div>
              <h2 className="h-section">{networkSection.heading}</h2>
              <p className="network-head-sub">{networkSection.subtitle}</p>
              <SmartLink href={networkSection.cta.href} className="network-cta">
                {networkSection.cta.label}
              </SmartLink>
            </div>

            <div className="network-board" data-network-board>
              <svg className="network-svg" data-network-svg aria-hidden="true" />

              <div className="network-col left">
                {networkSection.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="net-hcard net-ch"
                    data-net-node="left"
                    style={{ '--tint': pillar.tint } as React.CSSProperties}
                  >
                    <div className="net-ch-row">
                      <span className="net-ch-logo" style={{ background: pillar.iconBg }}>
                        {renderIcon(pillar.icon, 17)}
                      </span>
                      <span className="net-ch-nm">
                        <b>{pillar.title}</b>
                        <small>{pillar.subtitle}</small>
                      </span>
                      <span className="net-hosted-pill">
                        <i />
                        {pillar.pill}
                      </span>
                      <span className="net-ch-fl">
                        <b>{pillar.metricValue}</b>
                        <small>{pillar.metricLabel}</small>
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="net-creator-card" data-net-core>
                <div className="net-creator-photo">
                  <Image
                    src={networkSection.featured.image}
                    alt={networkSection.featured.imageAlt}
                    fill
                    sizes="(max-width: 1100px) 100vw, 360px"
                    style={{ objectFit: 'cover', objectPosition: 'center 15%' }}
                    referrerPolicy="no-referrer"
                  />
                  <div className="net-shade" />
                  <span className="net-live-pill glass-surface-light">
                    <i />
                    {networkSection.featured.badge}
                  </span>
                  <div className="net-who">
                    <b>{networkSection.featured.name}</b>
                    <small>{networkSection.featured.subtitle}</small>
                  </div>
                </div>

                <div className="net-stats">
                  {networkSection.featured.stats.map((stat) => (
                    <div key={stat.label}>
                      <b>{stat.value}</b>
                      <small>{stat.label}</small>
                    </div>
                  ))}
                </div>

                <div className="net-foot-row">
                  <span className="net-tags">
                    {networkSection.featured.tags.map((tag) => (
                      <span
                        key={tag.label}
                        style={{ background: tag.bg, color: tag.color }}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </span>
                  <span className="net-auto">
                    <CheckCircle2 size={12} />
                    {networkSection.featured.actionLabel}
                  </span>
                </div>
              </div>

              <div className="network-col right">
                <div className="net-hcard net-panel" data-net-node="right">
                  <p className="net-ttl">{networkSection.dealsHeading}</p>
                  {networkSection.deals.map((deal) => (
                    <div className={`net-acct${deal.active ? ' on' : ''}`} key={deal.name}>
                      <span className="net-acct-thumb">
                        <Image
                          src={deal.image}
                          alt=""
                          fill
                          sizes="34px"
                          style={{ objectFit: 'cover', objectPosition: 'center 15%' }}
                          referrerPolicy="no-referrer"
                        />
                      </span>
                      <span className="net-acct-info">
                        <b>{deal.name}</b>
                        <small>{deal.detail}</small>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="net-hcard net-panel" data-net-node="right">
                  <div className="net-qhead">
                    <p className="net-ttl">
                      {networkSection.trackerHeading}{' '}
                      <span className="net-cnt">{networkSection.trackerCount}</span>
                    </p>
                    <SmartLink href={networkSection.trackerCta.href} className="net-newpost">
                      {networkSection.trackerCta.label}
                    </SmartLink>
                  </div>
                  {networkSection.deliverables.map((item) => (
                    <div className="net-q" key={item.title}>
                      <span className="net-q-thumb">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="34px"
                          style={{ objectFit: 'cover' }}
                          referrerPolicy="no-referrer"
                        />
                      </span>
                      <b>{item.title}</b>
                      <span
                        className={`net-hosted-pill${
                          item.tone === 'review'
                            ? ' is-review'
                            : item.tone === 'scheduled'
                            ? ' is-scheduled'
                            : ''
                        }`}
                      >
                        <i />
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL 5-CARD CTA */}
        <section className="section final-section" data-final>
          <div className="wrap">
            <div className="final-head">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                {finalSection.eyebrow}
              </div>
              <h2 className="h-section" style={{ marginTop: '14px' }}>
                {finalSection.heading}
              </h2>
              <p className="lead">{finalSection.lead}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <SmartLink href={finalSection.primaryCta.href} className="btn btn-rose btn-lg">
                  {finalSection.primaryCta.label}
                </SmartLink>
                <SmartLink href={finalSection.secondaryCta.href} className="btn btn-light btn-lg">
                  {finalSection.secondaryCta.label}
                </SmartLink>
              </div>
            </div>

            <div className="final-cards">
              {finalSection.cards.map((card) => (
                <div className="final-card" data-final-card key={card.alt}>
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="20vw"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BRAND DEMO */}
        <section className="section-sm" id="brand-demo" data-demo>
          <div className="wrap wrap-narrow">
            <div className="demo-card">
              <div className="demo-media">
                <Image
                  src={brandDemoSection.image}
                  alt={brandDemoSection.imageAlt}
                  fill
                  sizes="(max-width: 1100px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="demo-body">
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  {brandDemoSection.eyebrow}
                </div>
                <h2 className="h-sub" style={{ marginTop: '12px' }}>
                  {brandDemoSection.heading}
                </h2>
                <p>{brandDemoSection.description}</p>

                <form className="demo-form" data-demo-form noValidate>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    className="demo-input"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder={brandDemoSection.emailPlaceholder || 'Work email'}
                    className="demo-input"
                    required
                  />
                  <input
                    type="text"
                    name="company"
                    placeholder={brandDemoSection.organizationPlaceholder || 'Brand or company name'}
                    className="demo-input"
                  />
                  <select
                    name="volume"
                    className="demo-input"
                    defaultValue={brandDemoSection.campaignVolumeOptions[0]?.value}
                  >
                    {brandDemoSection.campaignVolumeOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="demo-error" data-demo-error />
                  <button type="submit" className="btn btn-dark btn-lg">
                    {brandDemoSection.submitLabel}
                  </button>
                </form>

                <div className="demo-success" data-demo-success>
                  <h3>{brandDemoSection.successHeading}</h3>
                  <p>{brandDemoSection.successBody}</p>
                </div>

                <p className="demo-creator-note">
                  {brandDemoSection.creatorNote.text}{' '}
                  <SmartLink href={brandDemoSection.creatorNote.href} className="demo-creator-link">
                    {brandDemoSection.creatorNote.linkLabel}
                  </SmartLink>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <div className="footer-shell">
        <footer className="footer">
          <div className="wrap">
            <div className="footer-grid">
              <div className="footer-brand">
                <Link href="/" className="nav-logo" style={{ color: '#fff' }}>
                  {brandName}
                  <span className="dot">.</span>
                </Link>
                <p>{footer.tagline}</p>
              </div>
              {footer.columns.map((col) => (
                <div className="footer-col" key={col.heading}>
                  <h5>{col.heading}</h5>
                  <ul>
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <SmartLink href={link.href}>{link.label}</SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mark" data-footer-mark aria-label="Collabs">
              <span>{footer.markLeft}</span>
              <span className="mark-portrait">
                <Image
                  src={footer.markImage}
                  alt=""
                  fill
                  sizes="16vw"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span>{footer.markRight}</span>
            </div>

            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} Collabs. All rights reserved.</span>
              <span>{footer.bottomNote}</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
