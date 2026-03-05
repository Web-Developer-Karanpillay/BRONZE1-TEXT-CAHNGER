let mainTxt = document.getElementById("text-display")
const icon = document.querySelector(".fa-solid.fa-arrows-rotate")
const mainBtn = document.getElementById("change-text")
const stage = document.querySelectorAll(".selection span")
const quotecounter = document.getElementById("quote-no-display")

const quotes = [
	"The only way to do great work is to love what you do. – Steve Jobs",
    "It always seems impossible until it’s done. – Nelson Mandela",
    "Don’t count the days, make the days count. – Muhammad Ali",
    "Your talent determines what you can do. Your motivation determines how much you are willing to do.",
    "The secret of getting ahead is getting started. – Mark Twain",
    "Believe you can and you're halfway there. – Theodore Roosevelt",
    "Hardships often prepare ordinary people for an extraordinary destiny. – C.S. Lewis",
    "Everything you’ve ever wanted is on the other side of fear. – George Addair",
    "Success is not final, failure is not fatal: it is the courage to continue. – Winston Churchill",
    "Dream big and dare to fail. – Norman Vaughan"
]

let currentindex = 0;

function updateUi(){
	
	mainTxt.innerText = quotes[currentindex]
	
	mainTxt.classList.remove("animate")
	void mainTxt.offsetWidth;
	mainTxt.classList.add("animate")
	
	quotecounter.innerText = currentindex + 1; 
		
	stage.forEach((span,index) => {
		if(index === currentindex){
			span.style.backgroundColor = "var(--color-primary)";
			span.style.transform = "scale(1.3)";
		}
		else{
			span.style.backgroundColor = "var(--dot-inactive)";
			span.style.transform = "scale(1)";
		}
	})
	
	if(icon){
	icon.classList.remove("spinning")
	void icon.offsetWidth
	icon.classList.add("spinning")
	
	setTimeout(function(){
		icon.classList.remove("spinning")
	},600);
	}
	
	currentindex++;
	if(currentindex >= quotes.length){
		currentindex = 0;
	}
};

mainBtn.addEventListener("click", updateUi)
