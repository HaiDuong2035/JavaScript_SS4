let out = 0;
while (out === 0) {
    let numTry = 0;
    let logIn = 0;
    let password;
    let account;
    while (numTry < 3) {
        account = prompt("Tai khoan");
        password = prompt("Mat khau");
        if (password !== "12345" && account !== "admin") {
            alert("Sai tai khoan va mat khau");
            numTry++;
        } else if (password !== "12345") {
            alert("Sai mat khau");
            numTry++;
        } else if (account !== "admin") {
            alert("Sai tai khoan");
            numTry++;
        } else {
            alert("Dang nhap thanh cong");
            logIn = 1;
            break;
        }
    }
    if (logIn === 0) {
        console.log("Tai khoan da bi khoa");
        break;
    }
    let choice;
    let codeBook;
    let count = 0;
    let countEven = 0;
    let countOdd = 0;
    let row;
    let column;
    let rowContent;
    let content;
    let quantity;
    let cost;
    let year;
    let maxNum;
    let countLucky;
    while (choice !== 5) {
        choice = +prompt(`
            1: Phan loai ma so sach (chan/le)
            2: Thiet ke ban do kho sach (dang/luoi)
            3: Du toan phi bao tri theo nam
            4: Tim ma so sach may man (so nguyen/so dac biet)
            5: Thoat
            Nhap lua chon
        `);
        switch (choice) {
            case 1:
                while (codeBook !== 0) {
                    do {
                        codeBook = +prompt("Ma so sach (0 de ket thuc)");
                    } while (!Number.isInteger(codeBook));
                    if (codeBook % 2 === 0) {
                        countEven++;
                    } else {
                        countOdd++;
                    }
                    count++;
                }
                console.log(`
                    Tong so luong sach da nhap: ${count} sach
                    Co ${countEven} sach co ma so chan (Sach khoa hoc)
                    Co ${countOdd} sach co ma so le (Sach nghe thuat)
                `);
                break;
            case 2:
                row = +prompt("Nhap so hang");
                column = +prompt("Nhap so cot");
                for (let i = 1; i <= row; i++) {
                    rowContent = "";
                    for (let j = 1; j <= column; j++) {
                        content = `[${i}-${j}]`;
                        if (i === j) {
                            content += " (Ke uu tien)";
                        }
                        rowContent += content + "     ";
                    }
                    console.log(rowContent);
                }
                break;
            case 3:
                quantity = +prompt("So luong sach hien co");
                cost = +prompt("Phi bao tri mot cuon");
                year = +prompt("So nam du toan");
                for (let i = 0; i < year; i++) {
                    console.log(`Tong phi bao tri nam thu ${i+1}: ${Math.floor(quantity*cost*Math.pow(1.1,i))}`);
                }
                break;
            case 4:
                maxNum = +prompt("Nhap so toi da");
                for (let i = 1; i <= maxNum; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        console.log(i);
                        countLucky++;
                    };
                };
                console.log(`Tong co ${maxNum} so may man`);
                
                break;
            case 5:
                alert("He thong dang dang xuat");
                out = 1;
                break;
            default:
                alert("Nhap lai");
                break;
        };
    };
};