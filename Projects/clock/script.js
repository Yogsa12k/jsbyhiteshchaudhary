const cl = document.getElementById('clock');

setInterval( function () {
    let date = new Date();
    const res = date.toLocaleTimeString();
    cl.innerHTML = res;
} , 1000)

