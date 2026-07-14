import { getStore } from "@netlify/blobs";

export default async (req) => {
	const store = getStore({ name: "state", consistency: "strong" });
	const destroyed = await store.get("destroyed");

	if (destroyed === "true") {
		return new Response("403 Forbidden", {
			status: 403,
			headers: { "Content-Type": "text/html; charset=utf-8" },
		});
	}

	return new Response(
		`<!DOCTYPE html>
<html><body>
  <h1>Once Button</h1>
  <button onclick="destroy()">按钮</button>
  <script>
    async function destroy() {
      await fetch('/.netlify/functions/destroy', { method: 'POST' });
      location.reload();
    }
  </script>
</body></html>`,
		{
			status: 200,
			headers: { "Content-Type": "text/html; charset=utf-8" },
		},
	);
};
