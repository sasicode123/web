let marks = 48;
let replay;

let name = "sarava";

if(name === "sarva"){
    replay = "you are blocked";
}
else if(marks>80 || marks>=50){
 replay=`you are cleared the paper${marks} you have scored `;
}
else if(marks>=45){
    replay ="you just only cleared the paper!!";
}
else{
    replay="you should have to reappear ";
}

console.log(replay);