//for

for (let i = 0; i < 5; i++) {
    console.log(i);
}

//while

let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}

//do...while

let j = 0;
do {
    console.log(j);
    j++;
} while (j < 5);



//break/continue

for (let i = 0; i < 10; i++) {
    if (i === 5) break;
    if (i === 2) continue;
    console.log(i);
}
