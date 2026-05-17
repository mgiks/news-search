/* 
    The project is supposed to be a simple hmtl/css + js project,
    so no environment variable resolution, I guess ¯\(ツ)/¯.
    Anyway, the api key's url is https://newsapi.org/.
*/
const apiKey = "Paste API KEY here";
const blogContainer = document.getElementById("blogContainer");

async function fetchRandomNews(count, query) {
  try {
    blogContainer.innerHTML = "";

    const spinner = document.createElement("div");
    spinner.classList.add("loading-spinner");
    const spinnerCircle = document.createElement("div");
    spinnerCircle.classList.add("loading-spinner__circle");
    spinner.appendChild(spinnerCircle);

    blogContainer.appendChild(spinner);
    blogContainer.classList.add("blog-container--no-content");

    spinner.style.display = "flex";

    let apiURL = "https://newsapi.org/v2/";

    query
      ? (apiURL = apiURL.concat(`everything?q=${query}`))
      : (apiURL = apiURL.concat("top-headlines?country=us"));

    apiURL = apiURL.concat(`&pageSize=${count}`);

    const data = await fetch(apiURL, { headers: { Authorization: apiKey } })
      .then((resp) => resp.json())
      .then((data) => {
        blogContainer.removeChild(blogContainer.lastElementChild);
        blogContainer.classList.remove("blog-container--no-content");
        return data;
      });

    return data.articles;
  } catch (err) {
    console.error("Error fetching random news", err);
    return [];
  }
}

function displayBlogs(articles) {
  if (!articles) {
    const noNews = document.createElement("p");
    noNews.textContent = "No news";
    noNews.classList.add("no-news-text");
    blogContainer.appendChild(noNews);
    return;
  }

  articles.forEach((article) => {
    const blogCard = document.createElement("div");
    blogCard.classList.add("blog-card");
    blogCard.addEventListener("click", () => {
      window.open(article.url, "blank");
    });

    const img = document.createElement("img");
    img.src = article.urlToImage;
    img.alt = article.title;
    img.classList.add("blog-card__image");

    const title = document.createElement("h2");
    title.classList.add("blog-card__title");
    title.textContent =
      article.title.length > 30
        ? article.title.slice(0, 30) + "...."
        : article.title;

    const text = document.createElement("p");
    text.classList.add("blog-card__text");
    text.textContent =
      article.description.length > 120
        ? article.description.slice(0, 120) + "...."
        : article.description;

    blogCard.appendChild(img);
    blogCard.appendChild(title);
    blogCard.appendChild(text);

    blogContainer.appendChild(blogCard);
  });
}

const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchInput");
searchButton.addEventListener("click", async (ev) => {
  ev.preventDefault();
  const query = encodeURIComponent(searchInput.value.trim());
  if (query === "") {
    return;
  }
  const news = await fetchRandomNews(12, query);
  displayBlogs(news);
});

const news = await fetchRandomNews(12);
displayBlogs(news);
