const form = document.getElementById("applicationForm");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const discord = document.getElementById("discord").value.trim();
    const samp = document.getElementById("samp").value.trim();
    const age = document.getElementById("age").value;
    const division = document.getElementById("division").value;
    const reason = document.getElementById("reason").value.trim();
    const experience = document.getElementById("experience").value.trim();

    console.log("Enviando postulación...");

    try {

        const response = await fetch("http://localhost:3000/api/application", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                discord,
                samp,
                age,
                division,
                reason,
                experience
            })

        });

        const data = await response.json();

        console.log("Respuesta del servidor:", data);

        if (data.success) {

            alert("🇺🇸 POSTULACIÓN ENVIADA CORRECTAMENTE");

            form.reset();

        } else {

            alert("❌ No se pudo enviar la postulación.");

        }

    } catch (error) {

        console.error("ERROR:", error);

        alert(
            "❌ No se pudo conectar con el servidor. " +
            "Comprueba que node server.js esté ejecutándose."
        );

    }

});