const url = "https://open.er-api.com/v6/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.getElementById("btn");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swapBtn = document.getElementById("swapBtn");

// Populate dropdowns and set default USD -> INR
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOp = document.createElement("option");
    newOp.innerText = currCode;
    newOp.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOp.selected = true;
    } else if (select.name === "to" && currCode === "INR") {
      newOp.selected = true;
    }

    select.append(newOp);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// Flag changing logic
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newsrc;
};

// Fetch and display exchange rate
const updateExchangeRate = async () => {
  let amount = document.querySelector("form input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  msg.innerText = "Fetching rate...";

  try {
    const newurl = `${url}/${fromCurr.value}`;
    let response = await fetch(newurl);
    let data = await response.json();

    let rate = data.rates[toCurr.value];
    let finalAmount = (amtVal * rate).toFixed(2);

    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    msg.innerText = "Error fetching exchange rate. Try again.";
  }
};

// Button click event
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// Swap currencies when clicking middle icon
swapBtn.addEventListener("click", () => {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});

// Load initial rate on page open
window.addEventListener("load", () => {
  updateExchangeRate();
});
