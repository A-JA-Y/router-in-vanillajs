document.addEventListener('click',(e)=>{
    e.preventDefault()
    if(e.target.matches('[data-navigo]')){
        history.pushState({},'',e.target.href)
        router(window.location.pathname)
    }


})


function router(path){
    if(path==='/'){
        document.getElementById("app").innerHTML = `
            <h1>Home</h1>
            <p>Welcome to the home page!</p>
        `;
    }
    if(path==='/about'){
        document.getElementById("app").innerHTML = `
            <h1>About</h1>
            <p>This is the about page.</p>
        `;
    }

}

window.addEventListener('popstate',(e)=>{
    if(window.location.pathname==='/about'){
        router('/about');
    }
    if(window.location.pathname==='/'){
        router('/');
    }
})