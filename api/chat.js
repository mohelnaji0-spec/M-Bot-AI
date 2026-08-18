export default async function handler(req,res){


if(req.method !== "POST"){

return res.status(405).json({

error:"POST only"

});

}



try{


const {message} = req.body;



const response = await fetch(

"https://api.groq.com/openai/v1/chat/completions",

{

method:"POST",

headers:{


"Authorization":

`Bearer ${process.env.GROQ_API_KEY}`,

"Content-Type":

"application/json"


},


body:JSON.stringify({


model:"llama-3.3-70b-versatile",


messages:[


{

role:"system",

content:

"أنت مساعد ذكاء اصطناعي عربي اسمك M Bot AI."

},


{

role:"user",

content:message

}


]


})


}

);



const data = await response.json();



if(!response.ok){


return res.status(response.status).json({

error:data.error?.message || "Groq Error"

});


}



return res.status(200).json({


reply:

data.choices[0].message.content


});


}


catch(error){


return res.status(500).json({

error:error.message

});


}


}
