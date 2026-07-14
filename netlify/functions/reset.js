import { getStore } from "@netlify/blobs";

export default async (req) => {
	const isLocal =
		req.headers.get("host")?.includes("localhost") ||
		req.headers.get("x-forwarded-host")?.includes("localhost");

	if (!isLocal) {
		return new Response("Forbidden", { status: 403 });
	}

	const store = getStore({ name: "state", consistency: "strong" });
	await store.delete("destroyed");

	return new Response("ok", {
		status: 200,
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
