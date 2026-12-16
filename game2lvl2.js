let red_flags_found = 0;

// finds and assigns the spans to variable names to be used later
let red_flag_span = document.getElementById("red-flag-counter");


red_flag_span.textContent = red_flags_found;

if (sessionStorage.getItem('lives')==0) {
    showPopup();
}


// sets variable 'image' to the image onscreen in level 1
const image = document.querySelector('.aronson img');



document.querySelectorAll('.hotspot').forEach((spot) => {
    spot.addEventListener('click', () => {
        if (sessionStorage.getItem('lives')>0) {
            if (!spot.classList.contains("clicked") 
                && spot.id !== "wrong-answer") {
                spot.classList.add('clicked');
                red_flags_found++;
                red_flag_span.textContent=red_flags_found;
                if (red_flags_found==3) {
                    if (document.title == "Game 2 Level 1") {
                        window.location.href = "game-2-level-1-complete.html";
                    }
                    else if (document.title == "Game 2 Level 3") {
                        window.location.href = "game-2-level-3-complete.html";
                    }
                    else if (document.title == "Game 2 Level 4") {
                        window.location.href = "game-2-level-4-complete.html";
                    }
                    
                }
            }
            // if the area clicked has id "wrong-answer" we should highlight it 
            // red and deduct a life. adding class 'wrong-clicked' triggers css
            // to add a red border
            else if (spot.id == "wrong-answer") {
                spot.classList.add('wrong-clicked');
                
                }
            }
            
        });
        
    });
