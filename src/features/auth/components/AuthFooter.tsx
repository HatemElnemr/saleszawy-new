import Link from "next/link";

export function AuthFooter() {
  return (
    <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-muted-foreground relative z-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
      <div>
        جميع الحقوق محفوظة &copy; 2026 سيلزواي (Saleszawy).
      </div>
      <div className="flex items-center gap-4 text-[11px]">
        <Link href="/" className="hover:text-heading transition-colors">
          الرئيسية
        </Link>
        <Link href="/blog" className="hover:text-heading transition-colors">
          المدونة
        </Link>
        <Link href="/docs" className="hover:text-heading transition-colors">
          التوثيق
        </Link>
      </div>
    </footer>
  );
}
