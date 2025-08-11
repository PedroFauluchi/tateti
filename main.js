let i=0;
function handleClick(event){
    let btn = event.target;
    if(btn.classList.contains('square')){
    if(i%2==0){
    btn.classList.add('blue');
    }
    else{
    btn.classList.add('red');
    }
    }
    console.log(btn);
    i++;
    let uno = document.getElementById('1');
    let dos = document.getElementById('2');
    let tres = document.getElementById('3');
    let cuatro = document.getElementById('4');
    let cinco = document.getElementById('5');
    let seis = document.getElementById('6');
    let siete = document.getElementById('7');
    let ocho = document.getElementById('8');
    let nueve = document.getElementById('9');
    if(uno.classList.contains('red')&&cinco.classList.contains('red')&&nueve.classList.contains('red')){
        alert('Ganó Rojo');
    }
     if(uno.classList.contains('red')&&dos.classList.contains('red')&&tres.classList.contains('red')){
        alert('Ganó Rojo');
    }
     if(cuatro.classList.contains('red')&&cinco.classList.contains('red')&&seis.classList.contains('red')){
        alert('Ganó Rojo');
    }
     if(siete.classList.contains('red')&&ocho.classList.contains('red')&&nueve.classList.contains('red')){
        alert('Ganó Rojo');
    }
     if(uno.classList.contains('red')&&cuatro.classList.contains('red')&&siete.classList.contains('red')){
        alert('Ganó Rojo');
    }
     if(dos.classList.contains('red')&&cinco.classList.contains('red')&&ocho.classList.contains('red')){
        alert('Ganó Rojo');
    }
     if(tres.classList.contains('red')&&seis.classList.contains('red')&&nueve.classList.contains('red')){
        alert('Ganó Rojo');
    }
     if(tres.classList.contains('red')&&cinco.classList.contains('red')&&siete.classList.contains('red')){
        alert('Ganó Rojo');
    }
    if(uno.classList.contains('blue')&&cinco.classList.contains('blue')&&nueve.classList.contains('blue')){
        alert('Ganó Azul');
    }
     if(uno.classList.contains('blue')&&dos.classList.contains('blue')&&tres.classList.contains('blue')){
        alert('Ganó Azul');
    }
     if(cuatro.classList.contains('blue')&&cinco.classList.contains('blue')&&seis.classList.contains('blue')){
        alert('Ganó Azul');
    }
     if(siete.classList.contains('blue')&&ocho.classList.contains('blue')&&nueve.classList.contains('blue')){
        alert('Ganó Azul');
    }
     if(uno.classList.contains('blue')&&cuatro.classList.contains('blue')&&siete.classList.contains('blue')){
        alert('Ganó Azul');
    }
     if(dos.classList.contains('blue')&&cinco.classList.contains('blue')&&ocho.classList.contains('blue')){
        alert('Ganó Azul');
    }
     if(tres.classList.contains('blue')&&seis.classList.contains('blue')&&nueve.classList.contains('blue')){
        alert('Ganó Azul');
    }
     if(tres.classList.contains('blue')&&cinco.classList.contains('blue')&&siete.classList.contains('blue')){
        alert('Ganó Azul');
    }
}