$("#knop").click(function(){
    getTemperature()
})

var api_call ="https://api.openweathermap.org/data/2.5/weather?appid=81cbfbd74ce4f74f86a3b9a27d2ef23b&units=metric&lang=nl&q=";

function getTemperature() {
    var locatie = $("#locatie").val();

    if (locatie !=""){
        var url = api_call + locatie;

        $.get(url, function(data, status){


            var y = 140 - data.main.temp / 40 * 100;
            var hoogte = 340 - y;
            $("#temperatuur").text(data.main.temp + "°C");
            $("#tempbar").attr("y",y + "px");
            $("#tempbar").attr("height",hoogte + "px");

        });

    } else {
        alert("Vul een plaatsnaam in!!");
    }
}