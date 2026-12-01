import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, ChevronLeft, ChevronRight, List, Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MathText } from "@/components/notebook/math-text";
import {
  notebookPages,
  type NotebookBlock,
  type NotebookPage,
  type TeachingStep,
} from "@/lib/notebook-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "كشكول التفاضل والتكامل | الاشتقاق الضمني والبارامتري" },
      {
        name: "description",
        content:
          "كشكول عربي تفاعلي للصف الثالث الثانوي: الدرس الأول: الاشتقاق الضمني والبارامتري، بشرح بالعامية وأمثلة متدرجة واختبار ذاتي بحلوله.",
      },
      { property: "og:title", content: "كشكول التفاضل والتكامل" },
      {
        property: "og:description",
        content: "شرح الاشتقاق الضمني والبارامتري في صفحات كشكول قابلة للطباعة.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: NotebookViewer,
});

function NotebookViewer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [contentsOpen, setContentsOpen] = useState(false);
  const activePage = notebookPages[activeIndex];

  if (!activePage) return null;

  const sections = [...new Set(notebookPages.map((page) => page.section))];
  const selectPage = (index: number) => {
    setActiveIndex(index);
    setContentsOpen(false);
  };

  return (
    <div className="notebook-app" dir="rtl">
      <header className="notebook-topbar print-hidden">
        <div className="notebook-brand">
          <span className="brand-mark" aria-hidden="true">
            <BookOpen />
          </span>
          <div>
            <p className="brand-name">كشكول التفاضل والتكامل</p>
            <p className="brand-meta">رياضيات بحتة · الصف الثالث الثانوي</p>
          </div>
        </div>
        <div className="topbar-actions">
          <Button
            type="button"
            variant="outline"
            className="print-action"
            onClick={() => window.print()}
            title="طباعة الكشكول أو حفظه PDF"
          >
            <Printer aria-hidden="true" />
            <span>اطبع / احفظ PDF</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="contents-toggle"
            onClick={() => setContentsOpen((open) => !open)}
            aria-label={contentsOpen ? "إخفاء الفهرس" : "فتح الفهرس"}
            aria-expanded={contentsOpen}
            title="الفهرس"
          >
            <List aria-hidden="true" />
          </Button>
        </div>
      </header>

      <div className="viewer-layout">
        <aside className={`contents-panel print-hidden ${contentsOpen ? "is-open" : ""}`}>
          <div className="contents-heading">
            <div>
              <span className="section-eyebrow">المحتويات</span>
              <h1>فهرس الكشكول</h1>
            </div>
            <span className="page-count">{notebookPages.length} صفحات</span>
          </div>
          <nav aria-label="فهرس صفحات الكشكول" className="contents-nav">
            {sections.map((section) => (
              <div className="contents-section" key={section}>
                <h2>{section}</h2>
                {notebookPages.map((page, index) =>
                  page.section === section ? (
                    <Button
                      key={page.id}
                      type="button"
                      variant={index === activeIndex ? "secondary" : "ghost"}
                      className={`contents-link ${index === activeIndex ? "is-active" : ""}`}
                      onClick={() => selectPage(index)}
                      aria-current={index === activeIndex ? "page" : undefined}
                    >
                      <span className="contents-number">{String(index + 1).padStart(2, "0")}</span>
                      <span>{page.label}</span>
                    </Button>
                  ) : null,
                )}
              </div>
            ))}
          </nav>
          <div className="contents-footnote">
            <span className="ink-dot" aria-hidden="true" />
            <span>ورق مربعات · مقاس A4</span>
          </div>
        </aside>

        <main className="notebook-main">
          <div className="reader-toolbar print-hidden">
            <div className="reader-location" aria-live="polite">
              <span className="reader-section">{activePage.section}</span>
              <span className="reader-divider" aria-hidden="true">
                /
              </span>
              <span>{activePage.label}</span>
            </div>
            <div className="reader-controls">
              <span className="reader-page-number">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(notebookPages.length).padStart(2, "0")}
              </span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setActiveIndex((current) => Math.max(0, current - 1))}
                disabled={activeIndex === 0}
                aria-label="الصفحة السابقة"
                title="الصفحة السابقة"
              >
                <ChevronRight aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() =>
                  setActiveIndex((current) => Math.min(notebookPages.length - 1, current + 1))
                }
                disabled={activeIndex === notebookPages.length - 1}
                aria-label="الصفحة التالية"
                title="الصفحة التالية"
              >
                <ChevronLeft aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="reader-stage">
            <PageSheet page={activePage} pageNumber={activeIndex + 1} />
          </div>
          <div className="reader-bottom print-hidden">
            <span>
              صفحة {activeIndex + 1} من {notebookPages.length}
            </span>
            <div className="bottom-navigation">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setActiveIndex((current) => Math.max(0, current - 1))}
                disabled={activeIndex === 0}
              >
                <ChevronRight aria-hidden="true" /> السابق
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() =>
                  setActiveIndex((current) => Math.min(notebookPages.length - 1, current + 1))
                }
                disabled={activeIndex === notebookPages.length - 1}
              >
                التالي <ChevronLeft aria-hidden="true" />
              </Button>
            </div>
          </div>
        </main>
      </div>

      <div className="print-pages" aria-hidden="true">
        {notebookPages.map((page, index) => (
          <PageSheet key={`print-${page.id}`} page={page} pageNumber={index + 1} />
        ))}
      </div>
    </div>
  );
}

