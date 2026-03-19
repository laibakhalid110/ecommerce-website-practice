var cart = document.querySelector(".cart-box");
    var bag = document.querySelector(".bag");
    var closeBtn = document.querySelector(".close");

    // open cart
    bag.onclick = function(){
        cart.classList.add("show-cart");
    }

    // close cart
    closeBtn.onclick = function(){
        cart.classList.remove("show-cart");
    }