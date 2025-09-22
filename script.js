const orders = []
function check (event, param) {
    if (event.target.checked === true) {
        orders.push(param);
    } else {
        orders.filter((item) => {
            console.log(item);
            
        })
    }
}

function orderNow() {
    localStorage.setItem("orderedProduct", JSON.stringify(orders));
    const output = document.getElementById("output");
    if (orders.length > 0) {
        output.textContent = "You have ordered: " + orders.join(", ");
    } else {
        output.textContent = "No items selected.";
    }
    output.style.display = "block";
}