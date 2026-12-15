const BASE = "http://localhost:3000";

async function request(method, path, body) {
  const res = await fetch(BASE + path, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  console.log(`${method} ${path} -> ${res.status}`, text);

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function main() {
  await request("GET", "/posts");

  const p1 = await request("POST", "/posts", { name: "Sarah", content: "Seaview" });
  await request("POST", "/posts", { name: "Sarah", content: "Landescapen" });

  await request("GET", "/posts");
  await request("GET", `/posts/${p1._id}`);
  await request("PUT", `/posts/${p1._id}`, { content: "edited content", likes: 5 });

  await request("POST", `/posts/${p1._id}/comments`, { comment: "Nice post!" });
  await request("GET", `/posts/${p1._id}/comments`);

  await request("DELETE", `/posts/${p1._id}`);
  await request("GET", "/posts");

  await request("GET", "/posts/000000000000000000000000"); // 404 not found
  await request("GET", "/posts/999");                      // 400 invalid id
  await request("POST", "/posts", { name: "No content" }); // 400 validation
}

main();