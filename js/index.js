$(document).ready(function () {
    $("#btn-sinopsis").on("click", function () {
        $.confirm({
            title: "Sinopsis de Avengers: Endgame",
            content: "Tras la derrota frente a Thanos, los Vengadores supervivientes se reúnen para intentar restaurar el equilibrio del universo. En el camino, deberán afrontar las consecuencias de la batalla y descubrir qué están dispuestos a sacrificar para salvar a quienes perdieron.",
            useBootstrap: false,
            boxWidth: "760px",
            type: "red",
            buttons: {
                cerrar: {
                    text: "Cerrar",
                    btnClass: "btn-red"
                }
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const formContacto = document.getElementById("form-contacto");

    if (!formContacto) {
        return;
    }

    formContacto.addEventListener("submit", function (event) {
        event.preventDefault();
        event.stopPropagation();

        if (formContacto.checkValidity()) {
            const modal = new bootstrap.Modal(document.getElementById("modalEnviado"));
            modal.show();
            formContacto.reset();
            formContacto.classList.remove("was-validated");
        } else {
            formContacto.classList.add("was-validated");
        }
    });
});