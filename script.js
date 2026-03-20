function loadData() {
    var xhttp = new XMLHttpRequest();

    xhttp.onreadystatechange = function () {
        if (this.readyState === 4) {
            if (this.status === 200) {
                document.getElementById("data").innerHTML = this.responseText;
            } else {
                document.getElementById("data").innerHTML = "Error loading data!";
            }
        }
    };

    xhttp.open("GET", "data.txt", true);
    xhttp.send();
}