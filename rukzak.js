function napolnimRukzak(rukzak = [], obiem, predmets) {
    if (rukzak.length != 0) {
        let summ = 0;

        for (let i = 0; i < rukzak.length; i++) {
            summ += rukzak[i];
        }

        obiem -= summ;
    }

    predmets.sort((a, b) => b - a);

    for (let i = 0; i < predmets.length; i++) {
        if (predmets[i] <= obiem) {
            rukzak.push(predmets[i]);
            obiem -= predmets[i];
        }

        if (obiem == 0) {
            break;
        }
    }

    console.log("Предметы в рюкзаке:", rukzak);
    console.log("Свободный объём:", obiem);
}

let rukzak_obiem = 20;
let predmets = [3, 8, 2, 5];

napolnimRukzak(undefined, rukzak_obiem, predmets);
napolnimRukzak([2, 3], rukzak_obiem, predmets);