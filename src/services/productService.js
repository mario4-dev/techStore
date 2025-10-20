import products from '../data/products.json';

export const getProducts = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(products);
    }, 500); // Simulate network delay
  });
};

export const getProductById = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const product = products.find(p => p.id === parseInt(id));
      resolve(product);
    }, 500);
  });
};
