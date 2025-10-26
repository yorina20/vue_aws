import { fakerEN_US as faker } from "@faker-js/faker";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SERVICE_ROLE_KEY
);

const seedProductos = async (num) => {
  const log = (tablaName, error) => {
    console.error(
      `A ocurrido un error en la tabla '${tablaName}' con codigo ${error}: ${error.message}`
    );
    process.exit(1);
  };

  const mensaje = (stepMessage) => console.log(stepMessage);

  const productos = [];

  for (let i = 0; i < num; i++) {
    const nombre = faker.commerce.productName();

    productos.push({
      nombre,
      descripcion: faker.commerce.productDescription(),
      precio: faker.number.float({ min: 10, max: 5000, precision: 0.01 }),
      stock: faker.number.int({ min: 0, max: 100 }),
      estado: faker.helpers.arrayElement([
        "disponible",
        "agotado",
        "descontinuado",
      ]),
      categoria: faker.commerce.department(),
      marca: faker.company.name(),
    });
  }

  const { data, error } = await supabase
    .from("producto")
    .insert(productos)
    .select("id");

  if (error) return log("producto", error);

  mensaje(" Datos enviados correctamente");
  return data;
};

const main = async () => {
  await seedProductos(200);
};

main();
