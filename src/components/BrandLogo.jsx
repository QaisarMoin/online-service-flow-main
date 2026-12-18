import { Building2 } from "lucide-react";

/**
 * Shared brand logo component for Online Kendra.
 * Ready to display a custom logo image once provided.
 */
export function BrandLogo({ className = "w-9 h-9 sm:w-10 sm:h-10", iconClassName = "w-5 h-5" }) {
  return (
    <div
      className={`${className} bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-[0_4px_14px_-2px_rgba(37,99,235,0.3)] shrink-0`}
    >
      <Building2 className={`${iconClassName} text-white`} />
    </div>
  );
}
