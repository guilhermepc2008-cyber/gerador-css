let botao = document.querySelector(".bt")
let chave = groqkeyapi; 
let endereco = "https://api.groq.com/openai/v1/chat/completions"

   async function grcd() {
    let texto = document.querySelector(".ct").value
    let bc = document.querySelector(".bloco")
    let cd = document.querySelector(".codigo")
    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + chave
        },
        body: JSON.stringify ({
            "model": "llama-3.3-70b-versatile",
            messages: [
                {
                role: "system",
                content: "Você é um gerador de código CSS, responda somente com código puro. NUNCA use crases, markdownn ou explicações. formato primeiro <styles> com o CSS, depois o html. Siga EXATAMENTE OQUE O USUÁRIO PEDIU,Se pediu algo quicando use translateY no @keyframes Se pedir algo giramdo, use rotate."

            }
            ,{
                role: "user",
                content: texto

            }
        ],

       
            
        })


    })

     let dados = await resposta.json();
     let resultado = dados.choices[0].message.content

     bc.textContent = resultado
     cd.srcdoc = resultado

            

    
}
    botao.addEventListener("click", grcd)
