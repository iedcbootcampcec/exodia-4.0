import Image from "next/image";
import type { CSSProperties } from "react";
import { exodiaMarkPath } from "@/app/content/brand-mark";
import { organizers } from "@/app/content/organizers";
import { formatRupees, yearLabels } from "@/app/lib/registration";
import { createTicketQr } from "@/app/lib/ticket-qr";
import type { TicketPassProps } from "./TicketPass.types";
import styles from "./TicketPass.module.css";

export default function TicketPass({
  ticket,
  exportImage = false,
}: TicketPassProps) {
  const qr = createTicketQr(ticket.reference);
  const forumOrder = [organizers[1], organizers[0], organizers[2]];
  const nameStyle = {
    "--name-size":
      ticket.name.length > 65
        ? "1.75cqi"
        : ticket.name.length > 45
          ? "2.2cqi"
          : ticket.name.length > 26
            ? "2.75cqi"
            : "3.4cqi",
    "--college-size": ticket.college.length > 80 ? "0.85cqi" : "1.05cqi",
  } as CSSProperties;

  return (
    <div className={styles.frame}>
      <article
        className={styles.ticket}
        aria-label={`Exodia student pass for ${ticket.name}`}
      >
        <Image
          className={styles.artwork}
          src="/images/ticket/ticket-artwork.png"
          alt=""
          width={2001}
          height={786}
          unoptimized
          loading={exportImage ? "lazy" : "eager"}
          draggable={false}
          aria-hidden="true"
        />
        <div className={styles.main}>
          <Image
            className={styles.moon}
            src="/images/ticket/ticket-moon.svg"
            alt=""
            width={346}
            height={346}
            unoptimized
            loading={exportImage ? "lazy" : "eager"}
            draggable={false}
            aria-hidden="true"
          />
          <header className={styles.header}>
            <div className={styles.wordmark}>
              <Image
                src="/brand/exodia-title.svg"
                alt="Exodia 4.0"
                width={5312}
                height={679}
                unoptimized
                loading="eager"
              />
            </div>
            <p className={styles.eventType}>
              All Kerala Technical Learning Gala
            </p>
          </header>
          <div className={styles.identity} style={nameStyle}>
            <span className={styles.eyebrow}>
              Participant pass · Day 1 + Day 2
            </span>
            <h2>{ticket.name}</h2>
            <p>
              {ticket.college}
              <span className={styles.year}>{yearLabels[ticket.year]}</span>
            </p>
          </div>
          <footer className={styles.footer}>
            <div className={styles.details}>
              <div className={styles.stack}>
                <span className={styles.eyebrow}>Your learning stack</span>
                <strong>{ticket.stackTitle}</strong>
              </div>
              <div className={styles.payment}>
                <span className={styles.eyebrow}>Payment verified</span>
                <strong>{formatRupees(ticket.amount)}</strong>
              </div>
            </div>
          </footer>
          <section className={styles.forums} aria-label="Organised by">
            <span>Organised by</span>
            <div className={styles.forumLogos}>
              {forumOrder.map((forum) => (
                <Image
                  key={forum.id}
                  src={forum.logo}
                  alt={forum.name}
                  width={forum.width}
                  height={forum.height}
                  unoptimized
                  loading={exportImage ? "lazy" : "eager"}
                />
              ))}
            </div>
          </section>
        </div>
        <aside className={styles.stub} aria-label="Admission details">
          <span className={styles.admit}>Admit one · Both days</span>
          <div className={styles.scan}>
            <svg
              className={styles.qr}
              viewBox={`0 0 ${qr.size} ${qr.size}`}
              role="img"
              aria-label={`Admission QR code: ${ticket.reference}`}
              shapeRendering="geometricPrecision"
            >
              <g fill="currentColor">
                <path d={qr.cells} />
                {qr.finders.map((path) => (
                  <path key={path} d={path} fillRule="evenodd" />
                ))}
              </g>
              <circle
                cx={qr.center}
                cy={qr.center}
                r={qr.badgeRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth={0.18}
              />
              <svg
                x={qr.center - qr.logoSize / 2}
                y={qr.center - qr.logoSize / 2}
                width={qr.logoSize}
                height={qr.logoSize}
                viewBox="0 0 346 346"
              >
                <path d={exodiaMarkPath} fill="currentColor" />
              </svg>
            </svg>
            <span>Scan each day · Same QR</span>
          </div>
          <div className={styles.reference}>
            <span>Registration</span>
            <strong>
              {ticket.reference.slice(0, 4)}
              <wbr />
              {ticket.reference.slice(4, 12)}
              <wbr />
              {ticket.reference.slice(12)}
            </strong>
          </div>
        </aside>
      </article>
    </div>
  );
}
