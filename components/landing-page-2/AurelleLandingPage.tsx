'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { LandingPageContent } from '@/lib/landing-page-2-data';
import { useCollabs } from '@/components/CollabsProvider';
import { AurelleMarkup } from './AurelleMarkup';

export interface AurelleLandingPageProps {
  content?: LandingPageContent;
}

export function AurelleLandingPage({ content }: AurelleLandingPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { joinedProfile } = useCollabs();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Nav scroll state
    const nav = root.querySelector<HTMLElement>('[data-nav]');
    const onScroll = () => {
      if (!nav) return;
      nav.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Smooth anchor links
    const anchors = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const onAnchorClick = (e: Event) => {
      const target = e.currentTarget as HTMLAnchorElement;
      const href = target.getAttribute('href');
      if (!href || href === '#') return;
      const el = root.querySelector(href);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -64 });
      }
    };
    anchors.forEach((a) => a.addEventListener('click', onAnchorClick));

    // Carousel drag & progress
    const carouselViewport = root.querySelector<HTMLElement>('[data-carousel]');
    const carouselTrack = root.querySelector<HTMLElement>('[data-carousel-track]');
    const carouselBar = root.querySelector<HTMLElement>('[data-carousel-progress]');
    const prevBtn = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-carousel-next]');

    let currentOffset = 0;
    const getMaxOffset = () => {
      if (!carouselViewport || !carouselTrack) return 0;
      return Math.max(0, carouselTrack.scrollWidth - carouselViewport.clientWidth);
    };

    const applyCarousel = (val: number) => {
      if (!carouselTrack || !carouselBar) return;
      const max = getMaxOffset();
      currentOffset = Math.max(0, Math.min(max, val));
      carouselTrack.style.transform = `translate3d(-${currentOffset}px, 0, 0)`;
      const ratio = max > 0 ? currentOffset / max : 0;
      carouselBar.style.width = '30%';
      carouselBar.style.transform = `translateX(${ratio * 233}%)`;
    };

    const onPrev = () => applyCarousel(currentOffset - 340);
    const onNext = () => applyCarousel(currentOffset + 340);
    prevBtn?.addEventListener('click', onPrev);
    nextBtn?.addEventListener('click', onNext);

    let isDragging = false;
    let startX = 0;
    let startOffset = 0;
    const onPointerDown = (e: PointerEvent) => {
      if (!carouselViewport) return;
      isDragging = true;
      startX = e.clientX;
      startOffset = currentOffset;
      carouselViewport.classList.add('dragging');
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      applyCarousel(startOffset - (e.clientX - startX));
    };
    const onPointerUp = () => {
      isDragging = false;
      carouselViewport?.classList.remove('dragging');
    };
    const onCarouselResize = () => applyCarousel(currentOffset);
    carouselViewport?.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('resize', onCarouselResize);

    // Pinned 4-step accordion with typing prompt
    const stepItems = Array.from(root.querySelectorAll<HTMLElement>('[data-step-item]'));
    const stepSlides = Array.from(root.querySelectorAll<HTMLElement>('[data-step-slide]'));
    const promptTextEl = root.querySelector<HTMLElement>('[data-prompt-text]');
    const promptChipEl = root.querySelector<HTMLElement>('[data-prompt-chip]');
    let typeTimer: number | null = null;

    const activateStep = (idx: number) => {
      stepItems.forEach((item, i) => item.classList.toggle('active', i === idx));
      stepSlides.forEach((slide, i) => slide.classList.toggle('active', i === idx));
      const active = stepItems[idx];
      if (!active || !promptTextEl || !promptChipEl) return;

      const text = active.dataset.prompt || '';
      const chip = active.dataset.chip || '';
      promptChipEl.textContent = chip;

      if (typeTimer) window.clearInterval(typeTimer);
      promptTextEl.textContent = '';
      let pos = 0;
      typeTimer = window.setInterval(() => {
        pos += 1;
        promptTextEl.textContent = text.slice(0, pos);
        if (pos >= text.length && typeTimer) {
          window.clearInterval(typeTimer);
          typeTimer = null;
        }
      }, 18);
    };

    const stepCleanups = stepItems.map((item, idx) => {
      const btn = item.querySelector('.step-trigger');
      const handler = () => activateStep(idx);
      btn?.addEventListener('click', handler);
      return () => btn?.removeEventListener('click', handler);
    });

    // Variation grid reshuffle (FLIP animation)
    const reshuffleBtn = root.querySelector<HTMLButtonElement>('[data-reshuffle]');
    const variationsGrid = root.querySelector<HTMLElement>('[data-variations-grid]');
    const onReshuffle = () => {
      if (!variationsGrid) return;
      const cards = Array.from(variationsGrid.querySelectorAll<HTMLElement>('[data-var-card]'));
      const first = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
      const shuffled = [...cards].sort(() => Math.random() - 0.5);
      shuffled.forEach((c) => variationsGrid.appendChild(c));
      shuffled.forEach((c) => {
        const before = first.get(c);
        if (!before) return;
        const after = c.getBoundingClientRect();
        const dx = before.left - after.left;
        const dy = before.top - after.top;
        gsap.fromTo(
          c,
          { x: dx, y: dy },
          { x: 0, y: 0, duration: 0.65, ease: 'power3.out' }
        );
      });
    };
    reshuffleBtn?.addEventListener('click', onReshuffle);

    // Dynamic SVG bezier energy lines & pulsing joints (aurelle-murex network animation)
    const networkBoard = root.querySelector<HTMLElement>('[data-network-board]');
    const networkSvg = root.querySelector<SVGSVGElement>('[data-network-svg]');
    const networkCore = root.querySelector<HTMLElement>('[data-net-core]');
    const leftNodes = Array.from(root.querySelectorAll<HTMLElement>('[data-net-node="left"]'));
    const rightNodes = Array.from(root.querySelectorAll<HTMLElement>('[data-net-node="right"]'));
    const SVG_NS = 'http://www.w3.org/2000/svg';

    const drawNetwork = () => {
      if (!networkBoard || !networkSvg || !networkCore) return;
      networkSvg.replaceChildren();
      if (window.innerWidth < 1101) return;

      const W = networkBoard.clientWidth;
      const H = networkBoard.clientHeight;
      const getBox = (el: HTMLElement) => {
        let l = 0;
        let t = 0;
        let cur: HTMLElement | null = el;
        while (cur && cur !== networkBoard) {
          l += cur.offsetLeft;
          t += cur.offsetTop;
          cur = cur.offsetParent as HTMLElement | null;
        }
        return {
          l,
          r: l + el.offsetWidth,
          cy: t + el.offsetHeight / 2,
        };
      };

      const card = getBox(networkCore);
      const left = leftNodes.map(getBox);
      const right = rightNodes.map(getBox);
      if (left.length < 3 || right.length < 2) return;

      networkSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);

      const flows = [
        { a: [right[0].l, right[0].cy], b: [card.r, card.cy - 74], c: '#df9f9a', d: 0 },
        { a: [right[1].l, right[1].cy], b: [card.r, card.cy + 66], c: '#9fb185', d: 0.45 },
        { a: [card.l, card.cy - 70], b: [left[0].r, left[0].cy], c: '#df9f9a', d: 1.1 },
        { a: [card.l, card.cy], b: [left[1].r, left[1].cy], c: '#9fb185', d: 1.35 },
        { a: [card.l, card.cy + 70], b: [left[2].r, left[2].cy], c: '#e3cf6e', d: 1.6 },
      ];

      flows.forEach((f) => {
        const [x1, y1] = f.a;
        const [x2, y2] = f.b;
        const mx = (x1 + x2) / 2;
        const d = `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;

        const g = document.createElementNS(SVG_NS, 'g');
        g.style.setProperty('--d', `${f.d}s`);

        (
          [
            ['net-base', null],
            ['net-glow', f.c],
            ['net-core', f.c],
          ] as const
        ).forEach(([cls, col]) => {
          const p = document.createElementNS(SVG_NS, 'path');
          p.setAttribute('d', d);
          p.setAttribute('class', cls);
          p.setAttribute('pathLength', '100');
          if (col) p.setAttribute('stroke', col);
          g.appendChild(p);
        });

        (
          [
            [x1, y1, ''],
            [x2, y2, ' end'],
          ] as const
        ).forEach(([x, y, cls]) => {
          const dot = document.createElementNS(SVG_NS, 'circle');
          dot.setAttribute('cx', String(x));
          dot.setAttribute('cy', String(y));
          dot.setAttribute('r', '4');
          dot.setAttribute('fill', f.c);
          dot.setAttribute('class', `net-joint${cls}`);
          g.appendChild(dot);
        });

        networkSvg.appendChild(g);
      });
    };

    drawNetwork();
    window.addEventListener('resize', drawNetwork);
    const netRaf = window.requestAnimationFrame(drawNetwork);
    if (document.fonts) {
      document.fonts.ready.then(drawNetwork);
    }

    // Brand demo form handling
    const demoForm = root.querySelector<HTMLFormElement>('[data-demo-form]');
    const demoError = root.querySelector<HTMLElement>('[data-demo-error]');
    const demoSuccess = root.querySelector<HTMLElement>('[data-demo-success]');
    const onSubmit = (e: SubmitEvent) => {
      e.preventDefault();
      if (!demoForm || !demoError || !demoSuccess) return;
      const data = new FormData(demoForm);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        demoError.textContent = 'Please enter your name and a valid work email.';
        return;
      }
      demoError.textContent = '';
      gsap.to(demoForm, {
        opacity: 0,
        y: -8,
        duration: 0.28,
        onComplete: () => {
          demoForm.style.display = 'none';
          demoSuccess.classList.add('visible');
          gsap.fromTo(
            demoSuccess,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
          );
        },
      });
    };
    demoForm?.addEventListener('submit', onSubmit);

    // GSAP scroll choreography
    const ctx = gsap.context(() => {
      // Hero parallax
      const heroMedia = root.querySelector('[data-hero-media]');
      if (heroMedia) {
        gsap.to(heroMedia, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-hero]',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Proof counters
      root.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
        const target = Number(el.dataset.counter || 0);
        const decimals = Number(el.dataset.counterDecimals || 0);
        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = decimals > 0 ? state.val.toFixed(decimals) : String(Math.round(state.val));
          },
        });
      });

      // Campaign Hub slide-aside scale
      const hubStage = root.querySelector<HTMLElement>('[data-hub-stage]');
      if (hubStage) {
        gsap.fromTo(
          hubStage,
          { '--s': 0.92 },
          {
            '--s': 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-hub]',
              start: 'top 80%',
              end: 'center center',
              scrub: true,
            },
          }
        );
      }

      // Annotated portrait pins reveal
      const annoPins = root.querySelectorAll('[data-anno-pin]');
      if (annoPins.length) {
        gsap.from(annoPins, {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-annotated]',
            start: 'top 72%',
            once: true,
          },
        });
      }

      // Network section staggered reveal + outward line clip reveal
      const netMm = gsap.matchMedia();
      netMm.add('(min-width: 1101px)', () => {
        const nt = gsap.timeline({
          scrollTrigger: { trigger: '[data-network-board]', start: 'top 76%', once: true },
        });
        nt.from('[data-net-core]', { y: 50, opacity: 0, scale: 0.96, duration: 1.15, ease: 'expo.out' })
          .from('[data-net-node="left"]', { x: -60, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.12 }, 0.22)
          .from('[data-net-node="right"]', { x: 60, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.12 }, 0.32)
          .fromTo(
            '[data-network-svg]',
            { clipPath: 'inset(0 50% 0 50%)' },
            { clipPath: 'inset(0 0% 0 0%)', duration: 1.1, ease: 'power3.inOut' },
            0.48
          );
      });
      netMm.add('(max-width: 1100px)', () => {
        gsap.from('[data-network-board] > *:not([data-network-svg])', {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.12,
          scrollTrigger: { trigger: '[data-network-board]', start: 'top 80%', once: true },
        });
      });

      // Rising 5-card final collage
      const finalCards = root.querySelectorAll('[data-final-card]');
      if (finalCards.length) {
        gsap.from(finalCards, {
          y: 56,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-final]',
            start: 'top 76%',
            once: true,
          },
        });
      }

      // Footer monumental mark reveal
      const footerMark = root.querySelector('[data-footer-mark]');
      if (footerMark) {
        gsap.from(footerMark, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerMark,
            start: 'top 92%',
            once: true,
          },
        });
      }
    }, root);

    return () => {
      if (typeTimer) window.clearInterval(typeTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onCarouselResize);
      window.removeEventListener('resize', drawNetwork);
      window.cancelAnimationFrame(netRaf);
      anchors.forEach((a) => a.removeEventListener('click', onAnchorClick));
      prevBtn?.removeEventListener('click', onPrev);
      nextBtn?.removeEventListener('click', onNext);
      carouselViewport?.removeEventListener('pointerdown', onPointerDown);
      reshuffleBtn?.removeEventListener('click', onReshuffle);
      demoForm?.removeEventListener('submit', onSubmit);
      stepCleanups.forEach((fn) => fn());
      gsap.ticker.remove(tick);
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <AurelleMarkup content={content} hideNav={Boolean(joinedProfile)} />
    </div>
  );
}
