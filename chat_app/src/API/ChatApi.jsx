const getBotReply = async (userText) =>{
    try{
    const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method : "POST" ,
                headers : {
                    "Content-type" : "application/json",
                    Authorization : `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
                },
            

            body: JSON.stringify({
                model:"liquid/lfm-2.5-1.2b-instruct:free",

                messages : [
                    {
                        role: "user",
                        content: userText,
                    },
                ],
            }),
        }
    );

    const data =  await response.json();
        console.log(data);
    return data.choices[0].message.content;

    }catch(error){
            console.log("API error:" , error)
            return "The free AI model you were using is busy or renamed , check console for error"
    }

}

export default getBotReply