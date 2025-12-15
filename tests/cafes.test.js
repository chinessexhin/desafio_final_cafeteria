const request = require("supertest");
const app = require("../index");

describe("desafio cafeteria Nanacao", () => {

  it("GET /cafes 200 status", async () => {
    const response = await request(app).get("/cafes");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it("DELETE /cafes/:id 404 not found", async () => {
    const idInexistente = 9999;

    const response = await request(app)
      .delete(`/cafes/${idInexistente}`)
      .set("Authorization", "token-falso");

    expect(response.status).toBe(404);
  });

  it("POST /cafes 201", async () => {
    const nuevoCafe = {
      id: 999,
      nombre: "cafe test",
      precio: 3000
    };

    const response = await request(app)
      .post("/cafes")
      .send(nuevoCafe);

    expect(response.status).toBe(201);
  });

  it("PUT /cafes/:id 400", async () => {
    const cafeConIdDistinto = {
      id: 10,
      nombre: "error",
      precio: 2500
    };

    const response = await request(app)
      .put("/cafes/99")
      .send(cafeConIdDistinto);

    expect(response.status).toBe(400);
  });

});
