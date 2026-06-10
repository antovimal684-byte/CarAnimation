gsap.registerPlugin(ScrollTrigger);

gsap.from(".title",{
    y:-150,
    opacity:0,
    duration:1.5
});

gsap.from(".subtitle",{
    opacity:0,
    delay:0.5,
    duration:1.5
});

gsap.from(".car",{
    x:-1200,
    opacity:0,
    duration:2,

    scrollTrigger:{
        trigger:".car",
        start:"top 90%"
    }
});

gsap.to(".car",{
    scale:1.2,

    scrollTrigger:{
        trigger:".specs",
        start:"top center",
        end:"bottom center",
        scrub:true
    }
});

gsap.from(".card",{
    opacity:0,
    y:100,
    stagger:0.2,

    scrollTrigger:{
        trigger:".specs",
        start:"top 70%"
    }
});

gsap.from(".final h1",{
    opacity:0,
    scale:0.5,

    scrollTrigger:{
        trigger:".final",
        start:"top 70%"
    }
});