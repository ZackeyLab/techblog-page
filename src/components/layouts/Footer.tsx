import Image from "next/image";

export default function Footer() {
    return (
        <footer className="bg-surface border-t border-border">
            <div className="max-w-7xl mx-auto p-4 flex justify-between items-center">
                <Image
                    src="/images/logo.png"
                    alt="logo"
                    width={100}
                    height={12}
                />
                <span className="text-sm">
                    © {new Date().getFullYear()} ZackeyLab
                </span>
            </div>
        </footer>
    );
}