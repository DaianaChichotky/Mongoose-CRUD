import '#db';
import { Product } from '#models';
import type { ProductType } from '#types';

try {
  // CREATE
  const newProduct = await Product.create({
    name: 'Sample Product',
    price: 19.99,
    stock: 100,
    tags: ['electronics', 'gadgets'],
  } satisfies ProductType);
  console.log('Created:', newProduct);

  // READ ALL
  const products = await Product.find(); //find() sin argumentos devuelve todos los documentos.
  console.log('All products:', products);

  // READ WITH FILTERS (e.g., by tags, price range, etc.)
  const electronics = await Product.find({ tags: 'electronics' });
  console.log('Electronics:', electronics);

  const midRange = await Product.find({
    price: { $gte: 10, $lte: 100 },
  });
  console.log('Price between 10 and 100:', midRange);

  const filtered = await Product.find({
    tags: 'electronics',
    price: { $lte: 50 },
  });

  console.log(filtered);

  // UPDATE
  const updated = await Product.findByIdAndUpdate(
    newProduct._id,
    {
      price: 24.99,
      stock: 80,
    },
    { new: true }, // devuelve el documento actualizado
  );

  console.log('Updated:', updated);

  await Product.updateMany({ tags: 'electronics' }, { $set: { stock: 50 } });

  // DELETE
  await Product.findByIdAndDelete(newProduct._id);

  console.log('Product deleted');

  await Product.deleteMany({ stock: 0 });
} catch (error: unknown) {
  if (error instanceof Error) {
    console.error('\x1b[31mSomething went wrong', error.message, '\x1b[0m');
  } else {
    console.error('\x1b[31mAn unknown error occurred\x1b[0m');
  }
}
