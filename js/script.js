function calcola(){
    document.getElementById("caricamento").classList.add("d-none");

    let num = Number(document.getElementById("numero").value);
    console.log(num);  
    let c = 0;
    let div = 1;
    let p;
    for (let i = 0; i < num; i++) {

    if (num % div == 0) {
        c++;
    }

    div++;
}
document.getElementById("risultato").innerHTML =
    "Il numero di divisori è " + c;
    p = document.getElementById("aggiunta");
    if (c == 2) {
    p.style.backgroundColor = "red";
    p.classList.remove("d-none");
    p.innerHTML = "Il numero è primo";
} else {
    p.classList.add("d-none");
}
}