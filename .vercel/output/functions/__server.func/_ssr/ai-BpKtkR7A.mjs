import { i as __toESM } from "../_runtime.mjs";
import { K as isRedirect, S as useRouter, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { o as validateProductWebDatasetRequest, s as validateProductWebResearchRequest } from "./web-research-CQRkJ8ic.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-BpKtkR7A.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function readAsk(input) {
	if (!input || typeof input !== "object") throw new Error("Invalid request");
	const record = input;
	const question = typeof record.question === "string" ? record.question.trim() : "";
	const evidence = typeof record.evidence === "string" ? record.evidence.trim() : "";
	const history = typeof record.history === "string" ? record.history.trim() : "";
	if (question.length < 2 || question.length > 600) throw new Error("Ask a question between 2 and 600 characters.");
	if (evidence.length < 2 || evidence.length > 14e3) throw new Error("Research context is missing or too large.");
	if (history.length > 4e3) throw new Error("Conversation context is too long.");
	return {
		question,
		evidence,
		history
	};
}
var askMarketAi = createServerFn({ method: "POST" }).validator(readAsk).handler(createSsrRpc("130723ba9dd5bf7415404771f290cae717a642eff72e784fea53fa454524d5c1"));
var researchProductsOnWeb = createServerFn({ method: "POST" }).validator(validateProductWebResearchRequest).handler(createSsrRpc("aa849edbda1472eba758b89d8bbd9c5e1a8dcfbc8c53cf3a8683498f8e6a8e9f"));
var collectMarketResearchOnWeb = createServerFn({ method: "POST" }).validator(validateProductWebDatasetRequest).handler(createSsrRpc("78cbd0d9240f2ab402a1a15cc082b67adb979b88eb50457a73d1c6d02545ab8e"));
var fetchUsdRates = createServerFn({ method: "POST" }).handler(createSsrRpc("dd52db9e1f0451ea72ce750bac0e2cc603710939862af015224cb128209fcd20"));
//#endregion
export { useServerFn as a, researchProductsOnWeb as i, collectMarketResearchOnWeb as n, fetchUsdRates as r, askMarketAi as t };
