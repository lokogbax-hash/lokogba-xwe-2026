const nomInput = document.getElementById("nom");
const photoInput = document.getElementById("photo");

const photoBadge = document.getElementById("photoBadge");
const nomBadge = document.getElementById("nomBadge");

const boutonGenerer = document.getElementById("generer");
const boutonTelecharger = document.getElementById("telecharger");

const badge = document.getElementById("badge");


// Importation de la photo

photoInput.addEventListener("change", function(){

    const fichier = this.files[0];

    if(fichier){

        const lecteur = new FileReader();


        lecteur.onload = function(e){

            photoBadge.src = e.target.result;

        };


        lecteur.readAsDataURL(fichier);

    }

});



// Génération du badge

boutonGenerer.addEventListener("click", function(){


    if(nomInput.value === ""){

        alert("Veuillez entrer votre nom");

        return;

    }


    if(photoBadge.src === "" || photoBadge.src.includes("undefined")){

        alert("Veuillez ajouter votre photo");

        return;

    }



    nomBadge.textContent = nomInput.value;


    badge.style.display = "block";


});




// Téléchargement du badge

boutonTelecharger.addEventListener("click", function(){


    if(badge.style.display === "none"){

        alert("Générez d'abord votre badge");

        return;

    }



    html2canvas(badge).then(function(canvas){


        const lien = document.createElement("a");


        lien.download = "Badge_LOKOGBA_XWE_2026.png";


        lien.href = canvas.toDataURL("image/png");


        lien.click();



    });


});