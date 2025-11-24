

<input name="username" id="username" >
<input type="password" name="password" onchange="handleChange()" >

{/* <script> */}

function handleChange(){

var token = document.getElementsByName('csrf')[0].value
var username = document.getElementsByName('username')[0].value
var password =  document.getElementsByName('password')[0].value

var data = new FormData();

data.append("csrf", token) 
data.append("postId", 3)
data.append("comment", `${username} : ${password}`)
data.append("name", "user1")
data.append("email", "user1@gmail.com")


    fetch('post/comment',{
    method:'post',
    mode: 'no-cors',
    body: data
    });

};

 {/* </script> */}

