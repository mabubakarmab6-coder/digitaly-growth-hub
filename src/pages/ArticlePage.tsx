import {
  Crumbs,
  CtaStrip,
  DataTable,
  FaqList,
  LinkCards,
  Photo,
  Rich,
  Section,
  SiteLink,
} from "@/components/site/parts";
import { articleBySlug, type Article, type ArticleBlock } from "@/data/articles";
import { plainText } from "@/lib/rich-text";

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );

const anchor = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function blockText(block: ArticleBlock) {
  if (block.type === "list") return block.items.join(" ");
  if (block.type === "table") return [block.head, ...block.rows].flat().join(" ");
  return block.text;
}

function readingMinutes(article: Article) {
  const answers = (article.faqs ?? []).map((faq) => `${faq.question} ${faq.answer}`);
  const text = plainText([...article.blocks.map(blockText), ...answers].join(" "));
  return Math.max(2, Math.round(text.split(/\s+/).length / 220));
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "heading":
      return <h2 id={anchor(block.text)}>{block.text}</h2>;
    case "subheading":
      return <h3>{block.text}</h3>;
    case "text":
      return (
        <p>
          <Rich>{block.text}</Rich>
        </p>
      );
    case "note":
      return (
        <div className="note vis">
          <span className="lab">The short version</span>
          <span className="hand">{block.text}</span>
        </div>
      );
    case "table":
      return <DataTable stack head={block.head} rows={block.rows} />;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>
              <Rich>{item}</Rich>
            </li>
          ))}
        </List>
      );
    }
  }
}

const FAQ_HEADING = "Common questions";

export function ArticlePage({ article }: { article: Article }) {
  const headings = article.blocks.flatMap((block) =>
    block.type === "heading" ? [block.text] : [],
  );
  if (article.faqs) headings.push(FAQ_HEADING);
  const related = article.related.flatMap((slug) => {
    const item = articleBySlug[slug];
    return item ? [{ title: item.shortTitle, text: item.teaser, href: `/insights/${slug}` }] : [];
  });
  return (
    <>
      <Section tone="mist" top>
        <Crumbs trail={[{ label: "Insights", href: "/insights" }]} current={article.crumb} />
        <div className="two">
          <div>
            <h1 className="ph1 article-title">{article.title}</h1>
            <p className="lead">{article.lead}</p>
            <p className="tag">
              By{" "}
              <SiteLink href="/founder" rel="author">
                M. Abubakar
              </SiteLink>
              . Published <time dateTime={article.published}>{formatDate(article.published)}</time>.
              Updated <time dateTime={article.modified}>{formatDate(article.modified)}</time>.{" "}
              {readingMinutes(article)} min read
            </p>
          </div>
          <Photo name={article.image} alt={article.imageAlt} ratio="4 / 3" priority />
        </div>
      </Section>
      <Section>
        <div className="side rd">
          <nav className="tocn" aria-label="In this guide">
            <p className="toc-title">In this guide</p>
            <ul className="toc">
              {headings.map((heading) => (
                <li key={heading}>
                  <a href={`#${anchor(heading)}`}>{heading}</a>
                </li>
              ))}
            </ul>
          </nav>
          <article className="read">
            {article.blocks.map((block, index) => (
              <Block key={index} block={block} />
            ))}
            {article.faqs ? (
              <>
                <h2 id={anchor(FAQ_HEADING)}>{FAQ_HEADING}</h2>
                <FaqList items={article.faqs} firstOpen={false} />
              </>
            ) : null}
          </article>
        </div>
      </Section>
      <Section tone="mist">
        <h2 className="h2 spaced">Read next</h2>
        <LinkCards items={related} />
      </Section>
      <CtaStrip title={article.ask.title} line={article.ask.text} cta={article.ask.cta} />
    </>
  );
}
