import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, ChevronLeft, ChevronRight, List, Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  notebookPages,
  type NotebookBlock,
  type NotebookPage,
  type TeachingStep,
} from "@/lib/notebook-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "كشكول التفاضل والتكامل | مراجعة واشتقاق الدوال المثلثية" },
      {
        name: "description",
        content:
          "كشكول عربي تفاعلي للصف الثالث الثانوي: مراجعة تراكمية في حساب المثلثات والتفاضل، وشرح اشتقاق الدوال المثلثية مع أمثلة واختبار ذاتي.",
      },
      { property: "og:title", content: "كشكول التفاضل والتكامل" },
      {
        property: "og:description",
        content: "مراجعة تراكمية وشرح اشتقاق الدوال المثلثية في صفحات مدرسية قابلة للطباعة.",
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
              <span className="reader-divider" aria-hidden="true">/</span>
              <span>{activePage.label}</span>
            </div>
            <div className="reader-controls">
              <span className="reader-page-number">
                {String(activeIndex + 1).padStart(2, "0")} / {String(notebookPages.length).padStart(2, "0")}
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
                onClick={() => setActiveIndex((current) => Math.min(notebookPages.length - 1, current + 1))}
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
            <span>صفحة {activeIndex + 1} من {notebookPages.length}</span>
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
                onClick={() => setActiveIndex((current) => Math.min(notebookPages.length - 1, current + 1))}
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
          <div className="sheet-topline">
            <span>كشكول المراجعة والشرح</span>
            <span>٣ ثانوي · {String(pageNumber).padStart(2, "0")}</span>
          </div>
          <p className="sheet-section">{page.section}</p>
          <h2>{page.title}</h2>
          {page.subtitle ? <p className="sheet-subtitle">{page.subtitle}</p> : null}
        </header>
        <div className="sheet-blocks">
          {page.blocks.map((block, index) => (
            <NotebookBlockView key={`${page.id}-${block.kind}-${index}`} block={block} />
          ))}
        </div>
        <footer className="sheet-footer">
          <span>بالراحة… خطوة خطوة</span>
          <span>مراجعة + فهم + تدريب</span>
        </footer>
      </div>
    </article>
  );
}

function NotebookBlockView({ block }: { block: NotebookBlock }) {
  if (block.kind === "text") {
    return <p className="notebook-paragraph">{block.text}</p>;
  }

  if (block.kind === "formula-list") {
    return (
      <div className="formula-table">
        {block.rows.map((row) => (
          <div className="formula-row" key={`${row.label}-${row.formula}`}>
            <strong>{row.label}</strong>
            <span className="formula-text" dir="ltr">{row.formula}</span>
          </div>
        ))}
      </div>
    );
  }

  if (block.kind === "note") {
    return (
      <aside className={`sticky-note sticky-note--${block.tone}`}>
        <h3>{block.title}</h3>
        <p>{block.text}</p>
      </aside>
    );
  }

  if (block.kind === "example") {
    return (
      <section className="example-block">
        <div className="example-heading">
          <span className="example-number">مثال {block.number}</span>
          <span className="example-level">{block.level}</span>
        </div>
        <h3>{block.title}</h3>
        <div className="problem-line" dir="ltr">{block.problem}</div>
        {block.methods.map((method) => (
          <div className="worked-method" key={method.label}>
            <h4>{method.label}</h4>
            <TeachingSteps steps={method.steps} />
          </div>
        ))}
      </section>
    );
  }

  if (block.kind === "exercise-list") {
    return (
      <ol className="exercise-list">
        {block.items.map((item) => (
          <li key={item.number}>
            <span className="exercise-number">{item.number}</span>
            <span>{item.problem}</span>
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
            <span>سؤال {item.number}</span>
            <span className="problem-line" dir="ltr">{item.problem}</span>
          </div>
          <TeachingSteps steps={item.steps} />
          <p className="answer-line">
            <span>الناتج</span>
            <strong dir="ltr">{item.answer}</strong>
          </p>
        </section>
      ))}
    </div>
  );
}

function TeachingSteps({ steps }: { steps: TeachingStep[] }) {
  return (
    <div className="teaching-steps">
      {steps.map((step, index) =>
        step.kind === "formula" ? (
          <p className="worked-formula" dir="ltr" key={`formula-${index}`}>{step.value}</p>
        ) : (
          <p className="worked-copy" key={`text-${index}`}>{step.text}</p>
        ),
      )}
    </div>
  );
}
