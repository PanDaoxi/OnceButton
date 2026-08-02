import { getStore } from "@netlify/blobs";

async function func() {
	console.log("func() in destroy.js has been run!");
	// 其他的自定义逻辑
}

export default async (req) => {
	const store = getStore({ name: "state", consistency: "strong" });
	await store.set("destroyed", "true");
	await func();
	return new Response("ok", { status: 200 });
};