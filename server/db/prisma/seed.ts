import fs from "fs";
import path from "path";
import { fileURLToPath } from "node:url";

import { prisma } from "../lib/prisma.js";

async function deleteAllData(orderedFileNames: string[]) {
  const modelNames = orderedFileNames.map((fileName) => {
    const modelName = path.basename(fileName, path.extname(fileName));
    return modelName.charAt(0).toUpperCase() + modelName.slice(1);
  });

  for (const modelName of modelNames) {
    const model: any = prisma[modelName as keyof typeof prisma];
    if (model) {
      await model.deleteMany({});
      console.log(`Cleared data from ${modelName}`);
    } else {
      console.error(
        `Model ${modelName} not found. Please ensure the model name is correctly specified.`,
      );
    }
  }
}

async function main() {
  const seedDirectory = path.dirname(fileURLToPath(import.meta.url));
  const dataDirectory = path.join(seedDirectory, "seedData");

  //This order must be respected to avoid
  //foreign key constraint errors when deleting data
  const orderedFileNamesToDelete = [
    "sales.json",
    "purchases.json",
    "products.json",
    "expenseByCategory.json",
    "expenseSummary.json",
    "salesSummary.json",
    "purchaseSummary.json",
    "users.json",
    "expenses.json",
  ];
  await deleteAllData(orderedFileNamesToDelete);

  //This order must be respected to avoid
  //foreign key constraint errors when inserting data
  const orderedFileNames = [
    "products.json",
    "expenseSummary.json",
    "sales.json",
    "salesSummary.json",
    "purchases.json",
    "purchaseSummary.json",
    "users.json",
    "expenses.json",
    "expenseByCategory.json",
  ];

  for (const fileName of orderedFileNames) {
    const filePath = path.join(dataDirectory, fileName);
    const jsonData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const modelName = path.basename(fileName, path.extname(fileName));
    const model: any = prisma[modelName as keyof typeof prisma];

    if (!model) {
      console.error(`No Prisma model matches the file name: ${fileName}`);
      continue;
    }

    for (const data of jsonData) {
      await model.create({
        data,
      });
    }

    console.log(`Seeded ${modelName} with data from ${fileName}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
