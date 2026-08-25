
const BASE_URL="https://2024-03-06.currency-api.pages.dev/v1/currencies/";
const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

for(let select of dropdowns){
    for(currCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if (select.name==="from" && currCode==="USD") {
            newOption.selected="selected";
        }else if (select.name==="to" && currCode==="INR") {
            newOption.selected="selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
}

const updateFlag=(element)=>{
    let currCode=element.value;
    let countyCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countyCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
};


btn.addEventListener("click",async(evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;
    if (amtVal==""||amtVal<1) {
        amtVal=1;
        amount.value="1";
    }
    const URL= `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response=await fetch(URL);
    let data=await response.json();
    console.log(data);
    
    let rate=data[toCurr.value.toLowerCase()];
    console.log(rate);
    let totalAmt=(data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()]*parseInt(amtVal));
    msg.innerText=`${amtVal} ${fromCurr.value} = ${totalAmt} ${toCurr.value}`;
});



function logout() {
    alert("Logout successful");
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
}