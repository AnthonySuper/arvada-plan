import Script from "next/script";
import { EVERYACTION_FORM_ID, SIGNUP_URL } from "@/data/site";
import styles from "./styles.module.css";

export default function Join() {
  return (
    <section className={styles.container} aria-labelledby="join-heading">
      <div className={styles.content}>
        <h2 id="join-heading">Help shape Arvada&apos;s next decade</h2>
        <p>
          Join YIMBY Arvada to hear when the comprehensive plan is up for public comment and how you
          can make your voice heard.
        </p>

        <div className={styles.card}>
          {/*
           * EveryAction's script finds this div and fills it with the form. Leave it empty:
           * React must not render children here, or it will fight the script over the DOM.
           */}
          <div
            className="ngp-form"
            data-form-url={`https://secure.ngpvan.com/v1/Forms/${EVERYACTION_FORM_ID}`}
            data-fastaction-endpoint="https://fastaction.ngpvan.com"
            data-inline-errors="true"
            data-fastaction-nologin="true"
            data-databag-endpoint="https://profile.ngpvan.com"
            data-databag="everybody"
            data-mobile-autofocus="false"
          />
          <p className={styles.fallback}>
            Form not loading? <a href={SIGNUP_URL}>Sign up on EveryAction instead.</a>
          </p>
        </div>
      </div>

      <Script
        src="https://static.everyaction.com/ea-actiontag/at.js"
        crossOrigin="anonymous"
        strategy="lazyOnload"
      />
    </section>
  );
}
