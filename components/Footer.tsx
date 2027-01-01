import type { SiteSettings } from "@/lib/settingsTypes";
import { SocialIcons } from "./SocialIcons";

type FooterProps = {
  siteName: string;
  social: SiteSettings["social"];
};

export function Footer({ siteName, social }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 shadow text-gray-200 py-8 mt-auto">
      <div className="container mx-auto text-center px-4">
        <div className="mb-6">
          <p className="text-sm text-gray-400">Follow us on:</p>
          <SocialIcons social={social} size="footer" className="justify-center mt-2" />
        </div>
        <p className="text-sm text-gray-500" suppressHydrationWarning>
          &copy; {year} {siteName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
