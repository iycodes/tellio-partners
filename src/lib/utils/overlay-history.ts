let openOverlayStack: string[] = [];
let pendingProgrammaticPops = 0;
let suppressCurrentPopstate = false;
let claimedPopstateOwner: string | null = null;

export function claimCurrentPopstate(ownerId: string) {
	claimedPopstateOwner = ownerId;
	setTimeout(() => {
		if (claimedPopstateOwner === ownerId) {
			claimedPopstateOwner = null;
		}
	}, 0);
}

export function isCurrentPopstateClaimedByOther(ownerId: string) {
	return claimedPopstateOwner !== null && claimedPopstateOwner !== ownerId;
}

export function pushOverlay(id: string) {
	if (!openOverlayStack.includes(id)) {
		openOverlayStack = [...openOverlayStack, id];
	}
}

export function removeOverlay(id: string) {
	openOverlayStack = openOverlayStack.filter((overlayId) => overlayId !== id);
}

export function topOverlay() {
	return openOverlayStack.at(-1) ?? null;
}

export function scheduleProgrammaticPop() {
	pendingProgrammaticPops += 1;
}

export function shouldIgnoreOverlayPopstate() {
	if (suppressCurrentPopstate) {
		return true;
	}

	if (pendingProgrammaticPops > 0) {
		pendingProgrammaticPops = Math.max(0, pendingProgrammaticPops - 1);
		suppressCurrentPopstate = true;
		setTimeout(() => {
			suppressCurrentPopstate = false;
		}, 0);
		return true;
	}

	return false;
}
