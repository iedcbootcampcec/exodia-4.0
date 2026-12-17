import Image from "next/image";
import { brochureDocument } from "@/app/content/brochure";
import styles from "./BrochureCallout.module.css";

export default function BrochureCallout() {
  return (
    <aside className={styles.section} aria-labelledby="brochure-callout-title">
      <div className={styles.inner}>
        <div className={styles.card}>
          <span className={styles.coverFrame} aria-hidden="true">
            <Image
              className={styles.coverImage}
              src="/images/brochure/cover.webp"
              alt=""
              width={112}
              height={158}
              loading="lazy"
              unoptimized
            />
          </span>

          <div className={styles.head}>
            <h2 className={styles.title} id="brochure-callout-title">
              Student <span>brochure.</span>
            </h2>
            <span className={styles.meta}>
              10 pages · {brochureDocument.sizeLabel} PDF
            </span>
          </div>

          <p className={styles.description}>
            Event overview, three technical stacks, past highlights, and
            coordinator contacts.
          </p>

          <a
            className={styles.cta}
            href={brochureDocument.href}
            download={brochureDocument.filename}
          >
            <span className={styles.ctaLabel}>Download brochure</span>
            <span className={styles.ctaDisc} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4" />
              </svg>
              <svg className={styles.arrowCopy} viewBox="0 0 24 24" fill="none">
                <path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </aside>
  );
}
