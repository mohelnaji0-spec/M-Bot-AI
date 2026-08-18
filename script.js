const sendButton = document.getElementById("send");
const input = document.getElementById("message");
const chat = document.getElementById("chat");


sendButton.onclick = sendMessage;


input.addEventListener("keydown", function(e){

    if(e.key === "Enter"){
        sendMessage();
    }

});


async function sendMessage(){

    const text = input.value.trim();

    if(!text) return;


    chat.innerHTML += `
    <div class="message user">
        ${text}
    </div>
    `;


    input.value = "";


    const loading = document.createElement("div");

    loading.className = "message ai";

    loading.innerText = "جاري التفكير...";

    chat.appendChild(loading);



    try{


        const response = await fetch("/api/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                message:text
            })

        });



        const raw = await response.text();


        let data;


        try{

            data = JSON.parse(raw);

        }catch{

            data = {
                error: raw
            };

        }



        loading.remove();



        chat.innerHTML += `

        <div class="message ai">

        ${data.reply || data.error || "لا يوجد رد"}

        </div>

        `;



    }

    catch(error){


        loading.innerText =
        "خطأ في الاتصال: " + error.message;


    }



    chat.scrollTop = chat.scrollHeight;

}
