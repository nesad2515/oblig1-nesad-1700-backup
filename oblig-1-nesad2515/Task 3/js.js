const metersToYards = 1.0936132983;

function multiplyNumbers(a) {
    let b = a * metersToYards;

    console.log(b);

    if(b > 300){
        return console.log("That is a really long golf drive");

    }else{
        return console.log("That was really short");
    }

}

multiplyNumbers(400);
multiplyNumbers(200);








