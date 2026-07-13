const categories = [
  { id: 1, parentId: null, name: "Eletronicos" },
  { id: 2, parentId: 1, name: "Computadores" },
  { id: 3, parentId: 2, name: "Notebooks" },
  { id: 4, parentId: 1, name: "Celulares" },
  { id: 5, parentId: null, name: "Casa" },
  { id: 6, parentId: 5, name: "Cozinha" },
  { id: 7, parentId: 999, name: "Orfao" }
];

module.exports = { categories };
