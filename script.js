function startMusic(){

    let music=document.getElementById("music");

    music.play();

    createConfetti();

}


function createConfetti(){

    for(let i=0;i<150;i++){

        let piece=document.createElement("div");

        piece.style.position="absolute";
        piece.style.width="10px";
        piece.style.height="10px";
        piece.style.background=
        `hsl(${Math.random()*360},100%,50%)`;

        piece.style.left=Math.random()*100+"vw";
        piece.style.top="-20px";

        piece.style.borderRadius="50%";

        piece.animate(
            [
                {transform:"translateY(0)"},
                {transform:`translateY(${window.innerHeight+100}px)`}
            ],
            {
                duration:3000+Math.random()*3000,
                iterations:1
            }
        );

        document.body.appendChild(piece);

        setTimeout(()=>{
            piece.remove();
        },6000);
    }
}