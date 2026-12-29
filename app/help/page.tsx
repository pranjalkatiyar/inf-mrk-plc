'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ChevronDown, Search } from 'lucide-react';
import { AccountSubNav } from '@/components/account/AccountSubNav';
import { Button } from '@/components/ui/button';
import { FormField, Input, Select, Textarea } from '@/components/ui/form-controls';
import { PREMIUM_EASE } from '@/components/motion/MotionPrimitives';
import { helpApi } from '@/lib/api/help';
import type {
  HelpSupportPayload,
  HelpTopicId,
  SupportTicketItem,
} from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function HelpSupportPage() {
  const [data, setData] = useState<HelpSupportPayload | null>(null);
  const [tickets, setTickets] = useState<SupportTicketItem[]>([]);
  const [activeTopic, setActiveTopic] = useState<HelpTopicId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string>('faq-payout-timing');

  // Support request form state
  const [topic, setTopic] = useState('Payouts & Milestones');
  const [dealId, setDealId] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketSuccess, setTicketSuccess] = useState(false);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams(window.location.search);
    const dealIdParam = params.get('dealId');
    const topicParam = params.get('topic');

    helpApi.getHelpCenter().then((res) => {
      if (!active) return;
      setData(res.data);
      setTickets(res.data.tickets);
      if (dealIdParam) {
        setDealId(dealIdParam);
      }
      if (topicParam === 'disputes') {
        setActiveTopic('disputes');
        setTopic('Disputes & Safety');
        const disputeFaq = res.data.faqs.find((faq) => faq.category === 'disputes');
        if (disputeFaq) setOpenFaqId(disputeFaq.id);
      } else {
        if (res.data.requestTopics[0]) {
          setTopic(res.data.requestTopics[0]);
        }
        if (res.data.faqs[0]) {
          setOpenFaqId(res.data.faqs[0].id);
        }
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredFaqs = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.faqs.filter((faq) => {
      const topicMatch = activeTopic === 'all' || faq.category === activeTopic;
      const searchMatch =
        !q ||
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q);
      return topicMatch && searchMatch;
    });
  }, [data, activeTopic, searchQuery]);

  async function handleSubmitTicket(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    setSubmitting(true);
    try {
      const res = await helpApi.submitTicket({
        topic,
        dealId,
        subject,
        message,
      });
      setTickets((prev) => [res.data.ticket, ...prev]);
      setDealId('');
      setSubject('');
      setMessage('');
      setTicketSuccess(true);
      window.setTimeout(() => setTicketSuccess(false), 4000);
    } finally {
      setSubmitting(false);
    }
  }

  if (!data) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-[#F7F7F5]">
        <div className="h-12 border-b border-hairline bg-[#F7F7F5]" />
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-8 space-y-8">
          <div className="h-56 rounded-2xl skeleton-shimmer" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 h-80 rounded-2xl skeleton-shimmer" />
            <div className="lg:col-span-5 h-96 rounded-2xl skeleton-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#F7F7F5]">
      <AccountSubNav active="help" />

      <div className="max-w-[1280px] w-full mx-auto px-6 sm:px-8 py-8 space-y-8">
        {/* PAGE HEADER + SEARCH */}
        <header className="rounded-2xl border border-hairline bg-[#FCFCFB] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-[28px] font-bold tracking-tight text-ink">
                {data.title}
              </h1>
              <p className="text-[13px] text-ink-muted mt-1">{data.subtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[12px] font-semibold self-start sm:self-auto whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-700" />
              <span>{data.responseBadge}</span>
            </span>
          </div>

          <div className="relative">
            <Search className="w-5 h-5 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={data.searchPlaceholder}
              aria-label="Search help articles"
              className="w-full rounded-full border border-[#D8D8D4] bg-[#F7F7F5] pl-11 pr-5 py-3 text-[14px] text-ink placeholder:text-ink-muted focus:bg-white focus:border-ink focus:outline-none transition-colors"
            />
          </div>

          {/* 4 CATEGORY CARDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            {data.topics.map((card) => {
              const active = activeTopic === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveTopic(card.id)}
                  className={cn(
                    'text-left p-3.5 rounded-xl border transition-colors btn-press',
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-hairline bg-[#F7F7F5] hover:border-ink text-ink'
                  )}
                >
                  <div className="text-[13px] font-semibold">{card.title}</div>
                  <div
                    className={cn(
                      'text-[11px] mt-0.5',
                      active ? 'opacity-80' : 'text-ink-muted'
                    )}
                  >
                    {card.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </header>

        {/* MAIN 2-COL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT (7 cols): FAQ ACCORDION + OPEN TICKETS */}
          <div className="lg:col-span-7 space-y-6">
            {/* FAQ SECTION */}
            <section className="rounded-2xl border border-hairline bg-[#FCFCFB] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <h2 className="font-display text-[16px] font-semibold text-ink">
                  Frequently Asked Questions
                </h2>
                <span className="font-tabular text-[12px] text-ink-muted">
                  {filteredFaqs.length}{' '}
                  {filteredFaqs.length === 1 ? 'article' : 'articles'}
                </span>
              </div>

              {filteredFaqs.length === 0 ? (
                <div className="py-8 text-center space-y-1.5">
                  <div className="text-sm font-semibold text-ink">
                    No matching articles found
                  </div>
                  <p className="text-xs text-ink-muted">
                    Try another keyword or submit a support request on the right.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-hairline">
                  {filteredFaqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div key={faq.id} className="py-3.5">
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between text-left gap-4 group"
                        >
                          <span className="text-[14px] font-semibold text-ink group-hover:opacity-80 transition-opacity">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={cn(
                              'w-[18px] h-[18px] text-ink-muted shrink-0 transition-transform duration-200',
                              isOpen && 'rotate-180'
                            )}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{
                                opacity: 1,
                                height: 'auto',
                                transition: { duration: 0.22, ease: PREMIUM_EASE },
                              }}
                              exit={{
                                opacity: 0,
                                height: 0,
                                transition: { duration: 0.16, ease: PREMIUM_EASE },
                              }}
                              className="overflow-hidden"
                            >
                              <p className="text-[13px] text-ink-muted mt-2 leading-relaxed">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* OPEN TICKETS & DISPUTES */}
            <section className="rounded-2xl border border-hairline bg-[#FCFCFB] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <h2 className="font-display text-[16px] font-semibold text-ink">
                  Your Support Tickets
                </h2>
                <span className="font-tabular text-[12px] text-ink-muted">
                  Last 30 days
                </span>
              </div>

              <div className="divide-y divide-hairline">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-tabular text-[12px] font-semibold text-ink">
                          {ticket.code}
                        </span>
                        <span
                          className={cn(
                            'text-[13px] text-ink',
                            ticket.status === 'resolved' ? 'font-medium' : 'font-semibold'
                          )}
                        >
                          {ticket.subject}
                        </span>
                      </div>
                      <div className="font-tabular text-[11px] text-ink-muted mt-0.5">
                        {ticket.topic} · {ticket.updatedLabel}
                      </div>
                    </div>
                    <span
                      className={cn(
                        'self-start sm:self-auto px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0',
                        ticket.status === 'resolved'
                          ? 'bg-emerald-700 text-white'
                          : 'bg-amber-50 border border-amber-200 text-amber-800'
                      )}
                    >
                      {ticket.statusLabel}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT (5 cols): SUBMIT REQUEST FORM */}
          <aside className="lg:col-span-5 rounded-2xl border border-hairline bg-[#FCFCFB] p-6 space-y-5 lg:sticky lg:top-24">
            <div className="border-b border-hairline pb-4">
              <h2 className="font-display text-[16px] font-semibold text-ink">
                Submit a Support Request
              </h2>
              <p className="text-[12px] text-ink-muted mt-0.5">
                Need help with a campaign, payout, or account report? Send us the details.
              </p>
            </div>

            <form onSubmit={handleSubmitTicket} className="space-y-4">
              <FormField id="ticketCategory" label="Topic">
                <Select
                  id="ticketCategory"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  {data.requestTopics.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
              </FormField>

              <FormField id="dealIdInput" label="Related Deal ID (optional)">
                <Input
                  id="dealIdInput"
                  type="text"
                  value={dealId}
                  onChange={(e) => setDealId(e.target.value)}
                  placeholder="e.g. DEAL-8841"
                  className="font-tabular"
                />
              </FormField>

              <FormField id="ticketSubject" label="Subject">
                <Input
                  id="ticketSubject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief summary of your issue"
                />
              </FormField>

              <FormField id="ticketMessage" label="Details">
                <Textarea
                  id="ticketMessage"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Include dates, deliverables, or screenshots context..."
                />
              </FormField>

              <AnimatePresence>
                {ticketSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[12px] font-semibold flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Ticket created and added to your support queue.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <Button type="submit" fullWidth size="md" loading={submitting}>
                Send Support Request
              </Button>
            </form>
          </aside>
        </div>
      </div>
    </div>
  );
}
