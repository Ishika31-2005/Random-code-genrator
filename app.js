const btnEl = document.getElementById("btn");
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");

const apiUrl = "https://dummyjson.com/quotes/random";

async function getQuote() {
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        //  correct properties
        quoteEl.innerText = data.quote;
        authorEl.innerText = "~ " + data.author;

        console.log(data);
    } catch (error) {
        quoteEl.innerText = "Failed to load quote ";
        authorEl.innerText = "";
        console.error(error);
    }
}

btnEl.addEventListener("click", getQuote);


