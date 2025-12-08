
print("------------------usernames---------------------")
for i in range(150):
    if i % 3: 
        print("carlos")
    else:
        print("wiener")


with open('pass.txt', 'r') as file:
    output = file.readlines()

print("----------------Passwords-------------------------")
i = 0
for pwd in output:
    if i % 3:
       print(pwd.strip())
    else: 
        print("peter")
        print(pwd.strip())
        i = i+1

    i = i+1