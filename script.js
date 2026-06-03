
            let url = "https://official-joke-api.appspot.com/random_joke";

            async function getJoke(){

                document
                    .getElementById("loading").innerHTML = "loading...";

                let response = await fetch(url);
                let joke = await response.json();

                document
                    .getElementById("loading").innerHTML = "";

                document
                        .getElementById("joke").innerHTML = "JOKE : "+joke.setup; 
                document
                        .getElementById("punchline").innerHTML = "PUNCHLINE : "+joke.punchline;

            }

            document
                    .getElementById("btn")
                    .addEventListener("click", getJoke);            
