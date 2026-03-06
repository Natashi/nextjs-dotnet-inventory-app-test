import type { Metadata } from "next";
import "./globals.css";
import Header from "./_header/header";
import { Toaster } from "sonner";

export const metadata: Metadata = {
	title: "Inventory App",
	description: "My crumbling state of mind",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className="antialiased">
				<div className="h-16 border-b shadow-md">
					<Header />
				</div>
				
				<div className="h-[calc(100dvh-4rem)] overflow-auto bg-background p-6">
					{children}
				</div>
				
				<Toaster />
			</body>
		</html>
	);
}
