import styles from "./Quote.module.css";
import QuoteDecor from "./QuoteDecor";
import QuoteLine from "./QuoteLine";

type QuoteProps = {
  text: string;
  source: string;
  variant?: "default" | "history";
};

export default function Quote({
  text,
  source,
  variant = "default",
}: QuoteProps) {
  return (
    <blockquote
      className={`${styles.quote} ${variant === "history" ? styles.history : ""}`}
    >
      <div className={styles.quoteContent}>
        <QuoteDecor className={styles.decor} />

        <p className={styles.text}>{text}</p>
      </div>

      <QuoteLine className={styles.line} />

      <cite className={styles.source}>{source}</cite>
    </blockquote>
  );
}
