import { SignupConfirmation } from "@/components/account-forms";
import { PublicSite } from "@/components/public-site";
export const metadata = { robots: { index: false, follow: false } };
export default function ConfirmSignupPage() { return <PublicSite current="account"><div className="mx-auto w-full max-w-md px-4 pb-16 pt-8"><SignupConfirmation siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""} /></div></PublicSite>; }
