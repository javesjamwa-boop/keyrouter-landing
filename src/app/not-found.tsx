import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="w-8 h-8 bg-accent rounded flex items-center justify-center mb-6">
        <span className="text-white text-sm font-bold">K</span>
      </div>
      <h1 className="text-[48px] font-bold tracking-[-0.04em]">404</h1>
      <p className="text-muted text-[15px] mt-2 mb-6">
        This page doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="text-[14px] font-semibold bg-accent text-white px-5 py-[10px] rounded-[6px] hover:bg-accent-hover transition-colors duration-150"
      >
        Back to home
      </Link>
    </div>
  );
}
