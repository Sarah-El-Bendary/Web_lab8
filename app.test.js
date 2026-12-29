const request = require("supertest");
const app = require("./app");

describe("GET /posts/:id", () => {
  test("returns 400 for an invalid post id", async () => {
    const res = await request(app).get("/posts/999");

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: "Invalid post id" });
  });
});
