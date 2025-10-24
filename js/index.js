let currentTime = document.getElementById("time");
const date = new Date();
currentTime.textContent = `${date.getHours()}:${date.getMinutes()}`;


let like = document.getElementById("likeButton1");
let unLike = document.getElementById("likeButton2");
let likeCount = document.getElementById("likeCount");
let count = 203;
like.addEventListener("click", () => {
        like.style.display = 'none'
        unLike.style.display = 'inline'
        count++;
        likeCount.textContent = `${count}` 
})
unLike.addEventListener("click", () => {
     like.style.display = 'inline'
        unLike.style.display = 'none'
        count--;
        likeCount.textContent = `${count}`

})