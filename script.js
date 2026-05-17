
function add(op){
  document.getElementById("display").value += op;
}

function clearAll(){
  document.getElementById("display").value = "";
  document.getElementById("result").innerText = "";
}

function calculate(){
  try{
    let exp = document.getElementById("display").value;
    let res = eval(exp);
    document.getElementById("result").innerText = "Result: " + res;
  }
  catch{
    document.getElementById("result").innerText = "Invalid Expression";
  }
}