function PageSheet({ page, pageNumber }: { page: NotebookPage; pageNumber: number }) {
  return (
    <article className={`notebook-sheet ${pageNumber === 1 ? "notebook-sheet--cover" : ""}`}>
      <div className="paper-content">
        <header className="sheet-heading">
          <div className="sheet-titlebar">
            <span className="titlebar-unit">{page.section}</span>
            <span className="titlebar-dot" aria-hidden="true" />
            <span className="titlebar-lesson">{page.label}</span>
            <span className="titlebar-dot" aria-hidden="true" />
            <span className="titlebar-page">صفحة {pageNumber.toLocaleString("ar-EG")}</span>
          </div>
          <h2>{page.title}</h2>
          {page.subtitle ? <p className="sheet-subtitle">{page.subtitle}</p> : null}
        </header>
        <div className="sheet-blocks">
          {page.blocks.map((block, index) => (
            <NotebookBlockView key={`${page.id}-${block.kind}-${index}`} block={block} />
          ))}
        </div>
        <footer className="sheet-footer">
          <span>كشكول التفاضل والتكامل · ٣ ثانوي</span>
          <span>بالراحة… خطوة خطوة</span>
        </footer>
      </div>
    </article>
  );
}

function FinalAnswer({ value }: { value: string }) {
  return (
    <p className="final-answer">
      <span className="final-answer__label">الناتج النهائي</span>
      <MathText value={value} className="final-answer__value" />
    </p>
  );
}

function NotebookBlockView({ block }: { block: NotebookBlock }) {
  if (block.kind === "rule") {
    return (
      <div className="rule-line">
        {block.title ? <span className="rule-line__title">{block.title}: </span> : null}
        <MathText value={block.text} />
      </div>
    );
  }

  if (block.kind === "formula-list") {
    return (
      <div className="formula-table">
        {block.title ? <h3 className="block-title">{block.title}</h3> : null}
        {block.rows.map((row) => (
          <div className="formula-row" key={`${row.label}-${row.formula}`}>
            <strong>{row.label}</strong>
            <MathText value={row.formula} className="formula-text" />
          </div>
        ))}
      </div>
    );
  }

  if (block.kind === "note") {
    return (
      <p className={`margin-note margin-note--${block.tone}`}>
        <span className="margin-note__icon" aria-hidden="true">
          {block.tone === "trick" ? "★" : "📎"}
        </span>
        <span>
          <strong className="margin-note__title">{block.title}: </strong>
          <MathText value={block.text} />
        </span>
      </p>
    );
  }

  if (block.kind === "example") {
    const split = block.methods.length === 2;
    return (
      <section className="example-block">
        <div className="example-heading">
          <span className="example-number">
            {block.number === 0 ? "تمهيد" : `مثال ${block.number.toLocaleString("ar-EG")}`}
          </span>
          <span className="example-title">{block.title}</span>
          <span className="example-level">{block.level}</span>
        </div>
        <div className="problem-line">
          <MathText value={block.problem} />
        </div>
        <div className={`methods ${split ? "methods--split" : ""}`}>
          {block.methods.map((method) => (
            <div className="worked-method" key={method.label}>
              <h4>{method.label}</h4>
              <TeachingSteps steps={method.steps} />
            </div>
          ))}
        </div>
        <FinalAnswer value={block.answer} />
      </section>
    );
  }

  if (block.kind === "exercise-list") {
    return (
      <ol className="exercise-list">
        {block.items.map((item) => (
          <li key={item.number}>
            <span className="exercise-number">{item.number.toLocaleString("ar-EG")}</span>
            <MathText value={item.problem} />
            <span className="answer-writing-line" aria-hidden="true" />
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className="solution-list">
      {block.items.map((item) => (
        <section className="solution-item" key={item.number}>
          <div className="solution-heading">
            <span className="example-number">سؤال {item.number.toLocaleString("ar-EG")}</span>
            <MathText value={item.problem} className="solution-problem" />
          </div>
          <TeachingSteps steps={item.steps} />
          <FinalAnswer value={item.answer} />
        </section>
      ))}
    </div>
  );
}

function TeachingSteps({ steps }: { steps: TeachingStep[] }) {
  return (
    <ol className="teaching-steps">
      {steps.map((step, index) => (
        <li className={`teaching-step teaching-step--${step.kind}`} key={`${step.kind}-${index}`}>
          <span className="step-number" aria-label={`خطوة ${index + 1}`}>
            {(index + 1).toLocaleString("ar-EG")}
          </span>
          {step.kind === "formula" ? (
            <span className="step-body">
              <MathText value={step.value} className="worked-formula" />
              {step.side ? <span className="side-op">{step.side}</span> : null}
            </span>
          ) : (
            <span className="step-body worked-copy">
              <MathText value={step.text} />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
