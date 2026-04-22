gsap.registerPlugin(ScrollTrigger);
const tl = gsap.timeline();
tl.from(".hero-title",{y:100,opacity:0,duration:1})
.from(".player",{scale:0.8,opacity:0,duration:1},"-=0.5");

gsap.to(".player",{y:-150,scrollTrigger:{trigger:".hero",scrub:true}});

document.querySelectorAll(".split-text").forEach(el=>{
 const words=el.innerText.split(" ");
 el.innerHTML=words.map(w=>`<span>${w}</span>`).join(" ");
 gsap.from(el.querySelectorAll("span"),{y:40,opacity:0,stagger:0.05,scrollTrigger:{trigger:el}});
});

const track=document.querySelector(".hscroll-track");
if(track){
 gsap.to(track,{x:()=>-(track.scrollWidth-window.innerWidth),scrollTrigger:{trigger:".hscroll-sec",pin:true,scrub:true,end:"+=200%"}});
}

gsap.utils.toArray(".zoom-img").forEach(img=>{
 gsap.to(img,{scale:1.2,scrollTrigger:{trigger:img,scrub:true}});
});