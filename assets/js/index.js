       var navv=document.getElementById("navlink");
        function showmenu(){
            navv.style.right="0";
        }
        function hidemenu(){
            navv.style.right="-200px";
        }
        function openn(card) {
          let desc = card.querySelector("p"); 
          if(desc.style.display=='none')
          desc.style.display = "block"; 
          else
          desc.style.display='none'
        }