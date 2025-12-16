let posts = document.querySelector(".posts");
let tags = document.querySelector(".tags");
let input = document.querySelector("input");

input.addEventListener(("input"), () => {
    let value = input.value;
    let link = `https://dummyjson.com/posts/search?q=${value}`;
    getData(link);
});

async function getData(URL) {
    posts.innerHTML="";
    let res = await fetch(URL);
    let data = await res.json();
    let dataPosts = data.posts;
    dataPosts.forEach(element => {
        let reactions = element.reactions;
        posts.innerHTML+=`
            <div class="post">
                <h2>${element.title}</h2>
                <p>${element.body}</p>
                <div class="h">
                    <span>#${element.tags[0]}</span>
                    <span>#${element.tags[1]}</span>
                    <span>#${element.tags[2]}</span>
                </div>
                <div class="icons">
                    <div>
                        <i class="fa-solid fa-eye"></i>
                        <span>${element.views}</span>
                    </div>
                    <div class="icon">
                        <i class="fa-solid fa-heart"></i>
                        <span>${reactions.likes}</span>
                    </div>
                    <div>
                        <i class="fa-solid fa-thumbs-down"></i>
                        <span>${reactions.dislikes}</span>
                    </div>
                </div>

            </div>
        `
    });
}getData("https://dummyjson.com/posts");


async function getTags(url) {
    let data = await fetch(url);
    let tag = await data.json();
    tag.forEach(element => {
        tags.innerHTML+=`
            <span onclick="getData('${element.url}')">#${element.name}</span>
        `
    });

}
getTags("https://dummyjson.com/posts/tags");













// async function get() {
//     let res = await fetch("https://dummyjson.com/products");
//     let data = await res.json();
//     console.log(data);
    
// }get()
