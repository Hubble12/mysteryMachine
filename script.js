const charactersArray = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "á", "é", "í", "ó", "ö", "ő", "ú", "ü", "ű", "A", "B", "C", "D", "E", "F", "G", "H", "I",/**/ "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "Á", "É", "Í", "Ó", "Ö", "Ő", "Ú", "Ü", "Ű", "@", "#", "&", "?", "!", ".", ",", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", " "]

const charactersText = "abcdefghijklmnopqrstuvwxyzáéíóöőúüűABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÖŐÚÜŰ@#&?!.,0123456789 "

const cipherA = ["fég", "tée", "aic", "plk", "jhz", "mkl", "mek", "ííe", "épé", "now", "msd", "űzw", "bg9", "9áv", "ánc", "kfz", "urf", "ciö", "lok", "mye", "ocj", "faű", "ort", "loá", "apo", "ű6e", "yms", "űv5", "phg", "aqq", "mbt", "ű7z", "fék", "mtű", "tva", "mct", "ő12", "ű6z", "dlz", "nkr", "c7z", "bja", "jkl", "wsx", "ern", "jsr", "űéá", "ao3", "th6", "vxm", "űrt", "art", "máv", "brá", "bra", "klj", "gfd", "tuz", "wer", "vcx", "trv", "seb", "dec", "ztr", "asd", "wkr", "rev", "mil", "szi", "sak", "erg", "éae", "uya", "lkm", "uzr", "yoi", "bor", "bug", "yi2", "fax", "leo", "ghd", "iza", "mk6", "qev", "req", "mut", "mir"]

const cipherB = [".", "4", "7", "Q", "N", "S", "V", "Y", "8", "T", "W", "Á", "@", "!", "6", "R", "3", "É", "Ő", "Ű", "#", "&", "X", "0", "9", "U", "O", "K", "Z", "J", "1", "P", "Í", "L", "2", "M", "Ó", "Ú", "?", "Ü", "Ö", "5", "€", ",", "g", "p", "D", "t", "u", "G", "r", "H", "m", "q", "v", "l", "i", "s", "á", "é", "ó", "ö", "w", "n", "F", "a", "b", "f", "C", "e", "o", "I", "h", "z", "ő", "ú", "B", "j", "x", "í", "E", "k", "ü", "y", "A", "c", "ű", "d"]


function rightSpin (arrayToSpin, num){
    for (let i = 0; i < num; i++){
        arrayToSpin.unshift(arrayToSpin.pop());
    }
    return arrayToSpin
}


function generateKey(){
    let cryptoArray = new Int32Array(12)
    //alert(cryptoArray)
    let cryptoNumbers = crypto.getRandomValues(cryptoArray)
    //alert(cryptoNumbers)
    let numberList = []

    for(let i = 0; i<cryptoNumbers.length; i++){
        if(cryptoNumbers[i]<0){
            cryptoNumbers[i] = cryptoNumbers[i] * -1
        }
        cryptoNumbers[i] = Math.floor(cryptoNumbers[i]/10000)
    }

    let generatedKey = "";
    for (let i = 0; i < cryptoNumbers.length; i++) {
        //let randomNum = Math.floor(Math.random() * 5000) + 1
        numberList.push(cryptoNumbers[i])
    }

    generatedKey=numberList[0]
    for(let i = 1; i < numberList.length; i++){
        generatedKey+= "#" + numberList[i]
    }
    document.getElementById("generatedKeyP").innerHTML=generatedKey
}


function encrypt (){
    let encryptedText = ""
    let cipherSpinningArray = cipherB.slice(); //leklónozza
    let textToEncrypt = document.getElementById("inputText").value
    let keyText = document.getElementById("inputKeyClose").value
    let keyArray = keyText.split("#")

    let spinnerKey = []
    spinnerKey = spinnerKey.concat(keyArray)
    for(let i = 0; i < Math.floor(textToEncrypt.length/8); i++){
        spinnerKey = spinnerKey.concat(keyArray)
    }

    cipherSpinningArray = rightSpin(cipherSpinningArray, textToEncrypt.length)
    cipherSpinningArray = rightSpin(cipherSpinningArray, spinnerKey[0])
    for (let i = 0; i < textToEncrypt.length; i++){  //karakterenként ciklus
        let characterIndex = charactersText.indexOf(textToEncrypt[i])
        encryptedText += cipherSpinningArray[characterIndex]
        cipherSpinningArray = rightSpin(cipherSpinningArray, spinnerKey[i+1])  //i+1 mivel már egyszer meghívtuk
    }
    document.getElementById("closedSecretP").innerHTML = encryptedText
}



function decrypt (){
    let result = ""
    let cipherSpinningArray = cipherB.slice(); //leklónozza
    let myth = document.getElementById("inputSecret").value
    let keyText = document.getElementById("inputKeyOpen").value
    let keyArray = keyText.split("#")

    let spinnerKey = []
    spinnerKey = spinnerKey.concat(keyArray)
    for(let i = 0; i < Math.floor(myth.length/8); i++){
        spinnerKey = spinnerKey.concat(keyArray)
    }

    cipherSpinningArray = rightSpin(cipherSpinningArray, myth.length)
    cipherSpinningArray = rightSpin(cipherSpinningArray, spinnerKey[0])
    for (let i = 0; i < myth.length; i++){
        let characterIndex = cipherSpinningArray.indexOf(myth[i])
        result += charactersText[characterIndex]
        cipherSpinningArray = rightSpin(cipherSpinningArray, spinnerKey[i+1])  //i+1 mivel már egyszer meghívtuk
    }
    document.getElementById("openedSecretP").innerHTML = result
}



function info(){
    alert("Bal Oldalon: írj be egy szöveget a 'text to encrypt' mezőbe amit titkosítani szeretnél! Kattints a 'Generate Key' gombra és a kapott kulcsot másold be a 'key' mezőbe! Ezután az 'Encrypt gomb titkosítani fogja a szöveget. \n \n Jobb oldalon: A megfelelő szöveg és kulcs párral visszafejthető a szöveg. \n \n Left side: Write a text into the 'text to encrypt' input that you want to encrypt. Click on the 'Generate Key' button and copy the resulting key into the 'key' input. Then the 'Encrypt' button will encrypt the text. \n \n Right side: with the combination of the correct taxt and key the text can be decrypted.")
}

function info2(){
    alert("A program bizonyos speciális karaktereket nem képes feldolgozni. A használható speciális karakterek: # & ? ! . , \n \n This program cannot comprehend certain special characters. The following special characters can be used: # & ? ! . ,")
}

function info3(){
    alert("Ez a titkosító program nem felel meg modern titkosítási szabványoknak. Ez csupán egy kísérleti projekt. Ne használd fontos információk titkosítására! \n \n This encryption program does not meet modern cryptographic standards. This is a purely experimental project. Do not use it to encrypt important informations!")
}


/*
Továbbfejlesztés:
Hoszabb kulcs
Kulcsból kivenni a #-eket, és négyesével felbontani
Math.random jobb alternatíva (ez már meg van oldva)
többször átfuttatni a szöveget automatikusan a rendszeren, a kulcsban lenne megadva hányszor
több forgó array, akár további számokkal(forgást mutatva) valamint további cipher arrayek egybe rakva
*/