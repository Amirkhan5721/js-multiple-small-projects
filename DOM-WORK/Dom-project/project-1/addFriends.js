let changeHeading = document.querySelector("h5")
        let btn_changed = document.querySelector("#add")

        let userFollow = 0
        btn_changed.addEventListener("click", function(){

            if (userFollow == 0) {
                changeHeading.style.color = "red"
                changeHeading.innerHTML = "Unfollow"
                btn_changed.innerHTML = "Remove Friend"
                btn_changed.style.backgroundColor = "red"
                userFollow = 1
            }else {
                btn_changed.innerHTML = "Add Friend"
                changeHeading.style.color = "green"
                changeHeading.innerHTML = "follow"
                userFollow = 0
            }

        })
        