let select = document.getElementById("standard-select");
let select2 = document.getElementById("tow");
let value1 = document.querySelector(".value1");
let value2 = document.querySelector(".value2");
value1.value = 1;
let p = document.querySelector("p");
let h2 = document.querySelector("h2");
let one = 1;

fetch(
  "https://api.currencyfreaks.com/v2.0/rates/latest?apikey=ffc336a0235c4cd387cbc421f25ac7ef"
)
  .then((result) => {
    
    let myDate = result.json();
    return myDate;
  })
  .then((currency) => {
    let changeCurrency = function () {
      setTimeout(() => {
        if (select.value === "USD") {
          p.textContent = `1 USD equals`;
          h2.textContent = `${Number(currency.rates[select2.value]).toFixed(
            2
          )} ${select2.value}`;
          let result = Number(value1.value) * currency.rates[select2.value];
          value2.value = result.toFixed(2);
        } else if (select2.value === "USD") {
          p.textContent = `1 ${select.value} equals`;
          h2.textContent = `${Number(
            one / currency.rates[select.value]
          ).toFixed(2)} USD`;

          let result = Number(value1.value) / currency.rates[select.value];
          value2.value = result.toFixed(2);
        } else if (select.value === select2.value) {
          value2.value = value1.value;
        } else {
          let outcom =
            Number(currency.rates[select2.value]) /
            currency.rates[select.value];
          p.textContent = `1 ${select.value} equals`;
          h2.textContent = `${outcom.toFixed(2)} ${select2.value}`;

          let result =
            (Number(currency.rates[select2.value]) /
              currency.rates[select.value]) *
            value1.value;
          value2.value = result.toFixed(2);
        }
      }, 400);
    };

    value1.addEventListener("keydown", function (event) {
      if (event.key) {
        changeCurrency();
      }
    });
    let slt = document.querySelectorAll("select");
    slt.forEach((st) => {
      st.addEventListener("change", function () {
        changeCurrency();
      });
    });
    changeCurrency();
  });
