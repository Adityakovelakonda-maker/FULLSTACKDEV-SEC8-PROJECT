let stocks={
"AAPL":180,
"MSFT":420,
"NVDA":900,
"TSLA":250,
"AMZN":140,
"GOOGL":135,
"RELIANCE":2900,
"TCS":4100
}

let portfolio={}

/* LOGIN */
function loginUser(){

let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;

if(u==="admin" && p==="1234"){

document.getElementById("login").style.display="none";
document.getElementById("sidebar").style.display="block";
document.getElementById("main").style.display="block";

loadMarket();
drawChart();

}else{
alert("Wrong username or password");
}
}

/* NAVIGATION */
function show(p){
document.querySelectorAll(".page").forEach(x=>x.classList.remove("active"))
document.getElementById(p).classList.add("active")
}

/* MARKET */
function loadMarket(){
let table=document.getElementById("marketTable")
table.innerHTML="<tr><th>Stock</th><th>Price</th><th>Buy</th></tr>"

for(let s in stocks){
let r=table.insertRow()
r.insertCell(0).innerText=s
r.insertCell(1).innerText="$"+stocks[s]
r.insertCell(2).innerHTML=`<button class='buy' onclick="buy('${s}')">Buy</button>`
}
}

/* BUY */
function buy(s){
if(!portfolio[s]) portfolio[s]={qty:0,buy:stocks[s]}
portfolio[s].qty++
notify("Bought "+s)
updatePortfolio()
}

/* SELL */
function sell(s){
if(!portfolio[s]) return

portfolio[s].qty--

if(portfolio[s].qty<=0)
delete portfolio[s]

notify("Sold "+s)
updatePortfolio()
}

/* PORTFOLIO */
function updatePortfolio(){

let t=document.getElementById("portfolioTable")

t.innerHTML="<tr><th>Stock</th><th>Qty</th><th>Buy</th><th>Current</th><th>P/L</th><th>Sell</th></tr>"

for(let s in portfolio){

let cur=stocks[s]+(Math.random()*20-10)
let pl=(cur-portfolio[s].buy)*portfolio[s].qty

let r=t.insertRow()

r.insertCell(0).innerText=s
r.insertCell(1).innerText=portfolio[s].qty
r.insertCell(2).innerText="$"+portfolio[s].buy
r.insertCell(3).innerText="$"+cur.toFixed(2)

r.insertCell(4).innerHTML=`<span style="color:${pl>0?'lightgreen':'pink'}">$${pl.toFixed(2)}</span>`

r.insertCell(5).innerHTML=`<button class='sell' onclick="sell('${s}')">Sell</button>`
}
}

/* NOTIFICATION */
function notify(msg){
let n=document.createElement("div")
n.className="notify"
n.innerText=msg
document.body.appendChild(n)

setTimeout(()=>n.remove(),2000)
}

/* CHART */
function drawChart(){

new Chart(document.getElementById("chart"),{

type:"line",

data:{
labels:["Jan","Feb","Mar","Apr","May"],

datasets:[
{
label:"Portfolio Growth",
data:[10000,12000,11000,15000,18000]
}
]

}

})

}