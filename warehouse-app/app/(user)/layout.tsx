import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function UserLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
	return (
		<div className="w-full">
			<div className="mb-4">
				<Button size="sm" asChild>
					<Link href="/">
						<ArrowLeft className="size-3" />
						Back
					</Link>
				</Button>
			</div>
			
			<div className="w-full p-4 bg-card rounded-md shadow-md">
				{children}
			</div>
		</div>
	);
}