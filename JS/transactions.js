$(function(){

    cargarMovimientos();

});

function cargarMovimientos(){

    let movimientos=

    JSON.parse(localStorage.getItem("movimientos")) || [];

    if(movimientos.length==0){

        $("#listaMovimientos").html(

            `<div class="alert alert-info">

                No existen movimientos registrados.

            </div>`

        );

        return;

    }

    let html="";

    movimientos.forEach(function(item){

        let color="success";
        let signo="+";

        if(item.tipo=="Transferencia"){

            color="danger";
            signo="-";

        }

        html+=`

        <div class="card mb-3 border-0 shadow-sm">

            <div class="card-body d-flex justify-content-between align-items-center">

                <div>

                    <h6 class="fw-bold mb-1">

                        ${item.tipo}

                    </h6>

                    <small class="text-muted">

                        ${item.contacto ?? ""}

                    </small>

                    <br>

                    <small class="text-secondary">

                        ${item.fecha}

                    </small>

                </div>

                <h5 class="text-${color}">

                    ${signo}$${item.monto.toLocaleString("es-CL")}

                </h5>

            </div>

        </div>

        `;

    });

    $("#listaMovimientos").html(html);

}