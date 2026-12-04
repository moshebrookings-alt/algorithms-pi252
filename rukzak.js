function napolnimRukzak(rukzak = [], obiem, predmets){
    predmets.sort((a, b) => b - a);

    for (const predmet of rukzak){
        obiem -= predmet;
    }

    for (const predmet of predmets){
        if (obiem >= predmet){
            rukzak.push(predmet);
            obiem -= predmet;
        }

        if (obiem === 0){
            return rukzak;
        }
    }

    return "Осталось свободного места: " + obiem;
}

let rukzak_obiem = 20;
let predmets = [3, 8, 2, 8];

console.log(napolnimRukzak(undefined, rukzak_obiem, predmets));
console.log(napolnimRukzak([2, 3], rukzak_obiem, predmets));