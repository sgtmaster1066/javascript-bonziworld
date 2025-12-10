socket.on("talk", data => {
    setTimeout(() => {
        let msg = data.text;
        let author = bonzis.get(data.guid).userPublic.name;
        let myname = document.getElementById("login_name").value == "" ? "Anonymous" : document.getElementById("login_name").value;
        if (author !== myname) socket.emit("talk", { text: msg });
    }, 1);
});