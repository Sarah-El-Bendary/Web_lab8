const BASE = "http://localhost:3000";

async function request(method, path, body) {
    const res = await fetch(BASE + path, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: body ? JSON.stringify(body) : undefined
    });

    const text = await res.text();

    console.log(`${method} ${path} -> ${res.status}`, text);
}

async function main() {

    await request("GET", "/posts");
    await request("POST", "/posts", { name: "Sarah", content: "Seaview" });
    await request("POST", "/posts", { name: "Sarah",content: "Landescapen" });
    await request("GET", "/posts");
    await request("GET", "/posts/1");
    await request("PUT", "/posts/1", {content: "edited content"});
    await request("POST", "/posts/1/comments", { comment: "Nice post!"});
    await request("GET", "/posts/1/comments");
    await request("DELETE", "/posts/1");
    await request("GET", "/posts");
    await request("GET", "/posts/999");
}
main();
