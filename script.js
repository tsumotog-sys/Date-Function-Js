// const h1 = document.querySelector('.container h1');
// const data = new Date();

// function getWeekDay(diaSemana){
//     let diaSemanaTexto;

//     switch(diaSemana){
//     case 0:
//         diaSemanaTexto = 'Domingo';
//         return diaSemanaTexto;
//     case 1:
//         diaSemanaTexto = 'Segunda';
//         return diaSemanaTexto;
//     case 2:
//         diaSemanaTexto = 'terça';
//         return diaSemanaTexto;
//     case 3:
//         diaSemanaTexto = 'Quarta';
//         return diaSemanaTexto;
//     case 4:
//         diaSemanaTexto = 'Quinta';
//         return diaSemanaTexto;
//     case 5:
//         diaSemanaTexto = 'Sexta';
//         return diaSemanaTexto;
//     case 6:
//         diaSemanaTexto = 'Sábado';
//         return diaSemanaTexto;
//     default:
//         diaSemanaTexto = '';
//         return diaSemanaTexto;
// }
// }

// function getMonthName(monthNumber){
//     let nomeMesTexto;

//     switch(monthNumber){
//     case 0:
//         nomeMesTexto = 'Janeiro';
//         return nomeMesTexto;
//     case 1:
//         nomeMesTexto = 'Fevereiro';
//         return nomeMesTexto;
//     case 2:
//         nomeMesTexto = 'Março';
//         return nomeMesTexto;
//     case 3:
//         nomeMesTexto = 'Abril';
//         return nomeMesTexto;
//     case 4:
//         nomeMesTexto = 'Maio';
//         return nomeMesTexto;
//     case 5:
//         nomeMesTexto = 'Junho';
//         return nomeMesTexto;
//     case 6:
//         nomeMesTexto = 'Julho';
//         return nomeMesTexto;
//     case 7:
//         nomeMesTexto = 'Agosto';
//         return nomeMesTexto;
//     case 8:
//         nomeMesTexto = 'Setembro';
//         return nomeMesTexto;
//     case 9:
//         nomeMesTexto = 'Outubro';
//         return nomeMesTexto;
//     case 10:
//         nomeMesTexto = 'Novembro';
//         return nomeMesTexto;
//     case 11:
//         nomeMesTexto = 'Dezembro';
//         return nomeMesTexto;
//     default:
//         nomeMesTexto = '';
//         return nomeMesTexto;
    
// }
// }
// function zeroAesquerda(num){
//     return num>=10 ? num : `0${num}`;
// }

// h1.innerHTML = `<p>${getWeekDay(data.getDay())}, ${data.getDate()} de ${getMonthName(data.getMonth())} de ${data.getFullYear()}</p> ${zeroAesquerda(data.getHours())}:${zeroAesquerda(data.getMinutes())}`;

//MANEIRA MAIS SIMPLES
// const h1 = document.querySelector('.container h1');
// const data = new Date();


// h1.innerHTML = data.toLocaleDateString( 'pt-BR', { dateStyle: 'full' } );

// TERCEIRA POSSIBILIDADE SEM SWITCH CASE
const h1 = document.querySelector('.container h1');
const data = new Date();

function getWeekDay(diaSemana){
    let diaSemanaTexto = [ 'domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sabado' ];

    return diaSemanaTexto[diaSemana];
}


function getMonthName(monthNumber){
    let nomeMesTexto = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho',
        'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

    return nomeMesTexto[monthNumber];
}
function zeroAesquerda(num){
    return num>=10 ? num : `0${num}`;
}

h1.innerHTML = `<p>${getWeekDay(data.getDay())}, ${data.getDate()} de ${getMonthName(data.getMonth())} de ${data.getFullYear()}</p> ${zeroAesquerda(data.getHours())}:${zeroAesquerda(data.getMinutes())}`;