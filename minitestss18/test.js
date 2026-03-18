let data = [
    { id: 1, name: "Nguyễn Văn An", phone: "0901234567", email: "nguyenvanan@email.com"},
    { id: 2, name: "Trần Thị Bình", phone: "0912345678", email: "tranthibinh@email.com"},
    { id: 3, name: "Lê Văn Cường", phone: "0901232321", email: "levancuong@email.com"},
    { id: 4, name: "Phạm Thị Dung", phone: "0901988892", email: "phamthidung@email.com"},
    { id: 5, name: "Đặng Tuấn Phong", phone: "09876544321", email: "dangtuanphong@email.com"},

];
let nextId=6;

function renderData() {
    let str = "";
    data.forEach((contact,index)=>{
        str +=`<tr>
                <td>${index+1}</td>
                <td>${contact.name}</td>
                <td>${contact.phone}</td>
                <td>${contact.email}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete" onclick="deletaData(${index})">Xóa</button>
                  </div>
                </td>
              </tr>`
    })
    document.getElementById("contact-tbody").innerHTML=str;
};

function addData() {
    event.preventDefault();
    let name = document.getElementById("contact-name").value;
    let phone = document.getElementById("contact-phone").value;
    let email = document.getElementById("contact-email").value;

    let newData = {
        id: nextId++,
        name: name,
        phone:phone,
        email: email,
    };
    data.push(newData);
    renderData();
}
renderData();

function deletaData(index) {
    data.splice(index,1);
    renderData()
}






