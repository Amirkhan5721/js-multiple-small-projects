const data = [
  {
    id: 1,
    title: "iPhone 9",
    price: 549,
    inStock: true,
    category: "smartPhone",
  },
  {
    id: 2,
    title: "iPhone X",
    price: 899,
    inStock: true,
    category: "smartPhone",
  },
  {
    id: 3,
    title: "Samsung Universe 9",
    price: 1249,
    inStock: true,
    category: "smartPhone",
  },
  {
    id: 4,
    title: "Huawei P30",
    price: 499,
    inStock: false,
    category: "smartPhone",
  },
  {
    id: 5,
    title: "OPPOF19",
    price: 280,
    inStock: false,
    category: "smartPhone",
  },
  {
    id: 6,
    title: "Infinix INBOOK",
    price: 1099,
    inStock: true,
    category: "laptops",
  },
  {
    id: 7,
    title: "HP Pavilion 15-DK 1056WM",
    price: 1099,
    inStock: true,
    category: "laptops",
  },
  {
    id: 8,
    title: "Microsoft Surface laptops 4",
    price: 1499,
    inStock: false,
    category: "laptops",
  },
  {
    id: 9,
    title: "Samsung Galaxy Book",
    price: 1499,
    inStock: false,
    category: "laptops",
  },
  {
    id: 10,
    title: "MacBook Pro",
    price: 1749,
    inStock: true,
    category: "laptops",
  },
];

// creates 3 to 4 functions

// function 01 for render a table data
const renderTable = productData => {
    const sortableTableElement = document.querySelector('#sortableTable');
    sortableTableElement.innerHTML = '';
    // createTable() is no 02 function
    sortableTableElement.appendChild(createTable(productData));
}

// function 02 for create table element

const createTable = productData => {
    const tableElem = document.createElement('table')
    const tableHead = document.createElement('thead')
    const tableody = document.createElement('tbody')
}



