document.addEventListener("DOMContentLoaded", function() {
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('the-love-letter');
    const btn_open = document.getElementById('open');
    const btn_reset = document.getElementById('reset');
    const btn2 = document.querySelector('.btn2');
    const line1 = document.querySelector('.words.line1');
    const line2 = document.querySelector('.words.line2');
    const line3 = document.querySelector('.words.line3');

    const handwrittenPath = document.querySelector('.handwritten path');
    
    if (handwrittenPath) {
        // Lắng nghe sự kiện khi một animation trên nét chữ kết thúc
        handwrittenPath.addEventListener('animationend', function(event) {
            // Kiểm tra xem có đúng là hiệu ứng 'fill-color' (đổ màu kết thúc) vừa chạy xong không
            if (event.animationName === 'fill-color') {
                const actionBtn = document.getElementById('action-btn');
                if (actionBtn) {
                    actionBtn.classList.add('show');
                }
            }
        });
    }
    
    const typewriterContainer = document.getElementById('typewriter-container');

    // Nội dung bức thư của bạn được chia thành từng dòng
    const letterContent = [
        "chào bồ nhóooo  ",
        "Lại thêm một chiếc web và một chiếc thư bé bé chinh chinh anh gửi cho bồ nhaaa.",
        "Hì, trước tiên thì chúc mừng sinh nhật tủi 19 của embeee, vậy là mình thim 1 tủi òiii.",
        "Chúc embe nhà anh sau khi mà đón tuổi mới thì sẽ có thể vui vẻ nhìu hơn trước nè,",
        "mạnh mẽ hơn trước nữa nè và... luôn hạnh phúc (bên bồ hí hí) em nhé. Một tủi mới",
        "và những hành trình mới sẽ luôn suôn sẻ và đầy ý nghĩa nhóo, em cũm sẽ có bồ",
        "đồng hành cùng nữa, nên là nhớ kể bồ nhóoo, bồ sẽ ủng hộ em nà eheheehee",
        "", // Dòng trống để tạo khoảng cách ngắt đoạn
        "Anh mong là chiếc web bé xinh nì có thể khiến cho em dui hôm sinh nhật nì hoặc là",
        "một hôm nào khác em muốn coi lại hí. Một lần nữa anh chúc bồ sinh nhật dui dẻ nhóoo.",
        "Anh thuong bồ anh nhìuuu ❤️"
    ];

    let typingTimer; // Biến để lưu trữ timer gõ chữ
    

    // HÀM ĐÁNH CHỮ
    function startTypewriter() {
        typewriterContainer.innerHTML = ''; // Xóa nội dung cũ nếu có
        let lineIndex = 0;
        let charIndex = 0;
       
        function typeNextChar() {
            if (lineIndex < letterContent.length) {
                // Nếu bắt đầu một dòng mới
                if (charIndex === 0) {
                    const lineDiv = document.createElement('div');
                    lineDiv.className = 'type-line';
                    typewriterContainer.appendChild(lineDiv);
                }

                const currentLineText = letterContent[lineIndex];
                const currentLineElement = typewriterContainer.querySelectorAll('.type-line')[lineIndex];

                // Đang gõ chữ trên dòng hiện tại
                if (charIndex < currentLineText.length) {
                    // Cập nhật HTML: Thêm chữ + Con trỏ nhấp nháy
                    currentLineElement.innerHTML = currentLineText.substring(0, charIndex + 1) + '<span class="cursor">|</span>';
                    charIndex++;
                    typingTimer = setTimeout(typeNextChar, 40); // 40ms là tốc độ gõ, bạn có thể chỉnh nhanh chậm ở đây
                } 
                // Gõ xong 1 dòng
                else {
                    currentLineElement.innerHTML = currentLineText; // Xóa con trỏ ở dòng cũ
                    lineIndex++;
                    charIndex = 0;
                    typingTimer = setTimeout(typeNextChar, 300); // Tạm nghỉ 300ms trước khi xuống dòng mới gõ tiếp
                }
            } 
            // Khi gõ xong toàn bộ bức thư
            else {
                const lastLineElement = typewriterContainer.querySelectorAll('.type-line')[lineIndex - 1];
                lastLineElement.innerHTML += '<span class="cursor blink">|</span>'; // Để lại con trỏ nhấp nháy vĩnh viễn ở cuối
                setTimeout(function() {
                 
                    btn2.classList.add('show1');
            }, 500); // Đợi 0.5s s
            }
        }
        
        
        typeNextChar();
    }

    function handleAction() {
        if (!envelope.classList.contains("open")) {
            envelope.classList.remove("close");
            envelope.classList.add("open");
        } 
        else if (!letter.classList.contains("pull") && !letter.classList.contains("final")) {
            letter.classList.add("pull");
        }
    }

    envelope.addEventListener('click', handleAction);
    // btn_open.addEventListener('click', handleAction);

    // function extractLetter() {
    //     letter.classList.add('putt');
    // }

    letter.addEventListener("animationend", function(event) {
        if (event.animationName === 'pullLetter') {
            letter.style.zIndex = 20;
            letter.classList.add("putt");
        } 
        else if (event.animationName === 'putLetter') {
            letter.style.transition = 'none';
            letter.classList.add("final");
            letter.classList.remove("putt", "pull");

            // Kích hoạt fade-in cho mấy đường kẻ (nếu có)
            if(line1) line1.style.animation = "fade-in 0.5s ease-in-out forwards 0.1s";
            if(line2) line2.style.animation = "fade-in 0.5s ease-in-out forwards 0.3s";
            if(line3) line3.style.animation = "fade-in 0.5s ease-in-out forwards 0.5s";

            // BẮT ĐẦU CHẠY HIỆU ỨNG ĐÁNH CHỮ SAU 1 GIÂY
            setTimeout(() => {
                if(typewriterContainer) {
                    startTypewriter();
                }
            }, 1000); 
        }
    });

    // Nút Reset
   
   
});

// function fade_letter(){
//     var letter = document.getElementById('letter_id');
//     var hello = document.getElementById('id_hello');
//     const actionBtn = document.getElementById('action-btn');
//     document.body.style.transition = "background-color 1.5s ease";
//     document.body.style.backgroundColor = "#fff0f5";
//     letter.style.animation = "fade-letter 1s ease-in-out forwards";
//     hello.style.animation = "fade-hello 1s ease-in-out forwards";
//     actionBtn.classList.remove('show');
// }

function fade_cake(){
    var cake = document.getElementById('cake_id');
    var hello = document.getElementById('id_hello');
    const actionBtn = document.getElementById('action-btn');
    document.body.style.transition = "background-color 1.5s ease";
    document.body.style.backgroundColor = "#ee9ca7";
    cake.style.animation = "fade-cake 1s ease-in-out forwards";
    hello.style.animation = "fade-hello 1s ease-in-out forwards";
    actionBtn.classList.remove('show');
}

function cake_out(){
    var nen = document.getElementById('nen');
    nen.style.animation = "fade-cake-out 1s ease-in-out forwards";
    var cake = document.getElementById('cake_id');
    var letter = document.getElementById('letter_id');

    setTimeout(function() {
        document.body.style.transition = "background-color 1.5s ease";
        document.body.style.backgroundColor = "#fff0f5";
        cake.style.animation = "fade-cake-out 1s ease-in-out forwards";
        setTimeout(function(){
            letter.style.animation = "fade-letter 1s ease-in-out forwards";
        }, 1500);
     
    }, 1500);
}

function port() {

    window.location.href = "https://myyho.github.io/portf/"; 
  }