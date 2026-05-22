const quoteText = document.getElementById('text');
const quoteAuthor = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');
const tweetBtn = document.getElementById('tweet-quote');

async function getQuote() {
    quoteText.innerText = "Taking a quote...";
    quoteAuthor.innerText = "";

    try {
        const response = await fetch('https://api.quotable.io/random');

        if (!response.ok) throw new Error("Failed to collect data");
        
        const data = await response.json();

        quoteText.innerText = `"${data.content}"`;
        quoteAuthor.innerText = `- ${data.author}`;

        const twitterUrl = `https://twitter.com/intent/tweet?text=${data.content} - ${data.author}`;
        tweetBtn.setAttribute('href', twitterUrl);


    } catch (error) {
        quoteText.innerText = "Ups! There is a problem.";
        quoteAuthor.innerText = "Check your internet connection.";
        console.error(error);
    }
}

newQuoteBtn.addEventListener('click', getQuote);

getQuote();