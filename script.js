function highlightCard(el){
    el.style.backgroundColor ='#ccccff'
}
 
function toggleText(id,btn){
    let moreText=document.getElementById(id)
    if(moreText.classList.contains('hidden')){
        moreText.classList.remove('hidden')
        btn.innerText='Read Less';
    }
    else{
        moreText.classList.add('hidden')
        btn.innerText='Read More';
    }
}
function highlightTitle(id){
    let title=document.getElementById(id)
    if(title.className==='highlighted-title'){
        title.className="";
    }
    else{
        title.className='highlighted-title'
    }
}