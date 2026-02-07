$(document).ready(function() {
    $("#calcBtn").click(function() {
        var hours = parseFloat($("#hours").val());
        if (isNaN(hours) || hours <= 0) {
            alert("Enter positive hours.");
            return;
        }
        var total = hours * 35;
        $("#output").text("Total: $" + total.toFixed(2)).show();
    });
});