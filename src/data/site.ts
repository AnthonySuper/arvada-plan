/** Site-wide details used in <head> metadata and the link-preview image. */

/** Where the site is deployed. Link previews need absolute URLs, so keep this accurate. */
export const SITE_URL = "https://arvadaplan.com";

export const SITE_NAME = "YIMBY Arvada";

export const SITE_TITLE = "YIMBY Arvada | Our Comprehensive Plan Vision";

export const SITE_DESCRIPTION =
  "Explore YIMBY Arvada's advocacy, priorities, and vision for the new comprehensive plan: housing abundance, walkable neighborhoods, and vibrant communities.";

/** Headline on the link-preview image. */
export const PREVIEW_HEADLINE = "Arvada is planning for the next decade";

/**
 * The "Subscribe to YIMBY Arvada" sign-up form in EveryAction (a published Signup Form owned
 * by the chapter). The Join section embeds it; SIGNUP_URL is its hosted page, used as a
 * fallback link if the embed can't load.
 */
export const EVERYACTION_FORM_ID = "h66UF0bvg0y2jONvqyFamw2";
export const SIGNUP_URL = `https://secure.ngpvan.com/${EVERYACTION_FORM_ID}`;
