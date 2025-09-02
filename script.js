// B頁面 - 大綱頁面的JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // 添加載入動畫
    document.body.style.opacity = '1';
    
    // 返回按鈕點擊效果
    const returnBtn = document.querySelector('.return-btn');
    if (returnBtn) {
        returnBtn.addEventListener('click', function(e) {
            e.preventDefault();
            this.style.transform = 'translateY(-2px) scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px)';
            }, 150);
            
            // 這裡可以添加實際的返回邏輯
            console.log('返回按鈕被點擊');
        });
    }

    // 為表格行添加動畫效果
    const tableRows = document.querySelectorAll('.outline-table tr');
    tableRows.forEach((row, index) => {
        if (index > 0) { // 跳過標題行
            row.style.opacity = '0';
            row.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                row.style.transition = 'all 0.5s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateX(0)';
            }, 200 + index * 100);
        }
    });

    // 添加表格項目點擊高亮效果
    const tableCells = document.querySelectorAll('.outline-table td');
    tableCells.forEach(cell => {
        cell.addEventListener('click', function() {
            // 移除其他行的高亮
            document.querySelectorAll('.outline-table tr').forEach(row => {
                row.classList.remove('highlighted');
            });
            
            // 高亮當前行
            this.parentElement.classList.add('highlighted');
            
            setTimeout(() => {
                this.parentElement.classList.remove('highlighted');
            }, 2000);
        });
    });

    // 添加鍵盤快捷鍵支持
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case 'Escape':
                // ESC鍵 - 返回
                returnBtn.click();
                break;
            case 'Home':
                // Home鍵 - 滾動到頂部
                window.scrollTo({top: 0, behavior: 'smooth'});
                break;
            case 'End':
                // End鍵 - 滾動到底部
                window.scrollTo({top: document.body.scrollHeight, behavior: 'smooth'});
                break;
        }
    });

    // 響應式處理
    function handleResize() {
        const container = document.querySelector('.container');
        if (window.innerWidth <= 768) {
            container.style.margin = '10px';
            container.style.borderRadius = '10px';
        } else {
            container.style.margin = '0 auto';
            container.style.borderRadius = '15px';
        }
    }

    window.addEventListener('resize', handleResize);
    handleResize(); // 初始執行

    // 添加滾動效果
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const header = document.querySelector('.header');
        
        if (scrollTop > lastScrollTop) {
            // 向下滾動
            header.style.transform = 'translateY(-10px)';
        } else {
            // 向上滾動
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    console.log('急性呼吸困難評估 - 大綱頁面已載入');
});

// 添加高亮樣式到CSS中
const style = document.createElement('style');
style.textContent = `
    .outline-table tr.highlighted {
        background-color: rgba(52, 152, 219, 0.2) !important;
        transform: scale(1.02);
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);