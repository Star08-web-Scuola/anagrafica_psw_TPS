function valida() {
      // Variabili associate ai campi del modulo
      const nome = document.invio.nome.value;
      const password = document.invio.password.value;
      const conferma = document.invio.conferma.value;
      const telefono = document.invio.telefono.value;
      const email = document.invio.email.value;

      // Espressione regolare dell'email
      const email_reg_exp = /^([a-zA-Z0-9_.-])+@(([a-zA-Z0-9-]{2,})+.)+([a-zA-Z0-9]{2,})+$/;

      if (!nome) {
        alert("Devi inserire un nome");
        document.invio.nome.focus();
        return false;
      }

      if (isNaN(telefono) || !telefono) {
        alert("Devi inserire il telefono, attenzione deve essere numerico!");
        document.invio.telefono.value = "";
        document.invio.telefono.focus();
        return false;
      }

      if (!email_reg_exp.test(email) || !email) {
        alert("Devi inserire un indirizzo mail corretto");
        document.invio.email.focus();
        return false;
      }

      if (password.length < 6 || !password) {
        alert("Scegli una password, minimo 6 caratteri");
        document.invio.password.focus();
        return false;
      }

      // Effettua il controllo sul campo CONFERMA PASSWORD
      if (!conferma) {
        alert("Devi confermare la password");
        document.invio.conferma.focus();
        return false;
      }

      if (password !== conferma) {
        alert("La conferma password non corrisponde");
        document.invio.conferma.value = "";
        document.invio.conferma.focus();
        return false;
      } else {
        document.invio.action = "acc.html";
        document.invio.submit();
      }
    }