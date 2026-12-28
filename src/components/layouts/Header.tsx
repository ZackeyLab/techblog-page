import Link from "next/link";

export default function Header() {
    return (
        <header className="sticky top-0 z-30 bg-primary text-surface border-b border-border">
            <div className="max-w-7xl mx-auto h-16 px-4 flex items-center">
                <Link href="/" className="text-xl font-bold">
                    TemplatePage
                </Link>
            </div>
        </header>
    );
}