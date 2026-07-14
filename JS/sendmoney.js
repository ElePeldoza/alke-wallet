$(function(){

    $("#buscar").keyup(function(){

        let valor=$(this).val().toLowerCase();

        $(".contacto").each(function(){

            $(this).toggle(

                $(this).text().toLowerCase().indexOf(valor)>-1

            );

        });

    });

    $(".contacto").click(function(){

        $("#contacto").val($(this).text());

    });

    $("#btnEnviar").click(function(){

        let contacto=$("#contacto").val();

        let monto=parseInt($("#montoEnviar").val());

        let saldo=parseInt(localStorage.getItem("saldo"));

        if(contacto==""){

            mostrar("Seleccione un contacto","danger");

            return;

        }

        if(isNaN(monto) || monto<=0){

            mostrar("Ingrese un monto válido","danger");

            return;

        }

        if(monto>saldo){

            mostrar("Saldo insuficiente","danger");

            return;

        }

        saldo-=monto;

        localStorage.setItem("saldo",saldo);

        guardarMovimiento(contacto,monto);

        mostrar("Transferencia realizada","success");

        $("#contacto").val("");

        $("#montoEnviar").val("");

    });

});

function mostrar(texto,tipo){

    $("#mensajeTransferencia").html(

        `<div class="alert alert-${tipo}">
            ${texto}
        </div>`

    );

}

function guardarMovimiento(contacto,monto){

    let movimientos=

    JSON.parse(localStorage.getItem("movimientos")) || [];

    movimientos.unshift({

        tipo:"Transferencia",

        contacto:contacto,

        monto:monto,

        fecha:new Date().toLocaleDateString()

    });

    localStorage.setItem(

        "movimientos",

        JSON.stringify(movimientos)

    );

}