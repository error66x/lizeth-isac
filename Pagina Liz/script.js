function checkPassword() {
    const passwordIngresada = document.getElementById("password-input").value;
    const passwordCorrecta = "15/09/25"; 

    const loginScreen = document.getElementById("login-screen");
    const giftScreen = document.getElementById("gift-screen");
    const errorMessage = document.getElementById("error-message");
    
    // Aquí traemos el audio
    const song = document.getElementById("musica");

    if (passwordIngresada === passwordCorrecta) {
        
        // 1. Ocultar login y mostrar regalo
        loginScreen.classList.add("hidden");
        giftScreen.classList.remove("hidden");
        
        // 2. REPRODUCIR LA CANCIÓN (Línea nueva)
        song.play();
        song.volume = 0.3; // (Opcional) Esto pone el volumen al 30% para no asustarla

    } else {
        errorMessage.classList.remove("hidden");
        document.getElementById("password-input").value = "";
    }
}

// ... lo del Enter sigue igual abajo ...
document.getElementById("password-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkPassword();
    }
});