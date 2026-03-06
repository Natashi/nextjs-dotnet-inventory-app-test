import { metadata } from "../layout";
import Image from "next/image";
import HeaderRight from "./headerRight";

export default function Header() {
	return (
		<header className="w-full h-16 px-6 bg-secondary border-b flex items-center justify-between">
			<div className="flex items-center gap-4">
				<Image
					className="dark:invert"
					src="/next.svg"
					alt="Logo"
					width={100}
					height={20}
					priority
				/>
				
				<h1 className="text-xl font-semibold leading-5 text-slate-800">
					{metadata.title as string}
				</h1>
			</div>
			
			<HeaderRight />
		</header>
	);
}