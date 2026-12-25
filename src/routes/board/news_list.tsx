import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteShell } from "@/components/site-shell";
import { NEWS, type NewsItem } from "@/lib/news";
import { canonicalLinks, faqJsonLd, isEnHost, tx } from "@/lib/seo-host";
import { GuideDetail, type GuideFaq } from "@/components/seo-guide";
import { META } from "@/lib/i18n/en";

/* V112 Q9 (그록봇): FAQ 0 페이지 보강. 답은 §2·이 페이지 기존 문장만. 화면 = JSON-LD. */
const V112_FAQ: GuideFaq[] = [
  {
    "q": "언론보도 내용은 확정된 사실인가요?",
    "a": "기사 발췌는 각 언론사 원문 인용이며, 계획·예정 사업은 확정이 아닙니다."
  },
  {
    "q": "7호선 청라연장선은 언제 개통하나요?",
    "a": "7호선 청라연장선은 건설 중 · 개통시기 미정입니다. 기사에 나온 교통 계획은 확정이 아닙니다."
  },
  {
    "q": "최신 분양 일정은 어디서 확인하나요?",
    "a": "분양 일정은 이 사이트 분양 일정 페이지에서 확인하실 수 있으며, 문의는 1833-3872로 해 주세요."
  }
];

export const Route = createFileRoute("/board/news_list")({
  component: NewsListPage,
  head: () => ({
    meta: [
      { title: tx("청라 아크원 푸르지오 언론보도 | 분양 관련 기사", META.news.title) },
      { name: "description", content: tx("청라 아크원 푸르지오 관련 언론보도 목록. 공급 일정·청라국제업무단지 개발 관련 기사를 언론사 원문 기준으로 정리했습니다.", META.news.desc) },
    ],
    links: canonicalLinks("/board/news_list"),
    scripts: isEnHost() ? [] : faqJsonLd(V112_FAQ, "/board/news_list"),
  }),
});

const PAGE_SIZE = 6;

function NewsListPage() {
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<NewsItem | null>(null);
  const pages = Math.ceil(NEWS.length / PAGE_SIZE);
  const items = useMemo(() => NEWS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [page]);

  return (
    <SiteShell path="/board/news_list">
      <div className="page_content">
        <section className="page_container">
          {/* SEO_PUSH 2026-10-06 P1-1: 페이지 고유 H1 (title 앞부분) */}
          <h1 className="page-h1">{tx("청라 아크원 푸르지오 언론보도", META.news.h1)}</h1>
          <p className="news-excerpt-note">{tx("기사 발췌는 각 언론사 원문 인용이며, 계획·예정 사업은 확정이 아닙니다(7호선 건설 중 · 개통시기 미정).", "Excerpts quote the original articles. Planned projects are not fixed (Line 7 opening date is not set).")}</p>
          <div className="news_list_type">
            <ul>
              {items.map((item) => (
                <li key={item.id}>
                  <button type="button" className="news-card" onClick={() => setSelected(item)}>
                    <div>
                      <span className="media">{item.media}</span>
                      <dl>
                        <dt>{item.title}</dt>
                      </dl>
                      <div className="news_content">
                        <p>{item.content}</p>
                      </div>
                    </div>
                    <div className="news_b">
                      <h2>VIEW</h2>
                      <span className="date">{item.date}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="news-pager">
            <button type="button" onClick={() => setPage(1)} disabled={page === 1} aria-label="첫페이지로">
              «
            </button>
            <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} aria-label="이전">
              ‹
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" className={n === page ? "is-on" : ""} onClick={() => setPage(n)}>
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              disabled={page === pages}
              aria-label="다음"
            >
              ›
            </button>
            <button type="button" onClick={() => setPage(pages)} disabled={page === pages} aria-label="마지막페이지로">
              »
            </button>
          </div>
          {isEnHost() ? null : <GuideDetail faq={V112_FAQ} />}
        </section>
      </div>
      {selected ? (
        <div className="modal-dim" onClick={() => setSelected(null)}>
          <div className="news-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="닫기">
              ×
            </button>
            <p className="media" style={{ color: "#003a35", fontWeight: 700 }}>
              {selected.media}
            </p>
            <h2>{selected.title}</h2>
            <p style={{ color: "#707070", marginBottom: 20 }}>{selected.date}</p>
            <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{selected.content}</p>
          </div>
        </div>
      ) : null}
    </SiteShell>
  );
}
