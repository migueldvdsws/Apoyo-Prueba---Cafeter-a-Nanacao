const request = require("supertest");
const app = require("../index"); // Ajusta la ruta si es necesario

describe("Pruebas API Cafetería Nanacao", () => {

  // 1. GET /cafes - debe devolver status 200 y un arreglo con al menos 1 objeto
  test("GET /cafes devuelve status 200 y arreglo con al menos 1 café", async () => {
    const res = await request(app).get("/cafes");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
    expect(typeof res.body[0]).toBe("object");
  });

  // 2. DELETE /cafes/:id con id no existente debe devolver 404
  test("DELETE /cafes/:id con id no existente devuelve 404", async () => {
    const res = await request(app)
      .delete("/cafes/9999") // id que no existe
      .set("Authorization", "token-fake"); // para pasar el jwt header y que no falle por token
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("message", "No se encontró ningún cafe con ese id");
  });

  // 3. POST /cafes agrega nuevo café y devuelve 201
  test("POST /cafes agrega nuevo café y devuelve 201", async () => {
    const nuevoCafe = { id: 999, nombre: "TestCafe" };
    const res = await request(app)
      .post("/cafes")
      .send(nuevoCafe);
    expect(res.statusCode).toBe(201);
    // Verificamos que el nuevo café está en la lista devuelta
    expect(res.body.some(c => c.id === 999 && c.nombre === "TestCafe")).toBe(true);
  });

  // 4. PUT /cafes/:id con id distinto al del payload devuelve 400
  test("PUT /cafes/:id con id parámetro distinto al id del body devuelve 400", async () => {
    const cafeUpdate = { id: 5, nombre: "CafeModificado" };
    const res = await request(app)
      .put("/cafes/4") // id en params distinto al body
      .send(cafeUpdate);
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty(
      "message",
      "El id del parámetro no coincide con el id del café recibido"
    );
  });

});
