var w="Python,LangChain,LangGraph,TensorFlow,PyTorch,FastAPI,Streamlit,ChromaDB,Docker,Gemini,Scikit-learn,OpenCV,SQL,Groq".split(",");
document.getElementById("mq").innerHTML=w.concat(w).map(function(x){return"<b>"+x+"</b>"}).join("");
var d=document.getElementById("dot"),x=0,y=0,tx=0,ty=0;
addEventListener("mousemove",function(e){tx=e.clientX;ty=e.clientY});
(function f(){x+=(tx-x)*.18;y+=(ty-y)*.18;d.style.transform="translate("+x+"px,"+y+"px)";requestAnimationFrame(f)})();
document.querySelectorAll(".row").forEach(function(r){
 r.addEventListener("mouseenter",function(){d.classList.add("big");d.textContent="View"});
 r.addEventListener("mouseleave",function(){d.classList.remove("big");d.textContent=""});
});
