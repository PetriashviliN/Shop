// ჩანართების ფუნქცია
function openTab(tabName){
    var i, tabcontent;
    tabcontent = document.getElementsByClassName("tabcontent");
    for(i=0;i<tabcontent.length;i++){
        tabcontent[i].style.display="none";
    }
    document.getElementById(tabName).style.display="block";
}

// მოდალის ღილაკი
var modal = document.getElementById("ratingModal");
var rateBtn = document.getElementById("rateBtn");
var closeModal = document.getElementById("closeModal");

rateBtn.onclick = function(){
    modal.style.display = "block";
}
closeModal.onclick = function(){
    modal.style.display = "none";
}

// შეფასების დამატება
document.getElementById("submitReview").onclick = function(){
    var rating = document.getElementById("ratingInput").value;
    var firstName = document.getElementById("firstName").value;
    var lastName = document.getElementById("lastName").value;
    var comment = document.getElementById("comment").value;

    var reviewDiv = document.createElement("div");
    reviewDiv.innerHTML = `<p><strong>${firstName} ${lastName}</strong> - ${'⭐'.repeat(rating)}</p><p>${comment}</p>`;
    document.getElementById("reviewsList").appendChild(reviewDiv);

    modal.style.display = "none";

    // ველების გასუფთავება
    document.getElementById("ratingInput").value = '';
    document.getElementById("firstName").value = '';
    document.getElementById("lastName").value = '';
    document.getElementById("comment").value = '';
}

// კალათაში დამატება (მარტივი alert)
document.getElementById("addCartBtn").onclick = function(){
    alert("Item added to cart!");
}
