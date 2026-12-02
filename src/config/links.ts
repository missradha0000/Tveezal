export const FORMSUBMIT_SUPPORT_EMAIL = "tveezal+support@gmail.com";
export const FORMSUBMIT_AJAX_ENDPOINT =
  "https://formsubmit.co/ajax/tveezal+support@gmail.com";

export const OFFICIAL_CONTACT_EMAIL = "Tveezal@gmail.com";
export const OFFICIAL_PAYPAL_URL = "https://paypal.me/kmwtrahul";
export const OFFICIAL_UPI_ID = "support@tveezal";

export const OFFICIAL_LINKS = {
  supportFormEmail: FORMSUBMIT_SUPPORT_EMAIL,
  formsubmitAjaxUrl: FORMSUBMIT_AJAX_ENDPOINT,
  contactEmail: OFFICIAL_CONTACT_EMAIL,
  paypal: OFFICIAL_PAYPAL_URL,
  upiId: OFFICIAL_UPI_ID,
  telegram: "https://t.me/tveezalofficial",
  whatsapp: "https://whatsapp.com/channel/0029Vb8nVyw1SWt4dryhS13o",
  youtube: "https://www.youtube.com/@Tveezal",
  x: "https://x.com/tveezal?s=20",
  instagram: "https://instagram.com/tveezal",
  facebook: "https://www.facebook.com/profile.php?id=61596772184892",
} as const;

export interface FormsubmitAjaxPayload {
  _subject: string;
  _captcha?: string;
  _template?: string;
  [key: string]: string | number | undefined;
}

/**
 * Sends form data via POST to Formsubmit.co AJAX API
 * (`https://formsubmit.co/ajax/tveezal+support@gmail.com`)
 * with `Content-Type: application/json` and `Accept: application/json`.
 */
export async function submitViaFormsubmitAjax(
  payload: FormsubmitAjaxPayload
): Promise<{ ok: boolean; message?: string }> {
  const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _captcha: "false",
      _template: "table",
      ...payload,
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to submit form right now. Please try again."
    );
  }

  return {
    ok: true,
    message: data?.message || "Submitted successfully.",
  };
}
