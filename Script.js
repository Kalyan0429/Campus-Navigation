function generateQR() {
    document.getElementById("qrcode").innerHTML = "";

    const location = document.getElementById("location").value;

    new QRCode(document.getElementById("qrcode"), {
        text:  "https://kalyan0429.github.io/Campus-Navigation/" + location,
        width: 200,
        height: 200
    });
}