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
function page1LoadAnimation(){
    var page1=document.querySelector("#page1");
    gsap.to(page1,{
        transform:"scaleX(1) scaleY(1)"
    })
}

function page2Animation() {
    var rightElems = document.querySelectorAll(".right-elem");
    rightElems.forEach(function (elem) {
        elem.addEventListener("mouseenter", function () {
            gsap.to(elem.lastElementChild, {
                opacity: 1,
                scale: 1
            })
            gsap.to(elem, {
                borderTop: "1px solid #dadada"
            })
        })
        elem.addEventListener("mouseleave", function () {
            gsap.to(elem.lastElementChild, {
                opacity: 0,
                scale: 0
            })
            gsap.to(elem, {
                borderTop: "1px solid #333"
            })
        })
        elem.addEventListener("mousemove", function (dets) {
            gsap.to(elem.lastElementChild, {
                x: dets.x - elem.getBoundingClientRect().x - 60,
                y: dets.y - elem.getBoundingClientRect().y - 90
            })
        })
    })
}

function page3VideoAnimation() {
    var page3Center = document.querySelector(".page3-center");
    var video = document.querySelector("#page3 video");
    page3Center.addEventListener("click", () => {
        video.play();
        gsap.to(video, {
            transform: "scaleX(1) scaleY(1)",
            opacity: 1,
            borderRadius: 0
        })
    })
    video.addEventListener("click", () => {
        video.pause();
        gsap.to(video, {
            transform: "scaleX(0.7) scaleY(0)",
            opacity: 0,
            borderRadius: "30px"
        })
    })
}
function page4Animation() {

    var sections = document.querySelectorAll(".sec-right-upper");
    var subSectionsMedia = document.querySelectorAll(".sub-sec");
    var secLefts = document.querySelectorAll(".sec-left");
    secLefts.forEach(sec => {
        sec.addEventListener("mouseenter", () => {
            gsap.to(document.querySelector(".left"), {
                borderTop: "2px solid #000"
            })
        })
        sec.addEventListener("mouseleave", () => {
            gsap.to(document.querySelector(".left"), {
                borderTop: "2px solid #dadada"
            })
        })
    })
    sections.forEach(elem => {
        elem.addEventListener("mouseenter", () => {
            gsap.to(elem.lastElementChild, {
                opacity: 1
            })
            elem.lastElementChild.play();
        })
        elem.addEventListener("mouseleave", () => {
            gsap.to(elem.lastElementChild, {
                opacity: 0
            })
            elem.lastElementChild.load();
        })
    });
    subSectionsMedia.forEach(elem => {
        elem.addEventListener("mouseenter", () => {
            gsap.to(elem, {
                paddingBottom: "70%",
                borderTop: "1px solid #000"
            })
            gsap.to(elem.children[1], {
                opacity: 0
            })
            gsap.to(elem.lastElementChild, {
                height: "70%"
            })
            gsap.to(elem.lastElementChild.lastElementChild, {
                opacity: 1
            })
            elem.lastElementChild.lastElementChild.play();
        })
        elem.addEventListener("mouseleave", () => {
            gsap.to(elem, {
                paddingBottom: "70%",
                borderTop: "1px solid #dadada"
            })
            gsap.to(elem.children[1], {
                opacity: 1
            })
            gsap.to(elem.lastElementChild, {
                height: "55%"
            })
            gsap.to(elem.lastElementChild.lastElementChild, {
                opacity: 0
            })
            elem.lastElementChild.lastElementChild.load();
        })
    });
}
function page5VideoAnimation() {
    var about = document.querySelectorAll(".abt-video")
    var aboutVideo = document.querySelectorAll(".abt-num-video video");
    about.forEach(aboutElem => {
        aboutElem.addEventListener("mouseenter", () => {
            gsap.to(aboutElem.lastElementChild.firstElementChild,{
                opacity:1
            })
            
            aboutElem.lastElementChild.firstElementChild.play()
        })
    })
    about.forEach(aboutElem => {
        aboutElem.addEventListener("mouseleave", () => {
            gsap.to(aboutElem.lastElementChild.firstElementChild,{
                opacity:0
            })
            aboutElem.lastElementChild.firstElementChild.load()
        })
    })
}

navAnimation()
page1LoadAnimation()
page2Animation()
page3VideoAnimation()
page4Animation()
page5VideoAnimation()