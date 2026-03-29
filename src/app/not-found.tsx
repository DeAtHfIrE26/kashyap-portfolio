import Link from "next/link";
import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-xl rounded-2xl border border-[var(--b-mid)] bg-elevated p-6 font-mono text-sm">
        <p>$ cd /page-you-wanted</p>
        <p className="mt-2 text-warning">Error: No such page exists</p>
        <p className="mt-2 text-t-secondary">→ Run: cd /home to go back</p>
        <div className="mt-5">
          <Link href="/">
            <MagneticButton>Go Home</MagneticButton>
          </Link>
        </div>
      </div>
    </main>
  );
}
