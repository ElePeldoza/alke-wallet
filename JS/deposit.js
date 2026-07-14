$(function(){

    if(localStorage.getItem("saldo")==null){

        localStorage.setItem("saldo",350000);

    }

    actualizarSaldo();

    $("#btnDepositar").click(function(){

        let monto=parseInt($("#monto").val());

        if(isNaN(monto) || monto<=0){

            $("#mensaje").html(`
                <div class="alert alert-danger">

                    Debe ingresar un monto válido.

                </div>
            `);

            return;

        }

        let saldo=parseInt(localStorage.getItem("saldo"));

        saldo+=monto;

        localStorage.setItem("saldo",saldo);

        guardarMovimiento("Depósito",monto);

        actualizarSaldo();

        $("#mensaje").html(`
            <div class="alert alert-success">

                Depósito realizado correctamente.

            </div>
        `);

        $("#monto").val("");

    });

});

function actualizarSaldo(){

    let saldo=parseInt(localStorage.getItem("saldo"));

    $("#saldoActual").text(

        "$"+saldo.toLocaleString("es-CL")

    );

}

function guardarMovimiento(tipo,monto){

    let movimientos=

    JSON.parse(localStorage.getItem("movimientos")) || [];

    movimientos.unshift({

        tipo:tipo,

        monto:monto,

        fecha:new Date().toLocaleDateString()

    });

    localStorage.setItem(

        "movimientos",

        JSON.stringify(movimientos)

    );

}