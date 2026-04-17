const dataArray = [
  {
    title: "Why  is javascript cool?",
    detail:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias debitis omnis nobis,",
  },
  {
    title: "ECMA stand for?",
    detail:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias debitis omnis nobis,",
  },
  {
    title: "Javascript is which type of language?",
    detail:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias debitis omnis nobis,",
  },
  {
    title: "How i can learn JavaScript?",
    detail:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias debitis omnis nobis,",
  },
];

const makeHtml = data => {
     return`<details>
    <summary>${data.title}</summary>
    <p>${data.detail}</p>
    </details>`
}

// document.body.innerHTML = makeHtml(dataArray[0]);

const container = document.querySelector('.faq_container');
container.innerHTML = dataArray.map(dataItem => makeHtml(dataItem)).join('');

