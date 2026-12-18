import { PRIVACY_URL } from "@/app/lib/campaign-data";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <small>
          © {new Date().getFullYear()} InnerSPARC Realty Corporation · All rights reserved.
          ·{" "}
          <a href={PRIVACY_URL}>Privacy Notice</a>
        </small>
      </div>
    </footer>
  );
}