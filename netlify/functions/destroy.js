import { getStore } from "@netlify/blobs";

export default async (req) => {
	const store = getStore({ name: "state", consistency: "strong" });
	await store.set("destroyed", "true");
	return new Response("ok", { status: 200 });
};
