let score = 0;

    time--;

    document.getElementById("time").innerHTML = time;

    if(time <= 0){

      clearInterval(gameInterval);

      if(score >= 30){

        alert("🎉 YOU WIN! Score: " + score);

      }else{

        alert("😢 YOU LOSE! Score: " + score);
      }
    }

  },1000);

  createBubble();
  createBubble();
  createBubble();

}

function createBubble(){

  if(time <= 0) return;

  let bubble = document.createElement("div");

  bubble.classList.add("bubble");

  let colors = ["red","blue","green","orange","purple"];

  bubble.style.background =
  colors[Math.floor(Math.random()*colors.length)];

  bubble.style.left = Math.random()*85 + "%";

  bubble.style.top = Math.random()*80 + "%";

  bubble.onclick = function(){

    score++;

    document.getElementById("score").innerHTML = score;

    bubble.remove();

    createBubble();
  };

  document.getElementById("gameArea")
  .appendChild(bubble);

  setTimeout(function(){

    if(bubble.parentNode){

      bubble.remove();

      createBubble();
    }

  },2500);
}