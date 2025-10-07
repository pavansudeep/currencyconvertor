const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");

function convertCurrency() {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amt = parseFloat(amount.value);

  if (isNaN(amt) || amt <= 0) {
    result.innerText = " Please enter a valid amount";
    return;
  }

  // Fetch using Promise style
  fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
    .then(response => response.json()) // Convert response to JSON
    .then(data => {
      const rate = data.rates[to]; // Extract exchange rate
      const converted = (amt * rate).toFixed(2); // Calculate result
      result.innerText = `${amt} ${from} = ${converted} ${to}`;
    })
    .catch(error => {
      result.innerText = " Error fetching data. Try again later.";
      console.error("Fetch Error:", error);
    });
}


convertBtn.addEventListener("click", convertCurrency);



countrylist={
  
}
