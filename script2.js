   
   //Reproducir música
   $('document').ready(function () {
       $('#play').click(function () {
           var audio = $('.song')[0];

           if(audio.paused){
             audio.play().then(function () {
            console.log("Música reproducida correctamente");
               }).catch(function (err) {
               console.error("No se pudo reproducir el audio:", err);
           });
           }else{
            audio.pause();
            console.log("Musica pausada");
           }


       });
   });


   
 