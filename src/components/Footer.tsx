export default function Footer() {
  return (
    <footer className="border-t border-border py-6 px-6">
      <div className="max-w-[1080px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-[16px] h-[16px] bg-accent rounded flex items-center justify-center">
            <span className="text-white text-[8px] font-bold leading-none">K</span>
          </div>
          <span className="text-[13px] font-semibold tracking-[-0.01em]">KeyRouter</span>
        </div>
        <div className="flex items-center gap-5 text-[12px] text-muted font-medium">
          <a href="#features" className="hover:text-foreground transition-colors duration-150">Features</a>
          <a href="#how-it-works" className="hover:text-foreground transition-colors duration-150">How it works</a>
          <a
            href="https://github.com/javesjamwa-boop/keyrouter"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors duration-150"
          >
            GitHub
          </a>
        </div>
        <p className="text-[11px] text-muted/40">&copy; 2025 KeyRouter</p>
      </div>
    </footer>
  );
}
