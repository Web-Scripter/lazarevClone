function navAnimation() {
    var nav = document.querySelector("nav")
    let tl = gsap.timeline({ paused: true })
    tl.to("#nav-bottom", {
        height: "24vh"
    })
    tl.to(".nav-part2 h5", {
        display: "block"
    })
    tl.to(".nav-part2 h5 span", {
        y: 0,
        stagger: {
            amount: 0.6
        }
    })
    nav.addEventListener("mouseenter", function () {
        tl.timeScale(1).play()
    })
    nav.addEventListener("mouseleave", function () {
        tl.timeScale(1.5).reverse();
    })


}


navAnimation()