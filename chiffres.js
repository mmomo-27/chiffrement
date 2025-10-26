const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

//const decalage = document.getElementById("decalage") ;

function cesar(message, decalage) {
    dec = (parseInt(decalage) || 0) % 26 ;
    resultat = ""
    for (const letter of message) {
        if(alphabet.includes(letter)){
            resultat += alphabet[((alphabet.indexOf(letter) - dec) % 26 + 26) % 26] ; 
        }
        else if(alphabet.includes(letter.toUpperCase())){
            resultat += alphabet[((alphabet.indexOf(letter.toUpperCase()) - dec) % 26 + 26) % 26].toLowerCase() ;
        }
        else {
            resultat += letter;
        }
    }
    return resultat ;
}

function actualiser() {
  const message = document.getElementById("base").value;
  const decalage = document.getElementById("decalage").value;
  document.getElementById('resultat').value = cesar(message, decalage);
}

document.getElementById("base").addEventListener("input", actualiser);
document.getElementById("decalage").addEventListener("input", actualiser);
