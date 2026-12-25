import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { tx } from "@/lib/seo-host";
import { EN_LEGEND } from "@/lib/i18n/en";

export type GuideRow = { label: string; value: ReactNode; status?: string };
export type GuideFaq = { q: string; a: string };
export type GuideLink = { to: string; label: string };
export type GuideSource = { label: string; href?: string; date: string };

/** 페이지 상단 요약 답변 (3~5문장). */
export function GuideAnswer({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="seo-guide seo-guide-answer" aria-label={title}>
      <h1 className="seo-guide__title">{title}</h1>
      <div className="seo-guide__answer">{children}</div>
    </section>
  );
}

export const STATUS_LEGEND =
  "상태 표기: 공개값 = 사업주체가 공개한 계획 수치(인·허가 과정에서 변경될 수 있음) · 확정 = 완료·공표된 사항 · 예정 = 일정이 안내되었으나 변경될 수 있음 · 미정 = 아직 정해지지 않음 · 분양 자료 기준 = 분양 상담 자료 기준 수치(입주자모집공고에서 변경될 수 있음)";

/** 사실 표 + 고객 Q&A + 관련 링크 + 출처·기준일. */
export function GuideDetail({
  tableTitle,
  rows,
  columns = ["항목", "내용", "상태"],
  faq,
  links,
  sources,
  children,
}: {
  tableTitle?: string;
  rows?: GuideRow[];
  columns?: [string, string, string];
  faq?: GuideFaq[];
  links?: GuideLink[];
  sources?: GuideSource[];
  children?: ReactNode;
}) {
  return (
    <section className="seo-guide seo-guide-detail">
      {rows && rows.length > 0 ? (
        <>
          {tableTitle ? <h2 className="seo-guide__subtitle">{tableTitle}</h2> : null}
          <div className="seo-guide__table_wrap">
            <table className="seo-guide__table">
              <thead>
                <tr>
                  <th scope="col">{columns[0]}</th>
                  <th scope="col">{columns[1]}</th>
                  <th scope="col">{columns[2]}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td data-label={columns[1]}>{row.value}</td>
                    <td data-label={columns[2]}>{row.status ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="seo-guide__legend">{tx(STATUS_LEGEND, EN_LEGEND)}</p>
        </>
      ) : null}
      {children}
      {faq && faq.length > 0 ? (
        <>
          <h2 className="seo-guide__subtitle">{tx("자주 묻는 질문", "Questions")}</h2>
          <div className="seo-guide__faq">
            {faq.map((item) => (
              <div key={item.q}>
                <h3>Q. {item.q}</h3>
                <p>A. {item.a}</p>
              </div>
            ))}
          </div>
        </>
      ) : null}
      {links && links.length > 0 ? (
        <>
          <h2 className="seo-guide__subtitle">{tx("함께 보면 좋은 안내", "Related pages")}</h2>
          <ul className="seo-guide__links">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {sources && sources.length > 0 ? (
        <div className="seo-guide__sources">
          <strong>{tx("출처·기준일", "Sources and date")}</strong>
          <ul>
            {sources.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ) : (
                  s.label
                )}{" "}
                ({tx("기준일", "as of")} {s.date})
              </li>
            ))}
          </ul>
          <p>{tx("계약 전 입주자모집공고 등 사업주체 공고를 반드시 확인하시기 바랍니다.", "Before you sign check the recruitment notice and other notices from the project entity.")}</p>
        </div>
      ) : null}
    </section>
  );
}
