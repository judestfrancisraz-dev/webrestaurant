function signUp() {
      const get = id => document.getElementById(id).value;
 
      fetch("https://api.everrest.educata.dev/auth/sign_up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: get("firstName"),
          lastName:  get("lastName"),
          age:       Number(get("age")),
          email:     get("email"),
          password:  get("password"),
          address:   get("address"),
          phone:     get("phone"),
          zipcode:   get("zipcode"),
          avatar:    get("avatar"),
          gender:    get("gender")
        })
      })
      .then(res => res.json())
      .then(data => {
        document.getElementById("result").textContent = JSON.stringify(data, null, 2);
      })
      .catch(err => {
        document.getElementById("result").textContent = "Error: " + err.message;
      });
    }