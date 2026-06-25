// moves the element to document.body (or another target)
export function portal(node: HTMLElement, target: HTMLElement | string = document.body) {
	const targetEl =
		typeof target === 'string' ? (document.querySelector(target) as HTMLElement | null) : target;

	const host = targetEl ?? document.body;
	host.appendChild(node);

	return {
		destroy() {
			if (node.parentNode === host) host.removeChild(node);
		}
	};
}
