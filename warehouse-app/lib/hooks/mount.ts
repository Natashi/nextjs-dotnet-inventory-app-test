import { useState, useEffect } from "react";

export function useIsMounted() {
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		const timer = window.setTimeout(() => {
			setIsMounted(true);
		}, 0);

		return () => {
			window.clearTimeout(timer);
		};
	}, []);
	
	return isMounted;
}