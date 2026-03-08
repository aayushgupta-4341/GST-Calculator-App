let amountInput = document.getElementById("amount");
let gstSelect = document.getElementById("gstSelect");
let customGST = document.getElementById("customGST");
let calculateBtn = document.getElementById("calculateBtn");
let result = document.getElementById("result");

gstSelect.addEventListener("change", function(){

    if(gstSelect.value === "custom"){
        customGST.classList.remove("hidden");
    }else{
        customGST.classList.add("hidden");
    }

});

calculateBtn.addEventListener("click", calculateGST);

function calculateGST(){

    let amount = Number(amountInput.value);
    let gst;

    if(gstSelect.value === "custom"){
        gst = Number(customGST.value);
    }else{
        gst = Number(gstSelect.value);
    }

    let gstAmount = (amount * gst) / 100;
    let total = amount + gstAmount;

    result.innerText = 
    "GST Amount: ₹" + gstAmount + " | Total Amount: ₹" + total;
    result.style.color = "black";
}