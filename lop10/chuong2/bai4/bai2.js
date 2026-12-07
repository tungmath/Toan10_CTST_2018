// Lớp 10. Chương 2. Bài 2: Hệ bất phương trình bậc nhất hai ẩn.
// 1. TÌM NGHIỆM CỦA HỆ BẤT PHƯƠNG TRÌNH BẬC NHẤT 2 ẨN

// hàm ghi bất phương trình bậc nhất 2 ẩn
function ghiBPT2anBac1(a,b,c,dau){
    let string=``;
    // ghi ax:
    switch(a){
        case 1:
            string+=`x`;
            break;
        case -1:
            string+=`-x`;
            break;
        case 0:
            break;
        default:
            string+=`${a}x`;
            break;
    }
    // ghi by:
    switch(b){
        case 1:
            if(string === ``){
                string+=`y`;
            } else {
                string+=`+y`;
            }
            break;
        case -1:
            string+=`-y`;
            break;
        case 0:
            break;
        default:
            if(b>0 & string != ``){
                string+=`+${b}y`;
            } else {
                string+=`${b}y`;
            }
            break;
    }
    //ghi c và dấu:
    if (Math.random()<0.5){
        if(c>0){
            string+=`+${c}`;
        }
        if(c<0){
            string+=`${c}`;
        }
        string+=` ${dau}  0`;
    } else {
        string+=` ${dau} `;
        if(c>0){
            string+=`${-c}`;
        } else {
            if(c<0){
                string+=`${-c}`;
            } else {
                string +=`0`;
            }
        }
    }
    return string;
}

// hàm tìm cặp số thỏa/không thỏa hệ bất phương trình bậc nhất 2 ẩn cho trước. CHƯA LÀM
function nghiem_heBPT_bacNhat_2An(a1,b1,c1,dau1,a2,b2,c2,dau2,thoa){
    // hàm so sánh với 0: so sánh "số dau 0" thỏa ra true, không thì false.
    function soVoi0(giaTri,dau){
        if (dau===`<`){
            if(giaTri<0){
                return true;
            } else {
                return false;
            }
        }
        if (dau===`\\leq`){
            if(giaTri<=0){
                return true;
            } else {
                return false;
            }
        }
        if (dau===`>`){
            if(giaTri>0){
                return true;
            } else {
                return false;
            }
        }
        if (dau===`\\geq`){
            if(giaTri>=0){
                return true;
            } else {
                return false;
            }
        }
    }
    // hết hàm so sánh với 0
/*
    // tạo 2 giá trị hoành và tung:
    let x = new Fraction(soNguyen(20),soNguyenKhac0(8));
    let y = new Fraction(soNguyen(20),soNguyenKhac0(8));

    // kiểm xem có thỏa điều kiện tạo nghiệm hay không, không thì tạo ra tới chừng nào thỏa.
    // nếu dạng "by + c dau 0"
    if (a === 0){
        while (soVoi0(b*y.tuso/y.mauso+c,dau)===thoa){
            y = congPhanSo(new Fraction(soNguyen(20),soNguyenKhac0(8)),new Fraction(Math.round(-c/b),1));
        }
    }
    // nếu dạng "ax + c dau 0"
    if (b === 0){
        while (soVoi0(a*x.tuso/x.mauso+c,dau)===thoa){
            y = congPhanSo(new Fraction(soNguyen(20),soNguyenKhac0(8)),new Fraction(Math.round(-c/a),1));
        }
    }
    // nếu a và b khác 0:
    if (a != 0 & b != 0){
        // tìm khung chữ nhật có đường chéo là bờ nghiệm.
        let x1 = 50;
        let x2 = -50; // x1 > x2
        let y1 = Math.round((-c-a*x1)/b);
        let y2 = Math.round((-c-a*x2)/b);
        
        // có lỗi ở đoạn này, thỉnh thoảng không tìm ra nghiệm gây đứng trang web. 
        while(soVoi0(a*x.tuso/x.mauso + b*y.tuso/y.mauso + c)===thoa){
            // random ra điểm từ miền này.
            let x_mau = soNguyenDuong(5);
            x = new Fraction( x2*x_mau+soNguyenDuong((x1-x2)*x_mau) , x_mau);
            let y_mau = soNguyenDuong(5);
            y = new Fraction( Math.min(y1,y2)*y_mau+soNguyenDuong(Math.abs(y1-y2)*y_mau) , y_mau);
        }
    }

    // trả về kết quả là chuỗi text:
    return `\\left(${ghiPhanSo(x)} ; ${ghiPhanSo(y)}\\right)`;
*/ 
}


// 1. TÌM NGHIỆM CỦA HỆ BẤT PHƯƠNG TRÌNH BẬC NHẤT 2 ẨN
function timNghiem_He_BPTBacNhat_2An(){
    // tạo a1x + b1y + c1 thỏa một số điều kiện nghiệm cho kết quả ra nhỏ.
    let a1=soNguyen(10);
    let b1=soNguyen(10);
    let c1=soNguyenKhac0(10);
    while(a1*a1+b1*b1===0){
        a1=soNguyen(10);
        b1=soNguyen(10);
    }

    // tạo a1x + b1y + c1 thỏa một số điều kiện nghiệm cho kết quả ra nhỏ.
    let a2=soNguyen(10);
    let b2=soNguyen(10);
    let c2=soNguyenKhac0(10);
    while(a2*a2+b2*b2===0){
        a2=soNguyen(10);
        b2=soNguyen(10);
    }

    // tìm dấu:
    let dau=[`<`,`>`,`\\leq`,`\\geq`];
    let dau1 = dau[Math.floor(Math.random()*4)];
    let dau2 = dau[Math.floor(Math.random()*4)];

    // thuộc hay không thuộc
    let thoa = true;
    if (Math.round(Math.random())<0.5){
        thoa = false;
    }
    let tuDien ={true:``,false:`không`};

    // nội dung câu hỏi:
    content.innerHTML = `Điểm nào sau đây ${tuDien[thoa]} thuộc miền nghiệm của hệ bất phương trình:`;
    // ghi dữ kiện câu hỏi ra:
    equation.innerHTML = mathString( `\\begin{cases}${ghiBPT2anBac1(a1,b1,c1,dau1)} \\\\ ${ghiBPT2anBac1(a2,b2,c2,dau2)} \\end{cases} ` );

    // tạo các đáp án:
    // Đáp án 1: đúng
    let dapAn1 = mathString(`${nghiem_heBPT_bacNhat_2An(a1,b1,c1,dau1,a2,b2,c2,dau2,thoa)}`);
    // Đáp án 2: sai
    let dapAn2 = mathString(`${nghiem_heBPT_bacNhat_2An(a1,b1,c1,dau1,a2,b2,c2,dau2,!thoa)}`);
    // Đáp án 3: sai
    let dapAn3 = mathString(`${nghiem_heBPT_bacNhat_2An(a1,b1,c1,dau1,a2,b2,c2,dau2,!thoa)}`);
    // Đáp án 4: sai
    let dapAn4 = mathString(`${nghiem_heBPT_bacNhat_2An(a1,b1,c1,dau1,a2,b2,c2,dau2,!thoa)}`);

    // hiện các đáp án và hiệu ứng chọn.
    hienTracNghiem4LuaChon(dapAn1,dapAn2,dapAn3,dapAn4,1);
}
// HẾT HÀM 1.

let content = document.querySelector(".content");
let equation = document.querySelector(".equation");
let choicesElement = document.querySelector(".choices");
let resultButton = document.querySelector('#result');
let restartButton = document.querySelector("#restart");

/*
restartButton.addEventListener("click", () => {
    switch (Math.floor(Math.random())+1) { // Tự động chọn dạng câu hỏi: DÙNG FLOOR ĐỂ LÀM TRÒN XUỐNG
        case 1:
            timNghiem_He_BPTBacNhat_2An();
            break;
    }
}); 
*/